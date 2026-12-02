/* Parcours parents — « Préparer, suivre, remercier » (proches et messages fictifs). */
"use strict";
const card = (p, t) => p.locator("#grid article.card", { hasText: t });
const ATT = (id) => [{ FileName: "mot-vocal.m4a", ServerRelativeUrl: require("../../build/config.js")().valeurs.CHEMIN + "/Lists/Mots/Attachments/" + id + "/mot-vocal-demo.m4a" }];

module.exports = {
  role: "admin",
  user: { Id: 1, Title: "Parent" },
  // Dates simulées : Noël pour les thèmes Noël / Classique / Sainte, l'anniversaire (1er août dans le jeu de démo) pour le thème Anniversaire.
  clock: (amb) => (amb === "anniv" ? "2026-07-10T10:00:00" : "2026-12-10T10:00:00"),
  dayJ: (amb) => (amb === "anniv" ? "2026-08-02T10:00:00" : "2026-12-27T10:00:00"),
  mock: (demo, amb) => { const C = (d) => (amb === "anniv" ? d.replace("2026-11-", "2026-06-") : d); return {
    names: { 9: "Tonton Paul", 10: "Mamie Jo", 11: "Tata Lou", 12: "Papi René" },
    bookings: [{ Id: 401, CadeauId: 1, AuthorId: 9, Created: C("2026-11-20T10:00:00Z") }, { Id: 402, CadeauId: 5, AuthorId: 10, Created: C("2026-11-22T10:00:00Z") }],
    parts: [{ Id: 451, CadeauId: 7, AuthorId: 11, Montant: 30, Created: C("2026-11-23T10:00:00Z"), Annulee: false }, { Id: 452, CadeauId: 7, AuthorId: 12, Montant: 15, Created: C("2026-11-24T10:00:00Z"), Annulee: false }],
    mots: [
      { Id: 471, CadeauId: 1, AuthorId: 9, MotPourEleanore: (amb === "anniv" ? "Joyeux anniversaire ma petite étoile !" : "Joyeux Noël ma petite étoile !") + " Des comptines pour danser avec Nono. Tonton Paul", Created: C("2026-11-20T10:05:00Z"), AttachmentFiles: ATT(471) },
      { Id: 472, CadeauId: 5, AuthorId: 10, MotPourEleanore: "Pour apprendre les animaux de la ferme. Plein de bisous, Mamie Jo", Created: C("2026-11-22T10:05:00Z") },
    ],
  }; },
  chapters: [
    ["Préparer la liste", "Classer les envies, les cadeaux à plusieurs, sa fiche."],
    ["Ajouter des idées", "Par un lien de boutique, ou un moment à partager."],
    ["Gérer une idée", "Retirer une idée, et « C’est le moment ! »."],
    ["Ambiance et invitations", "Le thème du site, puis les proches."],
    ["Pendant l’attente", "Les surprises restent des surprises."],
    ["Le jour J", "Tout découvrir, marquer reçu, dire merci."],
    ["Les souvenirs", "Chaque mot est gardé pour Eléanore."],
    ["C’est tout !", "Le guide reste dans l’Espace parents."],
  ],
  async run(r, p, h) {
    const M = r.mob;
    const closeDlg = () => h.closeTop();
    const openParents = async () => {
      if (await p.locator("#pDash").isVisible().catch(() => false)) return;   // déjà ouvert (sur ordinateur il reste ouvert)
      const t = p.locator("#parentToggle");
      if (await t.isVisible().catch(() => false)) await r.tap(t, { after: 900 });
      else { await r.tap("#menuBtn", { after: 700 }); await r.tap(p.locator("#mmenu").getByText("Espace parents"), { after: 900 }); }
    };
    const parentBtn = async (id, cap) => {
      await openParents();
      if (cap) await r.caption(cap);
      await r.tap(id, { after: 1100 });
    };

    // 1 — Préparer la liste
    await h.chapter(1);
    await r.caption("Connectés en parents, chaque carte a ses réglages.");
    const c1 = card(p, "Berceuses du monde");
    await r.scrollTo(c1, 0.25);
    await r.caption("Le menu des cœurs classe l’envie : coup de cœur, elle adorerait…");
    await r.select(c1.locator("select.envieadmin"), (await c1.locator("select.envieadmin option").nth(2).textContent()).trim());
    await r.caption("« Pas encore l’âge » garde une idée pour plus tard.");
    await r.pause(1600);
    const c2 = card(p, "Cubes empilables");
    await r.scrollTo(c2, 0.3);
    await r.caption("« À offrir à plusieurs » : le prix devient l’objectif de la cagnotte.");
    await r.tap(c2.locator("input[data-commun]"), { after: 1400 });
    await r.caption("Dans « Sa fiche » : ses tailles, sa pointure, ses goûts.");
    await parentBtn("#pFiche");
    await r.type("textarea[data-fid='3']", "21");
    await r.caption("Seul ce qui est rempli s’affiche pour les proches.");
    await r.tap("#ficheSave", { after: 1600 });

    // 2 — Ajouter des idées
    await h.chapter(2, async () => { await p.evaluate(() => { document.querySelectorAll("dialog[open]").forEach((d) => d.close()); window.scrollTo(0, 0); }); });
    await r.caption("« Ajouter par lien » : on colle le lien d’une boutique.");
    await parentBtn("#pLink");
    await r.type("#linkUrls", "https://www.king-jouet.com/puzzle-animaux-de-la-ferme", { delay: 22 });
    await r.select("#linkCat", "Jouets");
    await r.tap("#linkGo", { after: 1400 });
    await r.caption("Le brouillon est créé, invisible pour les proches.");
    await r.pause(1500);
    await r.caption("« Copier la demande » : Claude complète la fiche dans le projet.");
    await r.tap("#linkCopy", { after: 1800 });
    await closeDlg();
    await r.caption("« Ajouter un moment » : une sortie, une activité.");
    await parentBtn("#pMoment");
    await r.type("#momTitle", "Un spectacle de marionnettes", { delay: 40 });
    await r.type("#momPrix", "15");
    await r.tap("#momSave", { after: 1800 });
    await r.caption("Le moment est publié : les proches peuvent le réserver.");
    await r.pause(1600);

    // 3 — Gérer une idée
    await h.chapter(3, async () => { await p.evaluate(() => { document.querySelectorAll("dialog[open]").forEach((d) => d.close()); window.scrollTo(0, 0); }); });
    const c3 = card(p, "Pyjama étoiles");
    await r.scrollTo(c3, 0.25);
    await r.caption("Dans la fiche d’une idée, « Retirer de la liste » quand elle n’a plus lieu d’être.");
    await r.tap(c3.locator("[data-open]").last(), { after: 1200 });
    const arch = p.locator("#detail [data-archive]");
    await r.scrollTo(arch, 0.55);
    const bx = await r.box(arch); await r.moveTo(bx.x, bx.y);
    await r.pause(1800);
    await closeDlg();
    await r.caption("Quand Eléanore atteint l’âge conseillé, « C’est le moment » vous prévient.");
    await parentBtn("#pDash");
    const promote = p.locator("#dashDlg [data-promote]").first();
    if (await promote.count()) { await r.scrollTo(promote, 0.45); await r.tap(promote, { after: 1600 }); }
    await r.pause(1000);
    await closeDlg();

    // 4 — Ambiance et invitations
    await h.chapter(4, async () => { await p.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close())); });
    await r.caption("« Ambiance » : automatique selon la saison, ou choisie à la main.");
    await parentBtn("#pAmb");
    const auto = p.locator('#ambDlg [data-amb="auto"]');
    const ab = await r.box(auto); await r.moveTo(ab.x, ab.y);
    await r.caption("On l’essaie en aperçu ; « Mettre en ligne » l’applique à tout le monde.");
    await r.pause(2200);
    await closeDlg();
    await r.caption("« Inviter des proches » : leurs adresses mail, et c’est parti.");
    await parentBtn("#pInv");
    await p.locator("#invMails").fill("");
    await r.type("#invMails", "mamie.jo@exemple.fr", { delay: 35 });
    await r.tap("#invGo", { after: 1800 });
    await r.caption("Puis le petit message tout prêt, et la jolie carte avec son QR code.");
    await r.scrollTo(p.locator("#invDl"), 0.5);
    await r.tap("#invDl", { after: 1800 });
    await closeDlg();

    // 5 — Pendant l’attente
    await h.chapter(5, async () => { await p.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close())); });
    await r.caption("Quand une envie est réservée, un mail vous prévient, sans dire laquelle.");
    await r.pause(1800);
    await r.caption("« Qui a offert quoi » reste un résumé : chut, c’est une surprise !");
    await parentBtn("#pDash");
    await r.pause(2600);
    await closeDlg();
    await r.caption("Vous pouvez aussi réserver ou participer, sans voir les autres.");
    const c5 = card(p, "Selena");
    await r.scrollTo(c5, 0.25);
    await r.tap(c5.locator("[data-open]").last(), { after: 1300 });
    await r.scrollTo(p.locator("#detail .reservationbox"), 0.45);
    await r.pause(1800);
    await closeDlg();

    // 6 — Le jour J
    await h.chapter(6, async () => { await p.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close())); await p.clock.setFixedTime(new Date(module.exports.dayJ(h.amb))); });
    await r.caption("Le jour J, un mail vous apporte à tous les deux les petits mots.");
    await parentBtn("#pDash");
    await r.caption("Tout se dévoile : qui a offert quoi, avec leurs mots.");
    await r.pause(2200);
    const au = p.locator("#dashDlg audio").first();
    if (await au.count()) {
      await r.scrollTo(au, 0.5);
      await r.caption("On écoute les messages vocaux.");
      const ab2 = await r.box(au); await r.moveTo(ab2.x - (await au.boundingBox()).width / 2 + 22, ab2.y);
      await au.evaluate((a) => a.play().catch(() => {}));
      await r.pause(3600);
    }
    await r.scrollTo(p.locator("[data-closeopen]"), 0.4);
    await r.caption("« Tout marquer comme reçu » ; on décoche ce qui n’est pas arrivé.");
    await r.tap("[data-closeopen]", { after: 900 });
    await r.tap("[data-closego]", { after: 1800 });
    await r.caption("« Dire merci » prépare une jolie carte.");
    await r.scrollTo(p.locator(".mercibtn").first(), 0.45);
    await r.tap(p.locator(".mercibtn").first(), { after: 1500 });
    await r.scrollTo(p.locator("#carteText"), 0.4);
    await r.caption("Une photo, un mot… et la carte part depuis votre téléphone.");
    await r.pause(2000);
    await r.scrollTo(p.locator("#carteSend"), 0.6);
    const sb = await r.box("#carteSend"); await r.moveTo(sb.x, sb.y);
    await r.pause(1600);
    await closeDlg();

    // 7 — Souvenirs
    await h.chapter(7);
    await r.caption("Chaque mot, avec ses vocaux et ses vidéos, est rangé dans Documents partagés, dossier Souvenirs.");
    await parentBtn("#pDash");
    await r.scrollBy(M ? 420 : 300, 1800);
    await r.pause(2400);
    await closeDlg();

    // 8 — Fin
    await h.chapter(8);
    await r.caption("Les mails d’alerte n’arrivent qu’à vous deux. Le guide reste dans l’Espace parents.");
    await openParents();
    await r.pause(2600);
  },
};
