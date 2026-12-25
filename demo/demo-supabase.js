// ===== MODE DÉMONSTRATION =====
// Ouvert avec ?demo (direction), ?demo=chef (chef de centre), ?demo=pompier ou ?demo=tv (télé de la salle).
// Remplace le client Supabase par un faux serveur EN MÉMOIRE : aucune vraie donnée n'est lue, rien n'est envoyé ni
// enregistré, et tout redevient comme au départ quand on recharge la page. Les données sont dans demo/donnees.js
// (entièrement fictives : noms, résultats, séances).
(function () {
  var q = new URLSearchParams(location.search), role = q.get("demo") || "admin";
  if (["admin", "chef", "pompier", "tv"].indexOf(role) === -1) role = "admin";
  var DEMO = (window.__DEMO = { role: role, sansBarre: q.has("nobar"), tables: null });

  var USERS = {
    admin: { email: "direction@demo.exemple", app_metadata: { role: "admin" } },
    chef: { email: "chef@demo.exemple", app_metadata: {} },
    pompier: { email: "pompier@demo.exemple", app_metadata: {} },
    tv: { email: "ecran@demo.exemple", app_metadata: {} },
  };
  var user = Object.assign({ id: "demo-" + role, aud: "authenticated" }, USERS[role]);
  var session = { access_token: "demo", user: user };

  function tables() { if (!DEMO.tables) DEMO.tables = window.__demoDonnees(role); return DEMO.tables; }
  function tbl(n) { var T = tables(); if (!T[n]) T[n] = []; return T[n]; }

  // Clés primaires (pour upsert) ; les autres tables ont une colonne id numérique générée
  var PK = { pompiers: ["id"], photos_pompiers: ["pompier_id"], relances_icp: ["pompier_id"], programme_profils: ["pompier_id"],
    reglages_icp: ["cle"], synthese_couleurs: ["campagne"], comptes_app: ["email"], mdp_provisoires: ["email"],
    historique_reference: ["campagne"], sport_docs: ["coll", "doc_id", "pompier_id"], cases_perso: ["email", "type", "jour"],
    inscriptions_icp: ["session_id", "pompier_id"], defis_bravos: ["contrib_id", "pompier_id"], defis_votes: ["tour_id", "pompier_id"], sport_activite: ["pompier_id", "jour"] };
  var HORO = ["cree_le", "created_at", "maj", "quand"];

  function Req(name) { this.n = name; this.f = []; this.o = []; this.op = "select"; this.payload = null; this.one = false; this.lim = null; this.ret = false; this.conf = null; this.cnt = false; }
  var P = Req.prototype;
  P.select = function (cols, opt) { if (this.op !== "select") this.ret = true; if (opt && opt.count) { this.cnt = true; this.head = !!opt.head; } return this; };
  function ajoutFiltre(self, c, o, v) {
    var g = function (r) { return r[c]; };
    var cmp = { eq: function (r) { return g(r) == v; }, neq: function (r) { return g(r) != v; }, gt: function (r) { return g(r) > v; }, gte: function (r) { return g(r) >= v; },
      lt: function (r) { return g(r) < v; }, lte: function (r) { return g(r) <= v; }, in: function (r) { return (Array.isArray(v) ? v : []).indexOf(g(r)) !== -1; },
      is: function (r) { return v === null ? g(r) == null : g(r) === v; }, ilike: function (r) { return new RegExp("^" + String(v).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*") + "$", "i").test(String(g(r))); },
      like: function (r) { return cmp.ilike(r); } };
    if (cmp[o]) self.f.push(cmp[o]);
  }
  ["eq", "neq", "gt", "gte", "lt", "lte", "in", "is", "ilike", "like"].forEach(function (o) { P[o] = function (c, v) { ajoutFiltre(this, c, o, v); return this; }; });
  P.filter = function (c, o, v) { if (o === "in" && typeof v === "string") v = v.replace(/[()]/g, "").split(","); ajoutFiltre(this, c, o, v); return this; };
  P.match = function (m) { var s = this; Object.keys(m).forEach(function (k) { ajoutFiltre(s, k, "eq", m[k]); }); return this; };
  P.not = function (c, o, v) { var s = this, a = new Req(this.n); ajoutFiltre(a, c, o, v); if (a.f[0]) s.f.push(function (r) { return !a.f[0](r); }); return this; };
  P.or = function () { return this; };
  P.order = function (c, opt) { this.o.push([c, !(opt && opt.ascending === false)]); return this; };
  P.limit = function (n) { this.lim = n; return this; };
  P.range = function (a, b) { this.lim = b + 1; return this; };
  P.maybeSingle = function () { this.one = "maybe"; return this; };
  P.single = function () { this.one = "single"; return this; };
  P.insert = function (p) { this.op = "insert"; this.payload = p; return this; };
  P.upsert = function (p, opt) { this.op = "upsert"; this.payload = p; this.conf = opt && opt.onConflict ? String(opt.onConflict).split(",") : null; return this; };
  P.update = function (p) { this.op = "update"; this.payload = p; return this; };
  P.delete = function () { this.op = "delete"; return this; };
  function copie(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
  P.exec = function () {
    var t = tbl(this.n), f = this.f, ok = function (r) { return f.every(function (fn) { return fn(r); }); }, self = this;
    var horo = function (r) { HORO.forEach(function (h) { if (self.n !== "comptes_app" || h === "created_at") { if (r[h] === undefined && h !== "quand" && h !== "maj") r[h] = new Date().toISOString(); } }); };
    var res;
    if (this.op === "insert" || this.op === "upsert") {
      var rows = [].concat(this.payload).map(copie), sortie = [];
      var cles = this.conf || PK[this.n] || ["id"];
      rows.forEach(function (r) {
        var ex = null;
        if (self.op === "upsert") ex = t.filter(function (x) { return cles.every(function (c) { return r[c] !== undefined && x[c] == r[c]; }); })[0];
        if (ex) { Object.assign(ex, r); sortie.push(ex); return; }
        if (!PK[self.n] && r.id == null) r.id = t.reduce(function (m, x) { return Math.max(m, +x.id || 0); }, 0) + 1;
        if (self.n === "pompiers" && r.id == null) r.id = t.reduce(function (m, x) { return Math.max(m, +x.id || 0); }, 0) + 1;
        horo(r); t.push(r); sortie.push(r);
      });
      res = { data: this.ret ? copie(sortie) : null, error: null };
    } else if (this.op === "update") {
      var p = copie(this.payload), m = t.filter(ok); m.forEach(function (r) { Object.assign(r, p); });
      res = { data: this.ret ? copie(m) : null, error: null };
    } else if (this.op === "delete") {
      var gone = t.filter(ok); DEMO.tables[this.n] = t.filter(function (r) { return !ok(r); });
      res = { data: this.ret ? copie(gone) : null, error: null };
    } else {
      var L = t.filter(ok).map(copie);
      // règles d'accès (comme côté serveur) : un pompier ne lit que sa fiche ; chef et télé ne lisent aucune fiche
      if (this.n === "pompiers" && role !== "admin") L = role === "pompier" ? L.filter(function (r) { return r.id === DEMO.mon_id; }) : [];
      this.o.slice().reverse().forEach(function (o) { L.sort(function (a, b) { var x = a[o[0]], y = b[o[0]]; if (x === y) return 0; return (x > y ? 1 : -1) * (o[1] ? 1 : -1); }); });
      var total = L.length; if (this.lim != null) L = L.slice(0, this.lim);
      res = { data: this.head ? null : L, error: null, count: this.cnt ? total : undefined };
      if (this.one) res.data = L[0] || null;
    }
    if (this.one && res.data && Array.isArray(res.data)) res.data = res.data[0] || null;
    return res;
  };
  P.then = function (ok, ko) {
    var self = this;
    return new Promise(function (r) { setTimeout(function () { r(self.exec()); }, 60); }).then(ok, ko);
  };

  var RPC = {
    annuaire_icp: function () { return tbl("pompiers").map(function (p) { return { id: p.id, prenom: p.prenom, nom: p.nom, grade: p.grade, garde: p.garde, sexe: p.sexe, anniv: p.anniv }; }); },
    mon_pompier_id_icp: function () { return DEMO.mon_id || null; },
    type_compte_icp: function () { return role; },
    definir_ma_naissance: function (a) { var p = tbl("pompiers").filter(function (x) { return x.id === DEMO.mon_id; })[0]; if (p) { p.anniv = a.p_anniv; p.annee = a.p_annee; } return null; },
  };
  function canal() { var c = { on: function () { return c; }, subscribe: function (cb) { if (cb) setTimeout(function () { cb("SUBSCRIBED"); }, 0); return c; }, send: function () { return Promise.resolve("ok"); }, unsubscribe: function () { return Promise.resolve(); } }; return c; }
  var client = {
    from: function (n) { return new Req(n); },
    rpc: function (n, a) { return Promise.resolve({ data: RPC[n] ? RPC[n](a || {}) : null, error: null }); },
    channel: canal, removeChannel: function () { return Promise.resolve(); },
    functions: { invoke: function () { return Promise.resolve({ data: { ok: true, demo: true }, error: null }); } },
    storage: { from: function () { return { upload: function () { return Promise.resolve({ data: {}, error: null }); }, getPublicUrl: function (p) { return { data: { publicUrl: p } }; },
      createSignedUrl: function () { return Promise.resolve({ data: { signedUrl: "" }, error: null }); }, remove: function () { return Promise.resolve({ error: null }); } }; } },
    auth: {
      getSession: function () { return Promise.resolve({ data: { session: session }, error: null }); },
      getUser: function () { return Promise.resolve({ data: { user: user }, error: null }); },
      onAuthStateChange: function () { return { data: { subscription: { unsubscribe: function () {} } } }; },
      signInWithPassword: function () { return Promise.resolve({ data: { session: session, user: user }, error: null }); },
      signOut: function () { location.href = location.pathname + "?demo" + (role === "admin" ? "" : "=" + role); return Promise.resolve({ error: null }); },
      updateUser: function () { return Promise.resolve({ data: { user: user }, error: null }); },
      verifyOtp: function () { return Promise.resolve({ data: { session: session }, error: null }); },
    },
  };
  // le vrai script est chargé juste avant (CDN) : on le remplace
  window.supabase = { createClient: function () { return client; } };

  // ----- bandeau « démo » avec choix du profil -----
  function barre() {
    if (DEMO.sansBarre || window.parent !== window || document.getElementById("demoBar")) return; // pas de bandeau dans les cadres (Mon sport…)
    var st = document.createElement("style");
    st.textContent = "#demoBar{position:fixed;left:10px;bottom:10px;z-index:99990;font:600 12px Inter,sans-serif;color:#fff;background:rgba(15,23,42,.92);border:1px solid rgba(251,191,36,.6);border-radius:14px;padding:7px 10px;max-width:calc(100vw - 20px);backdrop-filter:blur(6px);box-shadow:0 6px 20px rgba(0,0,0,.4)}"
      + "#demoBar b{color:#fbbf24}#demoBar a{color:#fff;text-decoration:none;padding:3px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.25);margin-left:4px;display:inline-block}#demoBar a.on{background:#ea580c;border-color:#ea580c}"
      + "#demoBar small{display:block;font-weight:500;opacity:.75;margin-top:3px}body.tv-on #demoBar{display:none}@media(max-width:800px){#demoBar{bottom:72px}}";
    document.head.appendChild(st);
    var b = document.createElement("div"); b.id = "demoBar";
    var lien = function (r, t) { return '<a class="' + (r === role ? "on" : "") + '" href="?demo' + (r === "admin" ? "" : "=" + r) + '">' + t + "</a>"; };
    b.innerHTML = "🎬 <b>DÉMO</b> · données fictives" + lien("admin", "Direction") + lien("chef", "Chef de centre") + lien("pompier", "Pompier") + lien("tv", "Télé de la salle")
      + "<small>Rien n'est enregistré : tout revient à zéro au rechargement.</small>";
    document.body.appendChild(b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", barre); else barre();
})();
