/*
 * Faux SharePoint pour la recette locale (Playwright).
 *
 * Toutes les requêtes vers le tenant SharePoint (config/site.json ou site.exemple.json) sont interceptées :
 *  - la page SitePages/Envies-Eleanore.aspx est remplacée par une page minimale qui
 *    reproduit le contrat SPFx (define AMD + BaseClientSideWebPart + spHttpClient) ;
 *  - le vrai chargeur SPFx (spfx/catalogue-loader_*.js), l'amorce et le bundle
 *    viennent de dist/ (donc on teste exactement ce qui sera publié) ;
 *  - les illustrations viennent de assets/Ambiances ;
 *  - l'API REST /_api est simulée avec un état en mémoire (réservations, demandes,
 *    participations, petits mots, fiche) et un faux flux « réservation privée ».
 *
 * Options : role ("admin"|"proche"), user {Id, Title}, amb (valeur stockée dans la fiche),
 * flowDelay (ms avant traitement d'une demande), restDelay (latence de chaque appel REST),
 * ficheDelay (latence spécifique de la fiche, pour BUG-001), fail (regex d'URL → statut HTTP),
 * spChrome (ajoute un faux bandeau SharePoint pour tester son masquage), names (AuthorId → prénom fictif, pour les tutos).
 */
"use strict";
const fs = require("fs"), path = require("path");
const { SITE, catalogue, fiche } = require("./fixtures");
const CFG = require("../../build/config.js")();

const ROOT = path.join(__dirname, "..", "..");
const GUID = {
  catalogue: "7df5ab16-4ee3-4f06-91a3-8b8c92414ba7", bookings: "3f460377-8948-4b56-b071-1ada650972ed",
  requests: "09e4a003-63ec-4719-a3b7-b956032c9000", parts: "e0ac5c68-7386-4a49-9909-2a6bd3bde202",
  fiche: "9b249f1b-5024-43c5-8b2d-533bda95ffd7", mots: "d4042c2c-db4e-4eb3-878e-7557e9309094",
};
const MIME = { ".js": "application/javascript; charset=utf-8", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".json": "application/json", ".html": "text/html; charset=utf-8" };
const ADMIN_PERM = { High: "2147483647", Low: "4294967295" }, GUEST_PERM = { High: "176", Low: "138612833" };

function distFiles() {
  const dist = process.env.ELEANORE_DIST || path.join(ROOT, "dist");
  const info = JSON.parse(fs.readFileSync(path.join(dist, "build-info.json"), "utf8"));
  return { amorce: path.join(dist, "catalogue-app.js"), app: path.join(dist, "app", info.file), file: info.file, version: info.version };
}

function page(opts) {
  const loader = CFG.remplir(fs.readFileSync(path.join(ROOT, "spfx", "catalogue-loader_30ff8f831ac2e9570ca7.js"), "utf8"));
  const chrome = opts.spChrome ? `<div id="SuiteNavWrapper" style="height:48px;background:#0f6cbd;color:#fff">Bandeau SharePoint</div><div class="sp-pageheader" style="height:120px;background:#eee">En-tête du site SharePoint</div>` : "";
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Les envies d'Eléanore (recette)</title></head>
<body style="margin:0">${chrome}<div id="spPageCanvasContent"><div id="root"></div></div>
<script>
window.__T0 = performance.now(); window.__errors = [];
window.addEventListener("error", function (e) { window.__errors.push(String(e.message)); });
window.addEventListener("unhandledrejection", function (e) { window.__errors.push("REJ " + (e.reason && (e.reason.stack || e.reason.message) || e.reason)); });
function Base() { this.domElement = document.getElementById("root"); this.context = { pageContext: { web: { absoluteUrl: "${SITE}" } }, spHttpClient: { fetch: function (u, c, o) { return fetch(u, o); } } }; }
window.define = function (n, d, f) { window.__MOD = f({ BaseClientSideWebPart: Base }, { SPHttpClient: { configurations: { v1: {} } } }); };
</script>
<script>${loader}</script>
<script>try { new (window.__MOD.default)().render(); } catch (e) { window.__errors.push("RENDER " + e.stack); }</script>
</body></html>`;
}

function createState(opts) {
  const user = opts.user || { Id: 5, Title: "Test Mamie" };
  return {
    user, role: opts.role || "proche",
    lists: {
      catalogue: opts.catalogue || catalogue(),
      fiche: fiche(opts.amb),
      bookings: (opts.bookings || []).map((b) => Object.assign({ EtatReservation: "Réservé", MerciEnvoye: false, Created: new Date().toISOString() }, b)),
      requests: [], parts: (opts.parts || []).slice(), mots: (opts.mots || []).slice(),
    },
    nextId: 500, writes: [],
  };
}

function matchFilter(item, filter) {
  if (!filter) return true;
  return filter.split(/\s+and\s+/i).every((cond) => {
    const m = /^(\w+)\s+(eq|ne)\s+(.+)$/.exec(cond.trim()); if (!m) return true;
    let v = m[3].trim(); v = /^'.*'$/.test(v) ? v.slice(1, -1) : isNaN(Number(v)) ? v : Number(v);
    const iv = item[m[1]];
    return m[2] === "eq" ? iv == v : iv != v; // eslint-disable-line eqeqeq
  });
}

function processRequest(state, req) {
  const gift = state.lists.catalogue.find((g) => g.Id === Number(req.CadeauId));
  if (!gift || ["Archivé", "Déjà reçu", "Brouillon"].includes(gift.EtatCadeau)) { req.Resultat = "Réservation refusée : ce cadeau est archivé."; return; }
  const taken = state.lists.bookings.find((b) => b.CadeauId === gift.Id);
  if (taken || gift.Statut !== "Disponible") { req.Resultat = "Ce cadeau vient d’être choisi par un autre proche."; return; }
  const b = { Id: ++state.nextId, Title: req.Title, CadeauId: gift.Id, AuthorId: req.AuthorId, EtatReservation: "Réservé", Created: new Date().toISOString(), MerciEnvoye: false };
  state.lists.bookings.push(b); gift.Statut = "Réservé";
  req.Resultat = "OK"; req.LienReservation = `${SITE}/Lists/Rservations/DispForm.aspx?ID=${b.Id}`;
}

async function install(page_, opts = {}) {
  const state = createState(opts);
  const dist = distFiles();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const json = (route, body, status = 200, headers = {}) => route.fulfill({ status, contentType: "application/json", headers, body: JSON.stringify(body) });

  await page_.route(new RegExp("^" + CFG.valeurs.HOTE_RE + "\\/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), p = decodeURIComponent(url.pathname), method = req.method();
    // Pages et fichiers statiques
    if (p.endsWith("/SitePages/Envies-Eleanore.aspx")) return route.fulfill({ status: 200, contentType: MIME[".html"], body: page(opts) });
    if (p.endsWith("/Interface-cadeaux/catalogue-app.js")) return route.fulfill({ status: 200, contentType: MIME[".js"], body: fs.readFileSync(dist.amorce) });
    if (p.includes("/Interface-cadeaux/app/")) {
      if (opts.appDelay) await sleep(opts.appDelay);
      return route.fulfill({ status: 200, contentType: MIME[".js"], headers: { "cache-control": "public, max-age=86400" }, body: fs.readFileSync(dist.app) });
    }
    if (p.includes("/SiteAssets/Ambiances/")) {
      const f = path.join(ROOT, "assets", "Ambiances", path.basename(p));
      if (opts.assetDelay) await sleep(opts.assetDelay);
      return fs.existsSync(f) ? route.fulfill({ status: 200, contentType: MIME[path.extname(f)] || "application/octet-stream", body: fs.readFileSync(f) }) : route.fulfill({ status: 404, body: "" });
    }
    if (p.includes("/Photos cadeaux/__test__/")) {
      const f = path.join(ROOT, "test", "harness", "images", path.basename(p));
      return fs.existsSync(f) ? route.fulfill({ status: 200, contentType: MIME[path.extname(f)], body: fs.readFileSync(f) }) : route.fulfill({ status: 404, body: "" });
    }
    if (p.endsWith("/Photos cadeaux/Illustration-Eleanor.png")) return route.fulfill({ status: 200, contentType: "image/jpeg", body: fs.readFileSync(path.join(ROOT, "test", "harness", "images", "illustration-eleanore.jpg")) });
    if (/\.(mp4|m4a|webm)$/.test(p)) {
      // médias fictifs (tutos) : test/harness/media/<nom>, sinon fichier vide
      const mf = path.join(ROOT, "test", "harness", "media", path.basename(p));
      return route.fulfill({ status: 200, contentType: p.endsWith(".m4a") ? "audio/mp4" : "video/mp4", body: fs.existsSync(mf) ? fs.readFileSync(mf) : Buffer.alloc(0) });
    }
    if (!p.includes("/_api/")) return route.fulfill({ status: 404, body: "" });

    // --- REST
    if (opts.restDelay) await sleep(opts.restDelay);
    if (opts.fail) for (const [re, st] of opts.fail) if (re.test(req.url())) return json(route, { error: "simulé" }, st);
    if (method !== "GET") state.writes.push({ method, url: p + url.search, body: req.postData() });
    if (/\/currentuser/.test(p)) return json(route, state.user);
    if (/EffectiveBasePermissions/.test(p)) return json(route, state.role === "admin" ? ADMIN_PERM : GUEST_PERM);
    if (/SP\.Web\.ShareObject|\/Files\/add|AttachmentFiles\/add|\/recycle\(\)$/.test(p) && !/lists\(guid'[^']+'\)\/items\(\d+\)\/recycle/.test(p)) return json(route, {}, 200);
    if (/\/GetFileByServerRelativeUrl|\/GetFolderByServerRelativeUrl/.test(p)) return json(route, { value: [] });
    const lm = /lists\(guid'([0-9a-f-]+)'\)(\/items(?:\((\d+)\))?)?(\/.*)?$/.exec(p);
    if (!lm) return json(route, { value: [] });
    const name = Object.keys(GUID).find((k) => GUID[k] === lm[1]);
    const list = state.lists[name] || [];
    const id = lm[3] ? Number(lm[3]) : null, tail = lm[4] || "";
    if (name === "fiche" && opts.ficheDelay && method === "GET") await sleep(opts.ficheDelay);
    if (/EffectiveBasePermissions/.test(tail)) return json(route, state.role === "admin" ? ADMIN_PERM : GUEST_PERM);
    if (/AttachmentFiles/.test(tail)) return json(route, { value: [] });
    const body = req.postData() ? JSON.parse(req.postData()) : null;
    if (id !== null) {
      const it = list.find((x) => x.Id === id);
      if (!it) return json(route, { error: "introuvable" }, 404);
      if (tail === "/recycle()") {
        if (name === "bookings" && state.role !== "admin" && it.AuthorId !== state.user.Id) return json(route, { error: "refusé" }, 403);
        list.splice(list.indexOf(it), 1);
        if (name === "bookings") { const g = state.lists.catalogue.find((x) => x.Id === it.CadeauId); g && (g.Statut = "Disponible"); }
        return json(route, {}, 200);
      }
      if (method === "PATCH" || method === "MERGE" || (method === "POST" && /MERGE/.test(req.headers()["x-http-method"] || ""))) {
        if (name === "bookings" && state.role !== "admin" && it.AuthorId !== state.user.Id) return json(route, { error: "refusé" }, 403);
        Object.assign(it, body); return route.fulfill({ status: 204, body: "" });
      }
      if (method === "DELETE") { list.splice(list.indexOf(it), 1); return route.fulfill({ status: 204, body: "" }); }
      return json(route, it, 200, { ETag: '"1"' });
    }
    if (method === "POST") {
      const it = Object.assign({ Id: ++state.nextId, AuthorId: state.user.Id, Created: new Date().toISOString() }, body);
      if (name === "requests") { it.Resultat = "En cours de confirmation — n’achetez pas encore ce cadeau."; setTimeout(() => processRequest(state, it), opts.flowDelay ?? 1500); }
      if (name === "parts") it.Annulee = false;
      list.push(it); return json(route, it, 201);
    }
    // GET collection
    const filter = url.searchParams.get("$filter");
    let rows = list.filter((x) => matchFilter(x, filter));
    if (/\$expand=Author|Author\//.test(url.search)) rows = rows.map((x) => Object.assign({ Author: { Title: x.AuthorId === state.user.Id ? state.user.Title : (opts.names && opts.names[x.AuthorId]) || "Test Proche " + x.AuthorId, EMail: "test" + x.AuthorId + "@exemple.invalid" }, AttachmentFiles: [] }, x));
    return json(route, { value: rows });
  });
  return state;
}

module.exports = { install, SITE, GUID, distFiles };
