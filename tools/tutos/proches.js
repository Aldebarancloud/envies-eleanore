/* Parcours proches — « Mamie Jo prépare son cadeau » (données fictives). */
"use strict";
const card = (p, t) => p.locator("#grid article.card", { hasText: t });

module.exports = {
  role: "proche",
  user: { Id: 5, Title: "Mamie Jo" },
  firstVisit: true,
  chapters: [
    ["Découvrir la liste", "Mamie Jo ouvre le lien reçu par message."],
    ["Trouver une idée", "Budget, âge, envies… et Nono pour garder ses favoris."],
    ["Réserver", "On réserve d’abord, on achète ensuite."],
    ["Acheter et le dire", "Le lien de la boutique, puis « Marquer acheté »."],
    ["Laisser un petit mot", "Un mot écrit, vocal ou vidéo, pour plus tard."],
    ["Offrir à plusieurs", "Participer au montant de son choix."],
    ["Offrir un moment", "Une sortie, une activité, à partager."],
    ["Changer d’avis", "Annuler, en deux temps."],
    ["C’est tout !", "Le guide reste dans « Comment ça marche »."],
  ],
  async run(r, p, h) {
    const M = r.mob;
    const closeDlg = () => h.closeTop();

    // 1 — Découvrir
    await h.chapter(1);
    await r.caption("Bienvenue ! La liste s’ouvre directement, sans mot de passe à retenir.");
    await r.pause(1600);
    const wx = p.locator("[data-wx]").first();
    if (await wx.count()) { await r.caption("Le petit bandeau d’accueil se ferme d’un geste."); await r.tap(wx, { after: 500 }); }
    await r.caption("Faites défiler les idées.");
    await r.scrollBy(M ? 900 : 650, 2200); await r.pause(500);
    await r.scrollTo(p.locator("text=Bon à savoir").first(), 0.28);
    await r.caption("Dans « Bon à savoir » : sa taille du moment et ses couleurs préférées.");
    await r.pause(2400);

    // 2 — Trouver une idée
    await h.chapter(2, async () => { await p.evaluate(() => window.scrollTo(0, 0)); });
    await r.scrollTo(p.locator("button.main[data-fb], #budget").first(), 0.3);
    if (M) {
      await r.caption("Les filtres vous aident à choisir.");
      await r.tap("button.main[data-fb]", { after: 900 });
    } else await r.caption("Les filtres vous aident à choisir.");
    await r.caption("Un budget de 20 € au plus…");
    await r.type("#budget", "20");
    await r.caption("…un âge…");
    await r.select("#age", await p.locator("#age option").nth(1).textContent());
    await r.caption("…et ce qui lui ferait le plus plaisir.");
    await r.select("#priority", await p.locator("#priority option").nth(1).textContent());
    if (M) { await r.tap(".fsheet .fsgo", { after: 900 }); }
    await r.scrollTo(p.locator("#grid article.card").first(), 0.22);
    await r.caption("Touchez Nono, le petit lapin, pour garder une idée en favori.");
    await r.tap(p.locator("#grid article.card [data-fav]").first(), { after: 900 });
    const fav2 = p.locator("#grid article.card [data-fav]").nth(1);
    if (await fav2.count()) { await r.scrollTo(fav2, 0.3); await r.tap(fav2, { after: 900 }); }
    await r.caption("Vos favoris vous attendent en haut de l’écran.");
    await r.tap("#showFavs", { after: 1800 });
    await r.pause(1200);

    // 3 — Réserver
    await h.chapter(3, async () => {
      await p.evaluate(() => { const b = document.querySelector("#showFavs"); if (b && b.getAttribute("aria-pressed") === "true") b.click(); });
      await h.resetFilters();
    });
    const leo = card(p, "comptines de Léo");
    await r.scrollTo(leo, 0.2);
    await r.caption("« Voir » ouvre la fiche : le modèle exact, le prix, la boutique.");
    await r.tap(leo.locator("[data-open]").last(), { after: 1200 });
    await r.scrollTo(p.locator("#detail #reserveLive"), 0.55);
    await r.caption("On réserve toujours avant d’acheter.");
    await r.tap("#detail #reserveLive", { after: 800 });
    await r.caption("La confirmation arrive : on n’achète pas encore.");
    await p.locator("#detail").getByText(/Réservation confirmée|Réservé par vous/).first().waitFor({ timeout: 30000 });
    await r.caption("C’est confirmé : le cadeau est à vous, il n’est plus proposé aux autres.");
    await r.pause(2600);
    await closeDlg();

    // 4 — Acheter et le dire
    await h.chapter(4);
    await r.caption("Vos réservations sont rangées ici.");
    await h.openBookings();
    await r.pause(800);
    const shop = p.locator("#bookings a[href^='http']").first();
    if (await shop.count()) { const bx = await r.box(shop); await r.moveTo(bx.x, bx.y); await r.caption("Le lien de la boutique ouvre le site marchand."); await r.pause(2000); }
    await r.caption("Une fois le cadeau acheté, touchez « Marquer acheté ».");
    await r.tap("#bookings [data-bought]", { after: 1500 });
    await r.pause(1000);

    // 5 — Petit mot
    await h.chapter(5);
    await h.openBookings();
    await r.caption("Après la réservation, écrivez un petit mot pour Eléanore.");
    await r.tap(p.locator("#bookings [data-mot], #bookings [data-pmot]").first(), { after: 1000 });
    await r.type("#motText", "Pour toi ma puce, des comptines à chanter ensemble. Bisous, Mamie Jo", { delay: 38 });
    await r.caption("Vous pouvez aussi enregistrer votre voix, jusqu’à cinq minutes, ou une vidéo de trois minutes.");
    await r.tap("#motRec", { after: 3200 });
    await r.caption("Un appui pour arrêter, et vous pouvez réécouter.");
    await r.tap("#motRec", { after: 1500 });
    await r.caption("« Garder mon petit mot » : Eléanore le découvrira en grandissant.");
    await r.tap("#motSave", { after: 1800 });
    await r.pause(800);
    await closeDlg(); await closeDlg();

    // 6 — À plusieurs
    await h.chapter(6, async () => { await p.evaluate(() => document.querySelectorAll("dialog[open]").forEach((d) => d.close())); });
    const drai = card(p, "Draisienne");
    await r.scrollTo(drai, 0.2);
    await r.caption("Sur les cadeaux « à plusieurs », chacun donne ce qu’il veut.");
    await r.tap(drai.locator("[data-open]").last(), { after: 1200 });
    await r.scrollTo(p.locator('#detail [data-amt="20"]'), 0.5);
    await r.caption("Choisissez votre montant…");
    await r.tap('#detail [data-amt="20"]', { after: 500 });
    await r.caption("…puis « Je participe ».");
    await r.tap("#detail #potGo", { after: 1800 });
    await r.caption("Votre montant s’ajoute à la cagnotte, et vous pouvez le changer à tout moment.");
    await r.scrollTo(p.locator("#detail [data-potchange]"), 0.5);
    await r.pause(2200);
    await closeDlg();

    // 7 — Moment
    await h.chapter(7, async () => { await p.evaluate(() => window.scrollTo(0, 0)); });
    await r.scrollTo(p.locator('[data-category^="Moments"]').first(), 0.3);
    await r.caption("Les « Moments à partager » : une sortie, une activité…");
    await h.tapCategory("Moments");
    const ferme = card(p, "après-midi à la ferme");
    await r.scrollTo(ferme, 0.2);
    await r.tap(ferme.locator("[data-open]").last(), { after: 1200 });
    await r.scrollTo(p.locator("#detail #reserveLive"), 0.55);
    await r.caption("…qui se réservent comme un cadeau.");
    await r.tap("#detail #reserveLive", { after: 800 });
    await p.locator("#detail").getByText(/Réservation confirmée|Réservé par vous/).first().waitFor({ timeout: 30000 });
    await r.pause(1500);
    await closeDlg();

    // 8 — Changer d’avis
    await h.chapter(8);
    await r.caption("Changé d’avis ? Tout se fait dans vos réservations.");
    await h.openBookings();
    const cancel = p.locator("#bookings [data-cancel]").last();
    await r.scrollTo(cancel, 0.55);
    await r.tap(cancel, { after: 700 });
    await r.caption("Un second appui confirme : le cadeau redevient disponible pour les autres.");
    await r.tap(cancel, { after: 2000 });
    await r.caption("Et rien de tout ça n’est visible des parents avant le jour J.");
    await r.pause(2600);
    await closeDlg();

    // 9 — Fin
    await h.chapter(9);
    if (M) { await r.caption("Le guide reste toujours là, dans « Comment ça marche »."); await r.tap("#menuBtn", { after: 1600 }); }
    else { await r.caption("Le guide reste toujours là, dans « Comment ça marche »."); const g = p.locator("header :text('Comment ça marche'), .topnav :text('Comment ça marche')").first(); if (await g.count()) { const bx = await r.box(g); await r.moveTo(bx.x, bx.y); } }
    await r.pause(2600);
  },
};
