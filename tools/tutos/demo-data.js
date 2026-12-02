/* Jeu de démonstration des tutos : uniquement des données fictives (aucun vrai proche, aucune vraie photo de famille). */
"use strict";
const { SITE } = require("../../test/harness/fixtures");
const IMG = (f) => SITE + "/Documents%20partages/Photos%20cadeaux/__test__/" + f;
const base = { Statut: "Disponible", EtatCadeau: "Dans la liste", CadeauCommun: false, MontantPromis: 0, NbParticipants: 0, LienImage: "" };
const G = (o) => Object.assign({}, base, o);

function catalogue() {
  return [
    G({ Id: 1, Title: "Les comptines de Léo", Categorie: "Tonie", Prix: "17,99", LienAchat: "https://tonies.com/fr-fr/", LienImage: IMG("tonie-leo.jpg"), AgeConseille: "1 an et +", Priorite: "1 — Coup de cœur" }),
    G({ Id: 2, Title: "Du rififi au royaume des contes", Categorie: "Tonie", Prix: "14,99", LienAchat: "https://tonies.com/fr-fr/", LienImage: IMG("tonie-alix.jpg"), AgeConseille: "3 ans et +", Priorite: "2 — Elle adorerait" }),
    G({ Id: 3, Title: "Selena et le grand voyage", Categorie: "Tonie", Prix: "14,99", LienAchat: "https://tonies.com/fr-fr/", LienImage: IMG("tonie-selena.jpg"), AgeConseille: "3 ans et +", Priorite: "3 — Ça lui ferait plaisir" }),
    G({ Id: 4, Title: "Berceuses du monde", Categorie: "Tonie", Prix: "14,99", LienAchat: "https://tonies.com/fr-fr/", AgeConseille: "1 an et +", Priorite: "1 — Coup de cœur" }),
    G({ Id: 5, Title: "Mon imagier des animaux", Categorie: "Livres", Prix: "11,90", LienAchat: "https://www.fnac.com/", AgeConseille: "1 an et +", Priorite: "2 — Elle adorerait" }),
    G({ Id: 6, Title: "Cubes empilables en tissu", Categorie: "Jouets", Prix: "19,90", LienAchat: "https://www.kingjouet.com/", AgeConseille: "1 an et +", Priorite: "2 — Elle adorerait" }),
    G({ Id: 7, Title: "Draisienne en bois", Categorie: "Jouets", Prix: "120", LienAchat: "https://www.kingjouet.com/", AgeConseille: "2 ans et +", Priorite: "1 — Coup de cœur", CadeauCommun: true, MontantPromis: 45, NbParticipants: 2 }),
    G({ Id: 8, Title: "Pyjama étoiles 18-24 mois", Categorie: "Vêtements", Prix: "16,99", LienAchat: "https://www.laredoute.fr/", AgeConseille: "18 mois et +", Priorite: "3 — Ça lui ferait plaisir" }),
    G({ Id: 9, Title: "Une journée au zoo", Categorie: "Moments à partager", Prix: null, LienAchat: SITE + "/SitePages/Envies-Eleanore.aspx", DescriptionIdee: "Au printemps, avec un pique-nique.", Priorite: "2 — Elle adorerait" }),
    G({ Id: 10, Title: "Un après-midi à la ferme", Categorie: "Moments à partager", Prix: "25", LienAchat: SITE + "/SitePages/Envies-Eleanore.aspx", DescriptionIdee: "Nourrir les chèvres et caresser les lapins.", Priorite: "1 — Coup de cœur" }),
    G({ Id: 11, Title: "Livre à toucher : la ferme", Categorie: "Livres", Prix: "9,95", LienAchat: "https://www.fnac.com/", Priorite: "4 — 🌱 Pas encore l’âge, mais on y pense", AgeConseille: "1 an et +" }),
  ];
}
module.exports = { catalogue };
