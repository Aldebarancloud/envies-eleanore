/*
 * Adresses du site (privées) : config/site.json, jamais versionné.
 * Sans ce fichier, on utilise config/site.exemple.json (adresses fictives) : le build et les
 * tests fonctionnent, mais le résultat ne doit pas être publié.
 * Dans les sources, les adresses sont remplacées par des marqueurs %%NOM%% :
 *   SITE        https://<tenant>.sharepoint.com/sites/<site>
 *   SITE_RE     la même adresse, échappée pour une expression régulière JavaScript
 *   HOTE_RE     https://<tenant>.sharepoint.com, échappé
 *   CHEMIN      /sites/<site>          CHEMIN_RE  la même chose, échappée
 *   LIEN_COURT  lien court donné dans l'invitation et le QR
 *   PROJET_CLAUDE  projet Claude ouvert par « Vérifier les prix avec Claude »
 *   PROJET_APP_CLAUDE  le même projet, ouvert dans l'application (claude://…)
 */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const LOCAL = path.join(ROOT, "config", "site.json"), EXEMPLE = path.join(ROOT, "config", "site.exemple.json");

function charger() {
  const reel = fs.existsSync(LOCAL);
  const c = JSON.parse(fs.readFileSync(reel ? LOCAL : EXEMPLE, "utf8"));
  const site = String(c.siteSharePoint || "").replace(/\/+$/, "");
  const u = new URL(site);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\//g, "\\/");
  const valeurs = {
    SITE: site, SITE_RE: esc(site), HOTE_RE: esc(u.origin), CHEMIN: u.pathname, CHEMIN_RE: esc(u.pathname),
    LIEN_COURT: String(c.lienCourt || "").replace(/\/+$/, ""), PROJET_CLAUDE: String(c.projetClaude || ""),
    PROJET_APP_CLAUDE: String(c.projetClaude || "").replace(/^https:\/\//, "claude://"),
  };
  const remplir = (t) => t.replace(/%%([A-Z_]+)%%/g, (m, k) => {
    if (!(k in valeurs)) throw new Error(`Marqueur inconnu ${m}`);
    return valeurs[k];
  });
  return { reel, valeurs, remplir };
}
module.exports = charger;
