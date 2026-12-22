// Fiches des exercices faits avec le matériel de la salle (multi-station Kettler, sangles, swiss ball, med ball, steps).
// Produit img/seance/<cle>.jpg (640 x 584, même format que les photos des autres exercices).
// Lancer : node outils/fiches-exercices.cjs
// Pour remplacer une fiche par une vraie photo, il suffit d'écraser le .jpg du même nom.
const { chromium } = require('playwright');
const path = require('path');

const FICHES = [
  { k: 'presse_pectorale', titre: 'Presse pectorale', tags: ['Force', 'Endurance', 'Pectoraux'], zone: 'Pectoraux', ic: '🏋️', mat: 'Multi-station Kettler',
    dep: ['Assis, dos collé au dossier', 'Poignées à hauteur de poitrine', 'Pieds à plat au sol'],
    fin: ['Bras tendus devant, sans verrouiller', 'Retour lent, 2 s', 'Épaules basses'] },
  { k: 'butterfly', titre: 'Butterfly', tags: ['Isolation', 'Volume', 'Pectoraux'], zone: 'Pectoraux', ic: '🦋', mat: 'Multi-station Kettler',
    dep: ['Avant-bras contre les coussins', 'Coudes à hauteur d’épaules', 'Dos collé au dossier'],
    fin: ['Coussins qui se touchent devant', 'Serrer 1 s la poitrine', 'Ouvrir lentement'] },
  { k: 'pompes_sangles', titre: 'Pompes aux sangles', tags: ['Force', 'Gainage', 'Pectoraux'], zone: 'Pectoraux', ic: '🪢', mat: 'Sangles de suspension',
    dep: ['Mains dans les poignées, bras tendus', 'Corps penché et gainé', 'Plus on avance les pieds, plus c’est dur'],
    fin: ['Poitrine entre les mains', 'Coudes à 45° du corps', 'On repousse sans cambrer'] },
  { k: 'tirage_poulie_haute', titre: 'Tirage poulie haute', tags: ['Force', 'Tractions', 'Dos'], zone: 'Dos', ic: '⬇️', mat: 'Multi-station Kettler',
    dep: ['Assis, cuisses calées', 'Barre prise large, bras tendus', 'Buste droit'],
    fin: ['Barre au haut de la poitrine', 'Omoplates serrées', 'Remonter sans lâcher'] },
  { k: 'rowing_poulie_basse', titre: 'Rowing poulie basse', tags: ['Force', 'Posture', 'Dos'], zone: 'Dos', ic: '🚣', mat: 'Multi-station Kettler',
    dep: ['Assis face à la poulie basse', 'Bras tendus, dos droit', 'Genoux légèrement fléchis'],
    fin: ['Poignée au nombril', 'Coudes tirés en arrière', 'Le buste ne bascule pas'] },
  { k: 'rowing_sangles', titre: 'Rowing aux sangles', tags: ['Force', 'Gainage', 'Dos'], zone: 'Dos', ic: '🪢', mat: 'Sangles de suspension',
    dep: ['Poignées en main, bras tendus', 'Corps penché en arrière, gainé', 'Talons au sol'],
    fin: ['Poitrine aux poignées', 'Omoplates serrées', 'Corps toujours droit'] },
  { k: 'leg_extension', titre: 'Leg extension', tags: ['Force', 'Genoux', 'Quadriceps'], zone: 'Quadriceps', ic: '🦵', mat: 'Multi-station Kettler',
    dep: ['Assis, dos au dossier', 'Rouleau sur le bas des tibias', 'Mains sur les poignées'],
    fin: ['Jambes tendues', 'Serrer 1 s les cuisses', 'Redescendre lentement'] },
  { k: 'montees_step', titre: 'Montées sur step', tags: ['Endurance', 'Équilibre', 'Quadriceps'], zone: 'Quadriceps', ic: '🧱', mat: 'Step',
    dep: ['Face au step, un pied posé dessus', 'Buste droit', 'Med ball en main pour corser'],
    fin: ['Debout sur le step, jambe tendue', 'Redescendre en contrôle', 'On alterne les jambes'] },
  { k: 'leg_curl', titre: 'Leg curl', tags: ['Force', 'Ischios', 'Fessiers'], zone: 'Fessiers', ic: '🦵', mat: 'Multi-station Kettler',
    dep: ['Rouleau derrière les chevilles', 'Hanches bien calées', 'Jambes tendues'],
    fin: ['Talons vers les fesses', 'Serrer 1 s', 'Revenir lentement'] },
  { k: 'leg_curl_swiss_ball', titre: 'Leg curl au swiss ball', tags: ['Ischios', 'Gainage', 'Fessiers'], zone: 'Fessiers', ic: '⚽', mat: 'Swiss ball',
    dep: ['Allongé sur le dos', 'Talons sur le ballon', 'Bassin décollé du sol'],
    fin: ['Ramener le ballon sous les fesses', 'Bassin toujours haut', 'Repousser en contrôle'] },
  { k: 'med_ball_slam', titre: 'Med ball slam', tags: ['Puissance', 'Cardio', 'Corps entier'], zone: 'Fessiers', ic: '💥', mat: 'Med ball',
    dep: ['Pieds largeur d’épaules', 'Ballon tenu au-dessus de la tête', 'Bras tendus'],
    fin: ['Lancer le ballon au sol devant soi', 'Fléchir les jambes', 'Ramasser dos droit'] },
  { k: 'crunch_swiss_ball', titre: 'Crunch au swiss ball', tags: ['Gainage', 'Abdos', 'Sangle'], zone: 'Gainage', ic: '⚽', mat: 'Swiss ball',
    dep: ['Bas du dos posé sur le ballon', 'Pieds à plat, écartés', 'Mains aux tempes'],
    fin: ['Enrouler le buste', 'Souffler en montant', 'Redescendre lentement'] },
  { k: 'rotations_med_ball', titre: 'Rotations med ball', tags: ['Gainage', 'Obliques', 'Sangle'], zone: 'Gainage', ic: '🔄', mat: 'Med ball',
    dep: ['Assis, buste incliné en arrière', 'Ballon tenu devant la poitrine', 'Pieds au sol ou décollés'],
    fin: ['Poser le ballon d’un côté puis de l’autre', 'Le dos reste droit', 'On respire'] },
];

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function page(f) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:640px;height:584px;background:radial-gradient(ellipse at 50% 45%,#2a2a2a 0%,#0b0b0b 62%,#000 100%);color:#fff;font-family:'DejaVu Sans',sans-serif;position:relative;overflow:hidden}
  .haut{padding:26px 150px 0 28px;min-height:150px}
  h1{font-size:44px;line-height:1;font-weight:900;text-transform:uppercase;letter-spacing:-1px;font-stretch:condensed}
  .tags{margin-top:12px;font-size:13px;letter-spacing:3px;text-transform:uppercase;color:#ddd}
  .zone{position:absolute;right:26px;top:26px;width:110px;text-align:center}
  .zone .ic{font-size:64px;line-height:1}
  .zone b{display:block;margin-top:6px;color:#f5c518;font-size:13px;text-transform:uppercase}
  .mat{text-align:center;margin:28px 0 36px}
  .mat span{display:inline-block;border:2px solid #f5c518;color:#f5c518;font-weight:700;font-size:20px;padding:10px 22px;border-radius:6px;text-transform:uppercase;letter-spacing:1px}
  .cols{padding:0 28px;display:flex;gap:28px}
  .col{flex:1}
  .col h2{border:2px solid #fff;font-size:15px;text-align:center;padding:6px 4px;margin-bottom:14px;letter-spacing:.5px}
  .col li{font-size:17px;line-height:1.5;margin-left:18px;color:#eee}
  </style></head><body>
  <div class="haut"><h1>${esc(f.titre)}</h1>
  <div class="tags">${f.tags.map(esc).join(' &nbsp;•&nbsp; ')}</div></div>
  <div class="zone"><div class="ic">${f.ic}</div><b>${esc(f.zone)}</b></div>
  <div class="mat"><span>${esc(f.mat)}</span></div>
  <div class="cols"><div class="col"><h2>POSITION DE DÉPART</h2><ul>${f.dep.map(x => '<li>' + esc(x) + '</li>').join('')}</ul></div>
  <div class="col"><h2>POSITION FINALE</h2><ul>${f.fin.map(x => '<li>' + esc(x) + '</li>').join('')}</ul></div></div>
  </body></html>`;
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 640, height: 584 } });
  for (const f of FICHES) {
    await p.setContent(page(f));
    const out = path.join(__dirname, '..', 'img', 'seance', f.k + '.jpg');
    await p.screenshot({ path: out, type: 'jpeg', quality: 82 });
    console.log('ok', out);
  }
  await b.close();
})();
