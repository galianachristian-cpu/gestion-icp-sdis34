// ===== DONNÉES DE LA DÉMONSTRATION : ENTIÈREMENT FICTIVES =====
// Personnes imaginaires, résultats tirés au hasard (graine fixe : toujours les mêmes) dans les barèmes officiels de l'appli,
// séances et défis datés par rapport à AUJOURD'HUI pour que la démo paraisse toujours « vivante ».
// Construit à la première lecture, quand les fonctions d'évaluation de l'appli (evalRameur, evalTest…) existent.
window.__demoDonnees = function (role) {
  var DEMO = window.__DEMO;
  var graine = 20260601;
  function rnd() { graine |= 0; graine = (graine + 0x6D2B79F5) | 0; var t = Math.imul(graine ^ (graine >>> 15), 1 | graine); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function entre(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function choix(L) { return L[Math.floor(rnd() * L.length)]; }
  var auj = new Date(); auj.setHours(12, 0, 0, 0);
  function jour(n) { return new Date(auj.getTime() + n * 864e5); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function horo(n, h, m) { var d = jour(n); d.setHours(h, m || 0, 0, 0); return d.toISOString(); }
  var fr = function (x) { return String(x).replace(".", ","); };

  // ---------- les pompiers (imaginaires) ----------
  // [prénom, nom, sexe, âge, poids, grade, fonction, garde, profil (f = fort, m = moyen, b = en difficulté), cardio (r = rameur, l = Luc Léger), force (p = pompes, t = tractions)]
  var LISTE = [
    ["Julien", "Garnier", "M", 41, 82, "SCH", "Chef d'agrès", "A", "f", "r", "t"], ["Sophie", "Lambert", "F", 34, 61, "SGT", "Chef d'équipe", "B", "f", "r", "p"],
    ["Thomas", "Rivière", "M", 27, 76, "SAP 1CL", "Équipier", "C", "f", "l", "t"], ["Camille", "Fabre", "F", 29, 58, "SAP 1CL", "Équipière", "A", "m", "r", "p"],
    ["Nicolas", "Vidal", "M", 38, 85, "CCH", "Chef d'équipe", "B", "m", "r", "p"], ["Élodie", "Marchand", "F", 45, 67, "ADJ", "Chef d'agrès", "C", "m", "l", "p"],
    ["Maxime", "Perrin", "M", 24, 72, "SAP 2CL", "Équipier", "A", "f", "r", "t"], ["Léa", "Gauthier", "F", 31, 55, "CPL", "Équipière", "B", "m", "r", "p"],
    ["Antoine", "Roussel", "M", 52, 91, "ADC", "Chef de centre", "C", "b", "l", "p"], ["Marion", "Bessière", "F", 37, 63, "SGT", "Équipière", "A", "f", "r", "p"],
    ["Kévin", "Aubry", "M", 33, 79, "CPL", "Équipier", "B", "m", "r", "t"], ["Julie", "Delmas", "F", 26, 60, "SAP 2CL", "Équipière", "C", "m", "l", "p"],
    ["Romain", "Fournier", "M", 48, 88, "SCH", "Chef d'agrès", "A", "b", "l", "p"], ["Pauline", "Carrel", "F", 42, 66, "CCH", "Chef d'équipe", "B", "m", "r", "p"],
    ["Hugo", "Lemaire", "M", 22, 70, "SAP 2CL", "Équipier", "C", "f", "r", "p"], ["Manon", "Reynaud", "F", 28, 57, "SAP 1CL", "Équipière", "A", "b", "l", "p"],
    ["Damien", "Colas", "M", 55, 86, "LTN", "Adjoint au chef de centre", "B", "m", "l", "p"], ["Claire", "Duval", "F", 36, 62, "CPL", "Équipière", "C", "m", "r", "p"],
  ];
  var ANNEE = new Date().getFullYear();
  var ICP = typeof evalRameur === "function"; // faux dans rame.html : pas de barèmes, seulement les prénoms et les records
  var PROFILS = { f: [0.03, 0.17, 0.8], m: [0.1, 0.5, 0.4], b: [0.4, 0.42, 0.18] };
  function niveauCible(profil) { var r = rnd(), P = PROFILS[profil]; return r < P[0] ? 1 : r < P[0] + P[1] ? 2 : 3; }
  // toutes les valeurs possibles d'un test, classées de la moins bonne à la meilleure, avec le niveau officiel de chacune
  function candidats(test, p, age) {
    var L = [], v, s, n;
    if (test === "rameur") for (s = 700; s >= 400; s -= 2) { v = Math.floor(s / 60) + "'" + String(s % 60).padStart(2, "0") + '"'; n = evalRameur(p.sexe, p.poids, age, v); if (n) L.push({ v: v, n: +n }); }
    if (test === "luc") for (s = 3; s <= 16; s += 0.5) { v = fr(s); n = evalTest("luc", p.sexe, age, v); if (n) L.push({ v: v, n: +n }); }
    if (test === "souplesse") for (s = 6; s <= 34; s += 0.5) { v = fr(s); n = evalTest("souplesse", p.sexe, age, v); if (n) L.push({ v: v, n: +n }); }
    if (test === "pompes") for (s = 1; s <= 55; s++) { n = evalTest("pompes", p.sexe, age, String(s)); if (n) L.push({ v: String(s), n: +n }); }
    if (test === "tractions") for (s = 1; s <= 28; s++) { n = evalTest("tractions", p.sexe, age, String(s)); if (n) L.push({ v: String(s), n: +n }); }
    return L;
  }
  function tirer(test, p, age, profil, decalage) {
    var C = candidats(test, p, age), cible = Math.max(1, Math.min(3, niveauCible(profil) + (decalage || 0)));
    var ok = C.filter(function (x) { return x.n === cible; }); if (!ok.length) ok = C;
    // près de la limite plutôt qu'au sommet de la fourchette : plus réaliste
    var k = cible === 3 ? Math.floor(rnd() * Math.min(ok.length, 5)) : cible === 1 ? ok.length - 1 - Math.floor(rnd() * Math.min(ok.length, 4)) : Math.floor(rnd() * ok.length);
    return ok[Math.max(0, Math.min(ok.length - 1, k))].v;
  }
  function passerTests(p, age, profil, decalage, cardio, force) {
    var o = {};
    o.poids = p.poids;
    if (!ICP) return o;
    if (cardio === "r") o.rameur_temps = tirer("rameur", p, age, profil, decalage); else { o.luc_perf = tirer("luc", p, age, profil, decalage); o.luc_niv = String(evalTest("luc", p.sexe, age, o.luc_perf)); }
    o.souplesse = tirer("souplesse", p, age, profil, decalage);
    if (force === "p") o.pompes = tirer("pompes", p, age, profil, decalage); else o.tractions = tirer("tractions", p, age, profil, decalage);
    return o;
  }

  var pompiers = LISTE.map(function (a, i) {
    var p = { id: i + 1, prenom: a[0], nom: a[1].toUpperCase(), sexe: a[2], annee: ANNEE - a[3], poids: String(a[4]), grade: a[5], fonction: a[6], garde: a[7],
      confidentiel: false, rameur_temps: "", luc_niv: "", luc_perf: "", souplesse: "", pompes: "", tractions: "", fc_repos: "", fc_max: "", historique: "",
      anniv: ("0" + entre(1, 12)).slice(-2) + "-" + ("0" + entre(1, 28)).slice(-2), updated_at: new Date().toISOString().replace("Z", "") };
    var age = a[3], cardio = a[9], force = a[10], profil = a[8];
    // campagnes passées : un peu moins bien en général (on progresse), 3 pompiers pas encore là en 2024
    var h = [];
    [["2024", -1], ["2025", 0]].forEach(function (c) {
      if (c[0] === "2024" && (i === 15 || i === 17)) return;
      var o = passerTests(p, age - (ANNEE - parseInt(c[0])), profil, c[1] + (rnd() < 0.25 ? -1 : 0), cardio, force);
      var tmp = Object.assign({}, p, o, { annee: p.annee });
      h.push(Object.assign({ campagne: c[0], date: c[0] + "-06-" + ("0" + entre(5, 25)).slice(-2), fc_repos: "", fc_max: "", niveau: ICP ? String(getNiveauGlobal(tmp) || "") : "" }, o, { luc_niv: o.luc_niv || "" }));
    });
    p._h = h;
    // campagne en cours : 15 pompiers sur 18 sont passés, 1 à moitié, 2 pas encore
    if (i === 16) { var t2 = passerTests(p, age, profil, 0, cardio, force); p.souplesse = t2.souplesse; p.pompes = t2.pompes || ""; }
    else if (i !== 17 && i !== 8) Object.assign(p, passerTests(p, age, profil, 0, cardio, force));
    if (i % 4 === 1) { p.fc_repos = String(entre(52, 66)); p.fc_max = String(220 - age - entre(0, 8)); }
    p.historique = JSON.stringify(h);
    delete p._h;
    return p;
  });
  DEMO.mon_id = 3; // le « pompier » de la démo : Thomas Rivière

  // ---------- défis ----------
  var defis = [
    { id: 1, titre: "Cap sur la Corse", theme: "rameur", unite: "km", objectif: 330, collectif: true, debut: iso(jour(-14)), fin: iso(jour(16)), recompense: "Podium affiché un mois dans la salle.", icone: "🚣", couleur: "#22d3ee", actif: true, palier_notifie: 25, par_garde: false, diplome: null },
    { id: 2, titre: "Le Tour de l'Hérault", theme: "course", unite: "km", objectif: 400, collectif: true, debut: iso(jour(-75)), fin: iso(jour(-45)), recompense: "Un barbecue offert par l'amicale.", icone: "🏃", couleur: "#a78bfa", actif: true, palier_notifie: 100, par_garde: false, diplome: null },
    { id: 3, titre: "Opération Glaçon", theme: "rameur", unite: "km", objectif: 200, collectif: true, debut: iso(jour(26)), fin: iso(jour(56)), recompense: "Podium affiché un mois dans la salle.", icone: "🧊", couleur: "#22d3ee", actif: true, palier_notifie: -1, par_garde: false, diplome: null },
  ];
  var contrib = [], cid = 1;
  function semer(defi, total, j0, j1, actifs) {
    var reste = total;
    while (reste > 0.5) {
      var p = choix(actifs), v = Math.min(reste, [2.5, 3, 4, 5, 6, 8, 10, 12][entre(0, 7)]);
      var d = entre(j0, j1), h = [6, 7, 12, 13, 17, 18, 19, 20, 22][entre(0, 8)];
      contrib.push({ id: cid++, defi_id: defi, pompier_id: p, valeur: Math.round(v * 10) / 10, date: iso(jour(d)), note: null, cree_le: horo(d, h, entre(0, 59)) });
      reste -= v;
    }
  }
  var motives = [1, 2, 3, 3, 4, 5, 7, 7, 10, 10, 11, 12, 15, 15, 16, 2, 14, 1, 7, 3, 10, 5, 16, 11]; // les plus motivés reviennent plus souvent
  semer(1, 188.4, -14, -1, motives);
  // trois séances d'aujourd'hui et d'hier soir, datées par rapport à l'heure qu'il est
  [[7, 6, 2.5], [3, 4, 5.5], [10, 3.5, 20]].forEach(function (a) { var t = new Date(Date.now() - a[2] * 36e5); contrib.push({ id: cid++, defi_id: 1, pompier_id: a[0], valeur: a[1], date: iso(t), note: null, cree_le: t.toISOString() }); });
  semer(2, 436.2, -75, -46, motives.concat([6, 8, 9, 13, 18]));

  // bravos et duel
  var bravos = []; contrib.slice(-30).forEach(function (c, k) { if (k % 3 === 0) bravos.push({ contrib_id: c.id, pompier_id: 1 + (k % 9) + (1 + (k % 9) === c.pompier_id ? 1 : 0), cree_le: c.cree_le }); });
  var dimanche = (7 - auj.getDay()) % 7; if (dimanche === 0) dimanche = 7;
  var duels = [{ id: 1, defi_id: 1, challenger: 3, adversaire: 7, debut: iso(jour(-3)), fin: iso(jour(dimanche)), statut: "accepte", notifie: true, cree_le: horo(-3, 18) }];

  // ---------- défis proposés et vote en cours ----------
  var tours = [{ id: 1, fin: iso(jour(5)), clos: false, cree_le: horo(-2, 9) }];
  var propositions = [
    [1, 7, "La traversée de la Manche", "rameur", "km", 340, 30, "De Calais à Douvres et retour, plusieurs fois !", "retenue", 1],
    [2, 2, "10 000 pompes", "pompes", "répétitions", 10000, 30, null, "retenue", 1],
    [3, 15, "La tour Eiffel en étages", "escaliers", "étages", 1500, 14, "Sans matériel, tout le monde peut participer.", "retenue", 1],
    [4, 11, "Gainage de Pâques", "gainage", "minutes", 600, 14, null, "attente", null],
  ].map(function (a, k) { return { id: a[0], pompier_id: a[1], titre: a[2], theme: a[3], unite: a[4], objectif: a[5], duree_jours: a[6], pourquoi: a[7], statut: a[8], reponse: null, tour_id: a[9], defi_id: null, cree_le: horo(-9 + k, 18) }; });
  var votes = [[1, 1], [7, 1], [10, 1], [2, 2], [5, 2], [15, 3], [16, 3], [4, 1]].map(function (a, k) { return { tour_id: 1, pompier_id: a[0], proposition_id: a[1], cree_le: horo(-1, 8 + k) }; });

  // ---------- sessions ICP, inscriptions ----------
  var proche = jour(21); while (proche.getDay() !== 6) proche = new Date(proche.getTime() + 864e5);
  var sessions = [
    { id: 1, date: iso(jour(-105)), heure: "08:30", lieu: "Caserne de Cruzy-Quarante : salle de sport", note: "Campagne de printemps", places: 14, rappel_j7: true, created_at: horo(-150, 9) },
    { id: 2, date: iso(proche), heure: "08:30", lieu: "Caserne de Cruzy-Quarante : salle de sport", note: "Tenue de sport, bien s'hydrater. Rameur, Luc Léger, souplesse, pompes ou tractions.", places: 14, rappel_j7: false, created_at: horo(-10, 9) },
  ];
  var inscriptions = [1, 2, 3, 4, 7, 10, 11, 15, 16].map(function (id, k) { return { session_id: 2, pompier_id: id, cree_le: horo(-9 + k % 5, 19) }; });

  // ---------- séances (carnet RPE) ----------
  var carnet = [], sid = 1;
  [[3, 6], [7, 5], [1, 6], [4, 4], [10, 4], [15, 5], [2, 3], [11, 3]].forEach(function (a) {
    for (var k = 0; k < 6; k++) {
      var rpe = entre(4, 9), dur = choix([30, 35, 40, 45, 50, 60]);
      carnet.push({ id: sid++, pompier_id: a[0], date: iso(jour(-k * 3 - entre(0, 2))), type: choix(["Cross-training", "Footing", "Rameur", "Renforcement", "Circuit"]), objectif_id: null, objectif_label: choix(["Endurance", "Force", "Mixte", "Récupération"]), rpe: rpe, duree_min: dur, charge_ua: rpe * dur, created_at: horo(-k * 3, 19) });
    }
  });

  // ---------- comptes, usage, notifications ----------
  var comptes = pompiers.map(function (p) { return { email: "pompier" + String(p.id).padStart(2, "0") + "@demo.exemple", onglets: ["fiche", "programme", "defis", "aide"], est_admin: false, created_at: horo(-120, 9), pompier_id: p.id }; });
  comptes.push({ email: "direction@demo.exemple", onglets: [], est_admin: true, created_at: horo(-200, 9), pompier_id: null },
    { email: "chef@demo.exemple", onglets: ["synthese", "fiche", "programme", "defis", "aide"], est_admin: false, created_at: horo(-120, 9), pompier_id: null },
    { email: "pompier@demo.exemple", onglets: ["fiche", "programme", "defis", "aide"], est_admin: false, created_at: horo(-120, 9), pompier_id: DEMO.mon_id },
    { email: "ecran@demo.exemple", onglets: ["defis"], est_admin: false, created_at: horo(-100, 9), pompier_id: null });
  var connexions = [];
  for (var sem = 7; sem >= 0; sem--) {
    var n = Math.min(16, 4 + (7 - sem) * 2 + entre(0, 2));
    for (var k = 0; k < n; k++) for (var f = 0; f < entre(1, 4); f++) connexions.push({ id: connexions.length + 1, email: "pompier" + String(1 + (k * 5) % 18).padStart(2, "0") + "@demo.exemple", quand: horo(-sem * 7 - entre(0, 6), entre(7, 22), entre(0, 59)), installe: (k % 3) !== 0 });
  }
  var push = [1, 2, 3, 4, 7, 10, 11, 15, 16, 18].map(function (id, k) { return { id: k + 1, pompier_id: id, endpoint: "https://demo.exemple/push/" + id, p256dh: "x", auth: "x", heure: "18:00", jours: "0,2,4", actif: true, dernier_envoi: null, cree_le: horo(-60, 9) }; });
  var journal = [
    ["ajout", 18, "Claire DUVAL", { }], ["modif", 5, "Nicolas VIDAL", { pompes: ["", "21"], souplesse: ["", "24,5"] }], ["modif", 2, "Sophie LAMBERT", { rameur_temps: ["", "7'52\""] }],
    ["modif", 11, "Kévin AUBRY", { poids: ["79", "78"], tractions: ["", "11"] }], ["modif", 8, "Léa GAUTHIER", { luc_perf: ["", "7,5"] }], ["modif", 14, "Pauline CARREL", { souplesse: ["", "22"] }],
  ].map(function (a, k) { return { id: k + 1, quand: horo(-k * 2 - 1, 10 + k, 15), qui: "direction@demo.exemple", operation: a[0], pompier_id: a[1], pompier: a[2], changements: a[3] }; });

  // ---------- la salle : pannes, ménage, records ----------
  var pannes = [
    { id: 1, machine: "Rameur n° 2", description: "L'écran PM5 ne s'allume plus", photo: null, signale_par: "Julien", cree_le: horo(-2, 18), statut: "ouverte", repare_le: null, notifie: true },
    { id: 2, machine: "SkiErg", description: "Cordon effiloché, remplacé", photo: null, signale_par: "Maxime", cree_le: horo(-30, 18), statut: "reparee", repare_le: horo(-27, 10), notifie: true },
  ];
  var menage = [], mi = 1;
  for (var d = -8; d <= 0; d++) { var dt = jour(d); menage.push({ id: mi++, annee: dt.getFullYear(), mois: dt.getMonth() + 1, jour: dt.getDate(), mission: choix(["Sols de la salle", "Vestiaires", "Machines essuyées", "Poubelles"]), initiales: choix(["JG", "SL", "TR", "CF", "NV", "MP", "HL"]), detail: null, created_at: horo(d, 20) }); }
  var records = [
    [7, "rameur", 2000, 412.4], [1, "rameur", 2000, 436.8], [3, "rameur", 2000, 441.2], [15, "rameur", 2000, 448.9], [2, "rameur", 2000, 455.3], [10, "rameur", 2000, 463.0], [4, "rameur", 2000, 494.7],
    [7, "rameur", 1000, 201.5], [3, "rameur", 1000, 214.3], [15, "rameur", 1000, 219.8], [3, "skierg", 1000, 232.1], [7, "skierg", 1000, 226.4], [1, "skierg", 2000, 509.6],
  ].map(function (a, k) { return { id: k + 1, pompier_id: a[0], machine: a[1], distance: a[2], temps: a[3], cree_le: horo(-k * 3 - 2, 18) }; });

  // ---------- vue « chef » : couleurs seulement, sans résultats chiffrés ----------
  function syntheseDe(campagne) {
    if (!ICP) return [];
    return pompiers.filter(function (p) { return p.id !== undefined; }).map(function (p) {
      var o = campagne === "__encours__" ? p : (JSON.parse(p.historique || "[]").filter(function (x) { return x.campagne === campagne; })[0] || null); if (!o) return null;
      var age = ANNEE - p.annee, niv = {};
      TESTS_SYNTHESE.forEach(function (t) { var v = o[t.field]; if (!v || !String(v).trim()) { niv[t.key] = ""; return; } var n = t.key === "rameur" ? evalRameur(p.sexe, p.poids, age, v) : evalTest(t.key, p.sexe, age, v); niv[t.key] = n ? String(n) : "?"; });
      var passes = epreuvesPassees(o);
      var glob = getNiveauGlobal(Object.assign({}, p, o));
      return { id: p.id, nom: p.nom, prenom: p.prenom, niv: niv, global: String(glob || ""), passes: passes, taux: Math.round(passes / EPREUVES_ICP.length * 100) };
    }).filter(Boolean);
  }
  var synth = ["__encours__", "2025", "2024"].map(function (c) { return { campagne: c, maj: new Date().toISOString(), lignes: syntheseDe(c) }; });

  return {
    pompiers: pompiers, defis: defis, defis_contrib: contrib, defis_bravos: bravos, defis_tours: tours, defis_propositions: propositions, defis_votes: votes, duels: duels, sessions_icp: sessions, inscriptions_icp: inscriptions,
    carnet_seances: carnet, comptes_app: comptes, connexions_icp: connexions, push_abos: push, journal_icp: journal, pannes: pannes, menage_taches: menage,
    rame_resultats: records, synthese_couleurs: synth, historique_reference: [], mdp_provisoires: [], programme_profils: [], programme_faites: [],
    reglages_icp: [{ cle: "relance", valeur: { actif: true, jours: 7, heure: "18:30" }, maj: new Date().toISOString() }], relances_icp: [],
    cases_perso: [], photos_pompiers: [], photos_seances: [], sport_activite: [], sport_docs: [],
  };
};
