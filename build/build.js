#!/usr/bin/env node
/*
 * Build du site « Les envies d'Eléanore ».
 *
 *   node build/build.js            → dist/app/catalogue-app-<sha12>.js + dist/catalogue-app.js (amorce)
 *   node build/build.js --check    → reconstruit et vérifie seulement (aucun fichier écrit)
 *   node build/build.js --version 1.24.2 --no-tech-filter --out /tmp/x
 *
 * Bundle final = src/extension.js + "\n" + noyau corrigé (build/core-patches.js).
 * La version vient de package.json (« version »), sauf --version.
 */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const CFG = require("./config.js")();

const ROOT = path.join(__dirname, "..");
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const has = (k) => process.argv.includes(k);
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const VERSION = arg("--version") || pkg.version;
const OUT = arg("--out") || path.join(ROOT, "dist");
const BASE_URL = CFG.valeurs.SITE + "/Documents%20partages/Interface-cadeaux/app/";

function build() {
  let t = CFG.remplir(fs.readFileSync(path.join(ROOT, "src/core/catalogue-core-1.3.0.min.js"), "utf8"));
  const once = (from, to, label) => {
    const n = t.split(from).length - 1;
    if (n !== 1) throw new Error(`Correctif noyau « ${label} » : ${n} occurrence(s) au lieu de 1`);
    t = t.replace(from, () => to);
  };
  once('window.__eleanoreAppVersion="1.3.0";', `window.__eleanoreAppVersion="${VERSION}";`, "version");
  require("./core-patches.js")(once, { hideTechnicalItem: !has("--no-tech-filter") });
  let ext = CFG.remplir(fs.readFileSync(path.join(ROOT, "src/extension.js"), "utf8"));
  ext = ext.replace(/var APP_VERSION = "[^"]*";/, `var APP_VERSION = "${VERSION}";`);
  t = ext + (ext.endsWith("\n") ? "" : "\n") + t;
  // « Brouillon » est un état technique : jamais proposé aux proches (noyau + extension).
  t = t.split('["Archivé","Déjà reçu"]').join('["Archivé","Déjà reçu","Brouillon"]');
  new vm.Script(t, { filename: "catalogue-app.js" }); // contrôle de syntaxe
  return t;
}

function amorce(file) {
  return `/* Les envies d'Eléanore — amorce v${VERSION} (générée par build/build.js).
   Le chargeur SPFx relit toujours ce petit fichier (sans cache), qui charge ensuite
   le bundle versionné app/${file} (mis en cache 24 h par le navigateur). */
(function () {
  /* Affichage sans habillage SharePoint (?env=WebView) : sur téléphone, ou pour un
     proche déjà venu sur cet appareil, on redirige tout de suite, avant de charger
     l'application, au lieu de recharger la page après coup (BUG-001). */
  try {
    var u = window.location, small = Math.min(screen.width || 9999, window.innerWidth || 9999) <= 700;
    var role = localStorage.getItem("eleanore-role:${CFG.valeurs.SITE}");
    var page = /Envies-Eleanore\\.aspx/i.test(u.pathname), home = /^${CFG.valeurs.CHEMIN_RE}\\/?$/i.test(u.pathname);
    if ((page || home) && !/[?&]env=/i.test(u.search) && (small || role === "proche")) {
      /* voile crème immédiat : SharePoint disparaît pendant le rechargement */
      var c = document.createElement("div");
      c.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#fbf6ef";
      (document.body || document.documentElement).appendChild(c);
      u.replace((home ? u.pathname.replace(/\\/?$/, "/SitePages/Envies-Eleanore.aspx") : u.pathname) + (u.search ? u.search + "&" : "?") + "env=WebView" + u.hash);
      return;
    }
  } catch (e) { }
  var B = "${BASE_URL}", F = "${file}", n = 0;
  window.__eleanoreAppFile = F;
  function go(bust) {
    var s = document.createElement("script");
    s.src = B + F + (bust ? "?r=" + Date.now() : "");
    s.async = true;
    s.onerror = function () {
      s.remove();
      if (++n < 2) go(true);
      else if (window.__eleanoreDefine) window.__eleanoreDefine(function () { throw new Error("chargement"); });
    };
    document.head.appendChild(s);
  }
  go(false);
})();
`;
}

if (!CFG.reel) console.warn("! config/site.json absent : adresses d'exemple (config/site.exemple.json). Ne pas publier ce build.");
const code = build();
const sha = crypto.createHash("sha256").update(code).digest("hex");
const file = `catalogue-app-${sha.slice(0, 12)}.js`;
if (has("--check")) { console.log(`OK ${VERSION} ${file} ${code.length} octets`); process.exit(0); }
fs.mkdirSync(path.join(OUT, "app"), { recursive: true });
fs.writeFileSync(path.join(OUT, "app", file), code);
const amorceCode = amorce(file);
new vm.Script(amorceCode, { filename: "amorce catalogue-app.js" }); // contrôle de syntaxe de l'amorce
fs.writeFileSync(path.join(OUT, "catalogue-app.js"), amorceCode);
fs.writeFileSync(path.join(OUT, "build-info.json"), JSON.stringify({ version: VERSION, file, sha256: sha, bytes: code.length, date: new Date().toISOString() }, null, 2));
console.log(`OK ${VERSION} → ${path.relative(ROOT, path.join(OUT, "app", file))} (${code.length} octets, sha256 ${sha})`);
