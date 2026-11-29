#!/usr/bin/env node
// Fabrique trajets-fond.js : fonds de carte (côtes, départements ou pays, fleuves, villes) et tracés lissés des défis.
// Usage : node outils/fond-trajets.cjs [dossier de travail]   (télécharge les données la première fois, ~20 Mo, hors dépôt)
// Sources : Natural Earth (domaine public) pour les côtes, les pays et les fleuves ;
//           gregoiredavid/france-geojson (IGN Admin Express, Licence Ouverte Etalab) pour les départements.
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const WORK = process.argv[2] || path.join(os.tmpdir(), 'geo-trajets'); fs.mkdirSync(WORK, { recursive: true });
const SRC = {
  'dep.geojson': 'https://raw.githubusercontent.com/gregoiredavid/france-geojson/master/departements-version-simplifiee.geojson',
  'pays.geojson': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson',
  'terre.geojson': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_land.geojson',
  'rivieres.geojson': 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_rivers_lake_centerlines.geojson',
};
for (const f in SRC) if (!fs.existsSync(path.join(WORK, f)) || !fs.statSync(path.join(WORK, f)).size) execFileSync('curl', ['-sL', '-o', path.join(WORK, f), SRC[f]]);
const J = f => JSON.parse(fs.readFileSync(path.join(WORK, f), 'utf8'));
const DEP = J('dep.geojson'), PAYS = J('pays.geojson'), TERRE = J('terre.geojson'), RIV = J('rivieres.geojson');

// ---------- géométrie ----------
const polys = g => !g ? [] : g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
const lignes = g => !g ? [] : g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : [];
function clipRect(pts, x0, y0, x1, y1) { // Sutherland–Hodgman sur un rectangle
  const bords = [[p => p[0] >= x0, (a, b) => [x0, a[1] + (b[1] - a[1]) * (x0 - a[0]) / (b[0] - a[0])]], [p => p[0] <= x1, (a, b) => [x1, a[1] + (b[1] - a[1]) * (x1 - a[0]) / (b[0] - a[0])]],
    [p => p[1] >= y0, (a, b) => [a[0] + (b[0] - a[0]) * (y0 - a[1]) / (b[1] - a[1]), y0]], [p => p[1] <= y1, (a, b) => [a[0] + (b[0] - a[0]) * (y1 - a[1]) / (b[1] - a[1]), y1]]];
  let out = pts; for (const [dedans, inter] of bords) { const inp = out; out = []; if (!inp.length) break; let prev = inp[inp.length - 1];
    for (const cur of inp) { if (dedans(cur)) { if (!dedans(prev)) out.push(inter(prev, cur)); out.push(cur); } else if (dedans(prev)) out.push(inter(prev, cur)); prev = cur; } }
  return out;
}
function clipLigne(pts, x0, y0, x1, y1) { // segments de ligne gardés s'ils touchent le rectangle (approximation suffisante : on garde les points proches)
  const out = [], cur = []; const m = 30;
  for (const p of pts) { if (p[0] >= x0 - m && p[0] <= x1 + m && p[1] >= y0 - m && p[1] <= y1 + m) cur.push(p); else if (cur.length) { out.push(cur.slice()); cur.length = 0; } }
  if (cur.length) out.push(cur); return out;
}
function dp(pts, tol) { // Douglas–Peucker
  if (pts.length < 3) return pts; const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const pile = [[0, pts.length - 1]];
  while (pile.length) { const [a, b] = pile.pop(); let dm = 0, im = -1; const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    for (let i = a + 1; i < b; i++) { const [px, py] = pts[i]; let d; if (!l2) d = Math.hypot(px - ax, py - ay); else { const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)); d = Math.hypot(px - ax - t * dx, py - ay - t * dy); } if (d > dm) { dm = d; im = i; } }
    if (dm > tol && im > 0) { keep[im] = 1; pile.push([a, im], [im, b]); } }
  return pts.filter((_, i) => keep[i]);
}
const r1 = v => Math.round(v * 10) / 10;
const chemin = (anneaux, fermer) => anneaux.map(a => 'M' + a.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + (fermer ? 'Z' : '')).join('');

// ---------- projections (sortie : unités de carte, largeur finale 1000) ----------
function projEq(lon0, lat0) { const c = Math.cos(lat0 * Math.PI / 180); return (lo, la) => [(lo - lon0) * c, -(la - lat0)]; }
function projAzi(lon0, lat0) { const l0 = lon0 * Math.PI / 180, p0 = lat0 * Math.PI / 180; return (lo, la) => { const l = lo * Math.PI / 180, p = la * Math.PI / 180, dl = l - l0;
  const c = Math.acos(Math.max(-1, Math.min(1, Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(dl)))), k = c < 1e-9 ? 1 : c / Math.sin(c);
  return [k * Math.cos(p) * Math.sin(dl) * 57.2958, -k * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(dl)) * 57.2958]; }; }

// Catmull-Rom centripétale
function lisser(pts, n = 14) {
  const P = [pts[0], ...pts, pts[pts.length - 1]], out = [];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]], d = (a, b) => Math.max(1e-6, Math.pow(Math.hypot(a[0] - b[0], a[1] - b[1]), .5)),
      t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
    for (let k = 0; k < n; k++) { const t = t1 + (t2 - t1) * k / n, L = (a, b, ta, tb) => [(tb - t) / (tb - ta) * a[0] + (t - ta) / (tb - ta) * b[0], (tb - t) / (tb - ta) * a[1] + (t - ta) / (tb - ta) * b[1]];
      const A1 = L(p0, p1, t0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3), B1 = L(A1, A2, t0, t2), B2 = L(A2, A3, t1, t3); out.push(L(B1, B2, t1, t2)); }
  }
  out.push(pts[pts.length - 1]); return out;
}
function arcs(R) { const L = [0]; for (let i = 1; i < R.length; i++) L[i] = L[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]); return L; }
function procheT(R, L, p) { let best = 1e18, bt = 0; for (let i = 1; i < R.length; i++) { const [ax, ay] = R[i - 1], [bx, by] = R[i], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1e-9;
  const t = Math.max(0, Math.min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / l2)), d = Math.hypot(p[0] - ax - t * dx, p[1] - ay - t * dy); if (d < best) { best = d; bt = (L[i - 1] + t * (L[i] - L[i - 1])) / L[L.length - 1]; } } return bt; }

// ---------- définition des trajets ----------
const TRAJETS = {
  toulouse: { proj: projEq(2.28, 43.36), bbox: [1.22, 42.98, 3.32, 43.78], tol: .35,
    fond: 'dep', rivieres: /^(Garonne|Tarn|Ariège)$/,
    route: [[2.938, 43.360], [2.972, 43.322], [2.985, 43.292], [2.953, 43.272], [2.915, 43.272], [2.875, 43.283], [2.835, 43.270], [2.795, 43.262], [2.755, 43.262], [2.718, 43.268], [2.680, 43.254], [2.640, 43.245], [2.600, 43.246], [2.555, 43.234], [2.505, 43.226], [2.470, 43.213], [2.441, 43.208], [2.400, 43.213], [2.353, 43.213],
      [2.300, 43.222], [2.250, 43.236], [2.200, 43.245], [2.150, 43.248], [2.111, 43.250], [2.072, 43.268], [2.040, 43.286], [2.005, 43.302], [1.975, 43.313], [1.953, 43.318], [1.918, 43.331], [1.880, 43.346], [1.818, 43.351], [1.790, 43.372], [1.755, 43.392], [1.720, 43.407], [1.680, 43.424], [1.640, 43.442], [1.605, 43.458], [1.570, 43.466], [1.535, 43.490], [1.500, 43.522], [1.473, 43.556], [1.455, 43.586], [1.444, 43.604]],
    etapes: [['Caserne', 2.938, 43.360, 0, 'caserne'], ['Pont de la Croisade', 2.985, 43.292], ['Le Somail', 2.945, 43.272], ['Homps', 2.718, 43.268], ['Trèbes', 2.441, 43.208], ['Carcassonne', 2.353, 43.213], ['Castelnaudary', 1.953, 43.318], ['Seuil de Naurouze', 1.818, 43.351], ['Toulouse', 1.444, 43.604, 1]],
    villes: [['Béziers', 3.216, 43.344], ['Narbonne', 3.004, 43.184], ['Capestang', 3.044, 43.330], ['Limoux', 2.222, 43.053], ['Castres', 2.244, 43.606], ['Revel', 2.005, 43.458], ['Albi', 2.148, 43.929], ['Montpellier', 3.877, 43.611], ['Pézenas', 3.424, 43.461], ['Lodève', 3.318, 43.732]] },
  polenord: { proj: projAzi(14, 64), bbox: null, margeBbox: .1, aspect: .72, tol: 1.5, fond: 'pays', rivieres: null,
    route: [[2.938, 43.360], [2.35, 48.86], [12.57, 55.68], [18.07, 59.33], [25.73, 66.50], [0, 90]],
    etapes: [['Caserne', 2.938, 43.360, 0, 'caserne'], ['Paris', 2.35, 48.86], ['Copenhague', 12.57, 55.68], ['Stockholm', 18.07, 59.33], ['Rovaniemi', 25.73, 66.50], ['Pôle Nord', 0, 90, 1]],
    villes: [['Londres', -0.13, 51.51], ['Berlin', 13.40, 52.52], ['Oslo', 10.75, 59.91], ['Helsinki', 24.94, 60.17], ['Madrid', -3.70, 40.42], ['Rome', 12.50, 41.90], ['Reykjavik', -21.9, 64.15]] },
  corse: { proj: projEq(6.2, 42.5), bbox: [2.9, 40.9, 9.9, 43.9], tol: .5, fond: 'pays', rivieres: null,
    route: [[3.697, 43.401], [8.738, 41.919]], lisse: false,
    etapes: [['Sète', 3.697, 43.401, 0], ['Golfe du Lion', null, null, .2], ['Plein large', null, null, .5], ['La Corse en vue', null, null, .83], ['Ajaccio', 8.738, 41.919, 1]],
    villes: [['Marseille', 5.37, 43.30], ['Montpellier', 3.877, 43.611], ['Bastia', 9.45, 42.70], ['Calvi', 8.76, 42.57], ['Bonifacio', 9.16, 41.39], ['Cagliari', 9.11, 39.22]] },
  herault: { proj: projEq(3.38, 43.5), bbox: [2.45, 43.05, 4.30, 44.0], tol: .35, fond: 'dep', rivieres: /^(Tarn|Rhône)$/,
    route: [[2.938, 43.360], [2.945, 43.425], [2.92, 43.55], [2.975, 43.625], [3.16, 43.61], [3.32, 43.732], [3.55, 43.80], [3.80, 43.782], [3.877, 43.611], [3.93, 43.53], [3.755, 43.447], [3.697, 43.401], [3.54, 43.34], [3.51, 43.282], [3.42, 43.31], [3.216, 43.344], [3.10, 43.30], [3.044, 43.33], [2.938, 43.360]],
    etapes: [['Caserne', 2.938, 43.360, 0, 'caserne'], ['Saint-Chinian', 2.945, 43.425], ['Mont Caroux', 2.975, 43.625], ['Lodève', 3.32, 43.732], ['Pic Saint-Loup', 3.80, 43.782], ['Montpellier', 3.877, 43.611], ['Sète', 3.697, 43.401], ["Cap d'Agde", 3.51, 43.282], ['Béziers', 3.216, 43.344], ['Retour à la caserne', 2.938, 43.360, 1]],
    villes: [['Narbonne', 3.004, 43.184], ['Pézenas', 3.424, 43.461], ['Millau', 3.08, 44.10], ['Nîmes', 4.36, 43.84], ['Castres', 2.244, 43.606], ['Albi', 2.148, 43.929]] },
};

function construire(cle, T) {
  const W = 1000; let proj = T.proj, bb = T.bbox, pts = T.route.map(p => proj(p[0], p[1]));
  // boîte en coordonnées projetées
  let x0, y0, x1, y1;
  if (bb) { const c = [proj(bb[0], bb[1]), proj(bb[2], bb[3]), proj(bb[0], bb[3]), proj(bb[2], bb[1])]; x0 = Math.min(...c.map(p => p[0])); x1 = Math.max(...c.map(p => p[0])); y0 = Math.min(...c.map(p => p[1])); y1 = Math.max(...c.map(p => p[1])); }
  else { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); x0 = Math.min(...xs); x1 = Math.max(...xs); y0 = Math.min(...ys); y1 = Math.max(...ys); const mx = (x1 - x0) * T.margeBbox, my = (y1 - y0) * T.margeBbox; x0 -= mx; x1 += mx; y0 -= my; y1 += my;
    if (T.aspect) { const w = x1 - x0, h = y1 - y0; if (h / w > T.aspect) { const nw = h / T.aspect, cx = (x0 + x1) / 2; x0 = cx - nw / 2; x1 = cx + nw / 2; } else { const nh = w * T.aspect, cy = (y0 + y1) / 2; y0 = cy - nh / 2; y1 = cy + nh / 2; } } }
  const k = W / (x1 - x0), H = Math.round((y1 - y0) * k * 10) / 10, tr = p => [(p[0] - x0) * k, (p[1] - y0) * k], P = (lo, la) => tr(proj(lo, la));
  // fenêtre lon/lat large pour pré-filtrer les anneaux
  const fen = bb ? [bb[0] - 2, bb[1] - 2, bb[2] + 2, bb[3] + 2] : [-45, 20, 75, 90];
  const dansFen = a => { let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9; for (const p of a) { if (p[0] < mnx) mnx = p[0]; if (p[0] > mxx) mxx = p[0]; if (p[1] < mny) mny = p[1]; if (p[1] > mxy) mxy = p[1]; } return mxx >= fen[0] && mnx <= fen[2] && mxy >= fen[1] && mny <= fen[3]; };
  const anneauxProj = a => a.map(p => P(p[0], p[1]));
  const marge = 14;
  // terre
  const terre = []; for (const f of TERRE.features) for (const poly of polys(f.geometry)) for (const ring of poly) if (dansFen(ring)) { let c = clipRect(anneauxProj(ring), -marge, -marge, W + marge, H + marge); if (c.length > 2) { c = dp(c, T.tol); if (c.length > 2) terre.push(c); } }
  // frontières : départements ou pays
  const front = [];
  const src = T.fond === 'dep' ? DEP.features : PAYS.features;
  for (const f of src) for (const poly of polys(f.geometry)) for (const ring of poly) if (dansFen(ring)) { let c = clipRect(anneauxProj(ring), -marge, -marge, W + marge, H + marge); if (c.length > 2) { c = dp(c, T.tol * 1.3); if (c.length > 2) front.push(c); } }
  // fleuves
  const riv = []; if (T.rivieres) for (const f of RIV.features) if (T.rivieres.test(f.properties.name || '')) for (const l of lignes(f.geometry)) if (dansFen(l)) for (const s of clipLigne(l.map(p => P(p[0], p[1])), 0, 0, W, H)) { const d = dp(s, T.tol); if (d.length > 1) riv.push(d); }
  // tracé
  let R = pts.map(tr); if (T.lisse !== false) R = lisser(R, 16); else { const a = R[0], b = R[1], n = 60; R = Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); }
  R = dp(R, .12); const L = arcs(R);
  const etapes = T.etapes.map(e => { const [n, lo, la, t, flag] = e; let tt, xy;
    if (lo == null) { tt = t; } else if (t === 0 || t === 1) tt = t; else tt = procheT(R, L, P(lo, la));
    const pos = pointT(R, L, tt); return [n, Math.round(tt * 1e4) / 1e4, r1(pos[0]), r1(pos[1]), flag || ''];
  });
  const villes = T.villes.map(v => { const p = P(v[1], v[2]); return [v[0], r1(p[0]), r1(p[1])]; }).filter(v => v[1] > 14 && v[1] < W - 14 && v[2] > 10 && v[2] < H - 10);
  return { w: W, h: H, land: chemin(terre, true), borders: chemin(front, false), rivers: chemin(riv, false), villes, route: R.flatMap(p => [r1(p[0]), r1(p[1])]), etapes };
}
function pointT(R, L, t) { const s = t * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [R[i - 1][0] + (R[i][0] - R[i - 1][0]) * u, R[i - 1][1] + (R[i][1] - R[i - 1][1]) * u]; }

const sortie = {}; for (const cle in TRAJETS) { sortie[cle] = construire(cle, TRAJETS[cle]); console.log(cle, sortie[cle].w + 'x' + sortie[cle].h, 'terre', (sortie[cle].land.length / 1024).toFixed(1) + ' Ko', 'frontières', (sortie[cle].borders.length / 1024).toFixed(1) + ' Ko', 'fleuves', (sortie[cle].rivers.length / 1024).toFixed(1) + ' Ko', 'tracé', sortie[cle].route.length / 2, 'points'); }
const fichier = path.join(__dirname, '..', 'trajets-fond.js');
fs.writeFileSync(fichier, '// Fonds de carte et tracés des défis. Généré par outils/fond-trajets.cjs : ne pas modifier à la main.\n// Sources : Natural Earth (domaine public) ; IGN Admin Express via gregoiredavid/france-geojson (Licence Ouverte Etalab).\nwindow.TRAJETS_FOND=' + JSON.stringify(sortie) + ';\n');
console.log('écrit', fichier, (fs.statSync(fichier).size / 1024).toFixed(0) + ' Ko');
