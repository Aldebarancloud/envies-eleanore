/*
 * Données de test 100 % fictives (aucune donnée familiale réelle).
 * Les prénoms des proches sont inventés et préfixés « Test » dans les écritures.
 */
"use strict";
const SITE = require("../../build/config.js")().valeurs.SITE;
const IMG = (n) => `${SITE}/Documents%20partages/Photos%20cadeaux/__test__/${n}`;

function catalogue() {
  const base = { LienImage: "", Statut: "Disponible", EtatCadeau: "Dans la liste", AgeConseille: "3 ans et +", Priorite: "3 — Ça lui ferait plaisir", CadeauCommun: false, MontantPromis: 0, NbParticipants: 0 };
  const T = (id, Title, Prix, extra) => Object.assign({ Id: id, Title, Categorie: "Tonie", Prix, LienAchat: "https://tonies.com/fr-fr/tonies/test-" + id }, base, extra || {});
  return [
    T(1, "Du riffi au royaume des contes (1/3)", "14,99", { Priorite: "1 — Coup de cœur", LienImage: IMG("tonie-alix.jpg"), AgeConseille: "5 ans et +" }),
    T(2, "Excalibur et la quête des joyaux magiques (3/3)", "14,99", { Priorite: "1 — Coup de cœur", LienImage: IMG("tonie-selena.jpg"), AgeConseille: "5 ans et +" }),
    T(3, "Mystères, petits pièges et sortilèges (2/3)", "14,99", { Priorite: "1 — Coup de cœur", LienImage: IMG("tonie-alix.jpg"), AgeConseille: "5 ans et +", Statut: "Réservé" }),
    T(4, "Mes petits rituels en chansons", "14,99", { Priorite: "2 — Elle adorerait", LienImage: IMG("tonie-leo.jpg") }),
    T(5, "Les comptines de Léo", "17,99", { Priorite: "2 — Elle adorerait", LienImage: IMG("tonie-leo.jpg"), LienAmazon: "https://www.amazon.fr/dp/TEST5" }),
    T(6, "Berceuses du monde", "14,99", { Priorite: "4 — 🌱 Pas encore l’âge, mais on y pense", AgeConseille: "6 ans et +" }),
    T(7, "Un titre volontairement très long pour vérifier que les cartes ne débordent jamais même sur un petit écran de 320 pixels", "9,99", {}),
    T(8, "Émojis & caractères spéciaux : <b>pas de HTML</b> 🎁 « guillemets » l’apostrophe", "12,50", {}),
    T(9, "Idée sans prix", "", {}),
    T(10, "Idée sans lien", "10", { LienAchat: "" }),
    T(11, "Déjà reçue", "14,99", { EtatCadeau: "Déjà reçu" }),
    T(12, "Archivée", "14,99", { EtatCadeau: "Archivé" }),
    Object.assign({}, base, { Id: 20, Title: "Imagier des animaux", Categorie: "Livres", Prix: "11,90", LienAchat: "https://www.fnac.com/test-20", Priorite: "2 — Elle adorerait", AgeConseille: "1 an et +" }),
    Object.assign({}, base, { Id: 21, Title: "Draisienne en bois", Categorie: "Jouets", Prix: "120", LienAchat: "https://www.kingjouet.com/test-21", Priorite: "1 — Coup de cœur", AgeConseille: "2 ans et +", CadeauCommun: true, MontantPromis: 45, NbParticipants: 2 }),
    Object.assign({}, base, { Id: 22, Title: "Une journée au zoo", Categorie: "Moments à partager", Prix: null, LienAchat: SITE + "/SitePages/Envies-Eleanore.aspx", Priorite: "2 — Elle adorerait", AgeConseille: null, DescriptionIdee: "Au printemps, avec un pique-nique." }),
    Object.assign({}, base, { Id: 33, Title: "Contrôle technique — ne pas supprimer", Categorie: "Tonie", Prix: "0", LienAchat: "https://tonies.com/x", EtatCadeau: "Archivé" }),
    Object.assign({}, base, { Id: 40, Title: "À compléter · amazon.fr", Categorie: "Livres", Prix: null, LienAchat: "https://www.amazon.fr/dp/X", EtatCadeau: "Brouillon" }),
  ];
}

function fiche(amb) {
  return [
    { Id: 1, Title: "Date de naissance", Valeur: "2025-08-01", Ordre: 0 },
    { Id: 2, Title: "Taille de vêtements", Valeur: "18-24 mois", Ordre: 1 },
    { Id: 3, Title: "Pointure", Valeur: "", Ordre: 2 },
    { Id: 4, Title: "Ses couleurs préférées", Valeur: "Rose poudré, jaune", Ordre: 3 },
    { Id: 9, Title: "Ambiance", Valeur: amb || "auto", Ordre: 99 },
  ].filter((r) => !(r.Title === "Ambiance" && amb === "aucune")); // "aucune" : fiche sans ligne Ambiance
}

module.exports = { SITE, IMG, catalogue, fiche };
