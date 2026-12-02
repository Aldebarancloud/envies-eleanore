/*
 * Recette automatisée (faux SharePoint, aucune écriture sur le vrai site).
 * Projets Playwright : « pc » (1440×900) et « mobile » (Pixel 7, émulation).
 *   npx playwright test            → tout
 *   npx playwright test -g réserv  → un sous-ensemble
 */
"use strict";
const { test, expect } = require("@playwright/test");
const mock = require("../harness/sp-mock.js");
const URL_ = mock.SITE + "/SitePages/Envies-Eleanore.aspx?env=WebView";
// Version réellement construite (écrite par build/build.js) : le test vérifie que la page exécute
// exactement ce build, sans numéro à modifier à la main à chaque version (arbitrage 1.26.0).
const BUILT = require(require("path").join(process.env.ELEANORE_DIST || require("path").join(__dirname, "../../dist"), "build-info.json"));

async function open(page, opts = {}) {
  if (!opts.firstVisit) await page.addInitScript(() => { try { localStorage.setItem("eleanore-welcome:p", "1"); localStorage.setItem("eleanore-welcome:a", "1"); localStorage.setItem("eleanore-favhint", "1"); } catch (e) {} });
  const state = await mock.install(page, Object.assign({ role: "proche", amb: "noel", flowDelay: 300 }, opts));
  const errors = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(URL_);
  await expect(page.locator("#grid article.card").first()).toBeVisible({ timeout: 15000 });
  await expect(page.locator(".bootscreen")).toHaveCount(0);
  return { state, errors };
}
const cardByTitle = (page, t) => page.locator("#grid article.card", { hasText: t });

test.describe("Chargement", () => {
  test("version, thème de la fiche, aucune erreur JS, aucun débordement", async ({ page }) => {
    const { errors } = await open(page, { amb: "noel" });
    expect(await page.evaluate(() => window.__eleanoreAppVersion)).toBe(BUILT.version);
    expect(await page.evaluate(() => window.__eleanoreAppFile)).toBe(BUILT.file);
    await expect(page.locator(".eleanore-app")).toHaveAttribute("data-amb", "noel");
    await expect(page.locator(".hero img").first()).toHaveAttribute("src", /banner-noel\.webp/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
    expect(await page.evaluate(() => window.__errors)).toEqual([]);
  });

  test("BUG-001 : l'ambiance est posée avant que les cartes ne soient visibles", async ({ page }) => {
    await page.addInitScript(() => {
      window.__ambAtFirstCard = null;
      new MutationObserver(() => { const g = document.querySelector("#grid article.card"); if (g && window.__ambAtFirstCard === null) window.__ambAtFirstCard = document.querySelector(".eleanore-app").dataset.amb || "(aucune)"; }).observe(document, { childList: true, subtree: true });
    });
    await open(page, { amb: "noel", ficheDelay: 600 });
    expect(await page.evaluate(() => window.__ambAtFirstCard)).toBe("noel");
  });

  test("ambiance mémorisée : second chargement directement dans le bon thème, sans attendre la fiche", async ({ page }) => {
    await open(page, { amb: "anniv" });
    await page.addInitScript(() => { window.__ambSeen = []; new MutationObserver(() => { const a = document.querySelector(".eleanore-app"); if (a && a.dataset.amb && window.__ambSeen[window.__ambSeen.length - 1] !== a.dataset.amb) window.__ambSeen.push(a.dataset.amb); }).observe(document, { attributes: true, subtree: true, childList: true }); });
    await page.reload();
    await expect(page.locator("#grid article.card").first()).toBeVisible();
    expect(await page.evaluate(() => window.__ambSeen)).toEqual(["anniv"]);
  });

  test("éléments techniques, brouillons, reçus et archivés jamais proposés", async ({ page }) => {
    await open(page);
    const titles = await page.locator("#grid article.card h3").allTextContents();
    for (const t of ["Contrôle technique", "À compléter", "Déjà reçue", "Archivée"]) expect(titles.join("|")).not.toContain(t);
  });

  test("le HTML des titres est échappé (pas d'injection)", async ({ page }) => {
    await open(page);
    await expect(cardByTitle(page, "Émojis")).toContainText("<b>pas de HTML</b>");
    expect(await page.locator("#grid article.card b").count()).toBe(0);
  });

  test("erreur SharePoint au chargement : message clair, pas d'écran bloqué", async ({ page }) => {
    await page.addInitScript(() => { try { localStorage.setItem("eleanore-welcome:p", "1"); } catch (e) {} });
    await mock.install(page, { role: "proche", fail: [[/7df5ab16.*items\?/, 500]] });
    await page.goto(URL_);
    await expect(page.locator(".eleanore-app")).toContainText(/n’a pas pu être chargé|Actualisez/, { timeout: 15000 });
  });
});

test.describe("Thèmes automatiques", () => {
  for (const [date, amb] of [["2026-12-10T10:00:00", "noel"], ["2027-06-25T10:00:00", "sainte"], ["2027-07-14T10:00:00", "anniv"], ["2027-03-01T10:00:00", "classique"]]) {
    test(`auto le ${date.slice(0, 10)} → ${amb}`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(date));
      await open(page, { amb: "auto" });
      await expect(page.locator(".eleanore-app")).toHaveAttribute("data-amb", amb);
    });
  }
});

test.describe("Favoris", () => {
  test("ajout, compteur, persistance, sans réservation involontaire", async ({ page }) => {
    const { state } = await open(page);
    await page.locator("#grid article.card [data-fav]").first().click();
    await expect(page.locator("#favCount")).toHaveText("1");
    await page.reload();
    await expect(page.locator("#favCount")).toHaveText("1");
    expect(state.writes.filter((w) => /09e4a003/.test(w.url))).toHaveLength(0);
  });
});

test.describe("Réservation", () => {
  test("depuis la carte : en cours puis confirmée, compteur à jour", async ({ page }) => {
    const { state } = await open(page, { flowDelay: 800 });
    const card = cardByTitle(page, "Mes petits rituels");
    await card.locator(".quickres").click();
    await expect(page.locator(".eleanore-app")).toContainText(/confirmation|Confirmation/);
    await expect(page.locator(".eleanore-app")).toContainText(/Réservé par vous|Réservation confirmée/, { timeout: 15000 });
    expect(state.lists.bookings.filter((b) => b.CadeauId === 4)).toHaveLength(1);
    await expect(page.locator("#bookingCount")).toHaveText("1");
  });

  test("double clic : une seule demande envoyée", async ({ page }) => {
    const { state } = await open(page);
    const btn = cardByTitle(page, "Les comptines").locator(".quickres");
    await btn.dblclick();
    await page.waitForTimeout(1500);
    expect(state.writes.filter((w) => w.method === "POST" && /09e4a003/.test(w.url))).toHaveLength(1);
  });

  test("cadeau pris entre-temps par un autre proche : refus, pas de « Réservé par vous »", async ({ page }) => {
    const { state } = await open(page);
    // un autre proche réserve le même cadeau juste avant
    state.lists.bookings.push({ Id: 900, CadeauId: 5, AuthorId: 77, EtatReservation: "Réservé" });
    await cardByTitle(page, "Les comptines").locator(".quickres").click();
    await expect(page.locator(".eleanore-app")).toContainText(/n’a pas été confirmée|autre proche|pas disponible|refus/i, { timeout: 15000 });
    await expect(page.locator(".eleanore-app")).not.toContainText("Réservé par vous");
  });

  test("annulation en deux temps depuis « Mes réservations »", async ({ page }) => {
    const { state } = await open(page, { bookings: [{ Id: 300, CadeauId: 20, AuthorId: 5, Title: "Test" }] });
    state.lists.requests.push({ Id: 301, CadeauId: 20, AuthorId: 5, Resultat: "OK", LienReservation: mock.SITE + "/Lists/Rservations/DispForm.aspx?ID=300", Created: new Date().toISOString() });
    await page.reload();
    await page.locator("#myBookings").click();
    const cancel = page.locator("#bookings [data-cancel]").first();
    await cancel.click();
    await expect(cancel).toHaveText(/Oui, annuler/);
    await cancel.click();
    await expect.poll(() => state.lists.bookings.length).toBe(0);
  });
});

test.describe("Participation", () => {
  test("montant invalide refusé, montant valide enregistré", async ({ page }) => {
    const { state } = await open(page);
    await cardByTitle(page, "Draisienne").locator("[data-open]").first().click();
    const dlg = page.locator("#detail");
    await expect(dlg).toBeVisible();
    const amt = dlg.locator("#potAmt");
    if (await amt.count()) {
      await amt.fill("-5");
      await dlg.locator("#potGo").click();
      await page.waitForTimeout(500);
      expect(state.writes.filter((w) => w.method === "POST" && /e0ac5c68/.test(w.url))).toHaveLength(0);
      await dlg.locator('[data-amt="20"]').click();
      await dlg.locator("#potGo").click();
      await expect.poll(() => state.lists.parts.length).toBe(1);
      expect(state.lists.parts[0].Montant).toBe(20);
    }
  });
});

test.describe("Navigation", () => {
  test("catégories : flèche suivante fonctionnelle quand elles débordent", async ({ page }) => {
    await open(page);
    const next = page.locator(".catnav.next");
    if (await next.isVisible()) {
      const before = await page.locator(".categories").evaluate((c) => c.scrollLeft);
      await next.click(); await page.waitForTimeout(600);
      expect(await page.locator(".categories").evaluate((c) => c.scrollLeft)).toBeGreaterThan(before);
      await expect(page.locator(".catnav.prev")).toBeVisible();
    }
    await page.locator('[data-category="Livres"]').click();
    await expect(page.locator("#grid article.card")).toHaveCount(1);
  });

  test("fiche cadeau : fermeture au clavier", async ({ page }) => {
    await open(page);
    await page.locator("#grid article.card .cardfooter [data-open]").first().click();
    await expect(page.locator("#detail")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#detail")).toBeHidden();
  });

  test("menu mobile (☰) : vrai menu, fermeture par Échap", async ({ page, isMobile }) => {
    test.skip(!isMobile, "téléphone uniquement");
    await open(page, { role: "admin" });
    await page.locator("#menuBtn").click();
    await expect(page.locator("#mmenu")).toBeVisible();
    await expect(page.locator("#mmenu")).toContainText("Espace parents");
    await page.keyboard.press("Escape");
    await expect(page.locator("#mmenu")).toBeHidden();
    await expect(page.locator("#parentToggle")).toBeHidden();
  });

  test("menu mobile (☰) au premier passage : au-dessus du bandeau, éléments touchables, se referme", async ({ page, isMobile }) => {
    test.skip(!isMobile, "téléphone uniquement");
    await open(page, { firstVisit: true });
    const btn = page.locator("#menuBtn"), menu = page.locator("#mmenu");
    await btn.tap(); await expect(menu).toBeVisible();
    // chaque élément visible doit être le premier élément sous le doigt (pas masqué par la page)
    const covered = await page.evaluate(() => [...document.querySelectorAll("#mmenu button:not([hidden])")].filter((b) => {
      const r = b.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return !(t && b.contains(t));
    }).map((b) => b.textContent.trim()));
    expect(covered).toEqual([]);
    await btn.tap(); await expect(menu).toBeHidden();
    await btn.tap(); await page.touchscreen.tap(200, 700); await expect(menu).toBeHidden();
    await btn.tap(); await menu.getByText("Mes favoris").tap(); await expect(menu).toBeHidden();
  });

  test("« Revenir en haut » a une icône visible", async ({ page }) => {
    await open(page);
    await page.mouse.wheel(0, 2500); await page.waitForTimeout(600);
    const t = page.locator(".totop");
    await expect(t).toBeVisible();
    expect(await t.locator("svg").count()).toBe(1);
    expect(await t.evaluate((e) => getComputedStyle(e).color)).not.toBe("rgba(0, 0, 0, 0)");
  });
});

test.describe("Espace parents", () => {
  test("surprise préservée avant le jour J, puis « Tout marquer comme reçu »", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-10T10:00:00"));
    const { state } = await open(page, { role: "admin", bookings: [{ Id: 310, CadeauId: 1, AuthorId: 9 }, { Id: 311, CadeauId: 20, AuthorId: 10 }] });
    await page.evaluate(() => document.querySelector("#pDash").click());
    await expect(page.locator("#dashBody")).not.toContainText("Test Proche 9");
    // « Voir quand même » (deux clics) puis clôture
    const peek = page.locator("[data-peek]");
    await peek.click(); await peek.click();
    await expect(page.locator("#dashBody")).toContainText("Test Proche 9");
    await page.locator("[data-closeopen]").click();
    await page.locator("[data-closego]").click();
    await expect.poll(() => state.lists.catalogue.filter((g) => g.EtatCadeau === "Déjà reçu" && [1, 20].includes(g.Id)).length).toBe(2);
  });

  test("S-102 : pas de « Réserver » sur les cartes ; dans la fiche, avertissement avant de savoir si c'est pris", async ({ page }) => {
    const { state } = await open(page, { role: "admin" });
    expect(await page.locator("#grid .quickres").count()).toBe(0);
    // cadeau déjà pris par un proche
    await cardByTitle(page, "Mystères").locator(".cardfooter [data-open]").first().click();
    const box = page.locator("#detail .reservationbox");
    await box.locator("#reserveFake").click();
    await expect(box.locator("#reservationResult")).toContainText("Continuer ?");
    await expect(box).not.toContainText("Déjà prévu par un proche");
    await box.locator("#reserveFake").click();
    await expect(box).toContainText("Déjà prévu par un proche");
    await page.keyboard.press("Escape");
    // cadeau libre : rien n'est envoyé au premier appui
    const before = state.writes.length;
    await cardByTitle(page, "Excalibur").locator(".cardfooter [data-open]").first().click();
    const free = page.locator("#detail .reservationbox #reserveLive");
    await free.click();
    await expect(page.locator("#detail #reservationResult")).toContainText("Continuer ?");
    expect(state.writes.length).toBe(before);
    await free.click();
    await expect.poll(() => state.writes.length).toBeGreaterThan(before);
  });
});

test.describe("Nouvelle version", () => {
  test("bandeau « Recharger » quand l'amorce pointe vers un autre fichier", async ({ page }) => {
    await open(page);
    await page.route(/Interface-cadeaux\/catalogue-app\.js/, (r) => r.fulfill({ status: 200, contentType: "application/javascript", body: 'var B = "x", F = "catalogue-app-autre.js";' }));
    await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
    await expect(page.locator(".newver")).toBeVisible();
  });
});

test.describe("Audit — cycle 2", () => {
  test("« Bon à savoir » visible avec la taille 18-24 mois (S-505)", async ({ page }) => {
    await open(page);
    const f = page.locator("#fiche");
    await expect(f).toBeVisible();
    await expect(f).toContainText("18-24 mois");
  });

  test("accessibilité : boutons de carte nommés, dialogues titrés, alt du héros selon l'ambiance (S-404/407/408)", async ({ page }) => {
    await open(page, { amb: "sainte" });
    const b = cardByTitle(page, "Imagier").locator(".cardfooter [data-open]").first();
    await expect(b).toHaveAttribute("aria-label", /Imagier des animaux/);
    const unnamed = await page.evaluate(() => [...document.querySelectorAll(".eleanore-app dialog")].filter((d) => !d.getAttribute("aria-labelledby") && !d.getAttribute("aria-label") && d.querySelector("h2,h3")).length);
    expect(unnamed).toBe(0);
    await expect(page.locator(".hero img").first()).toHaveAttribute("alt", /lavande/);
  });

  test("catégories qui débordent : la première reste visible (S-701)", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1000 });
    await open(page);
    const first = page.locator(".categories button").first();
    const box = await first.boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
  });
});

test.describe("1.26.0 — thème Sainte-Eléanore et revue", () => {
  test("Sainte : aucune image affichée ne provient d'un autre thème", async ({ page }) => {
    await page.setViewportSize({ width: 2560, height: 1200 });
    await open(page, { amb: "sainte" });
    const used = await page.evaluate(() => {
      const s = new Set();
      for (const el of document.querySelectorAll(".eleanore-app, .eleanore-app *")) for (const ps of [null, "::before", "::after"]) {
        const cs = getComputedStyle(el, ps);
        for (const v of [cs.backgroundImage, cs.borderImageSource]) (v.match(/Ambiances\/[^"?)]+/g) || []).forEach((x) => s.add(x.slice(10)));
      }
      document.querySelectorAll(".eleanore-app img, link[rel*=icon]").forEach((i) => { const m = (i.src || i.href || "").match(/Ambiances\/([^?]+)/); m && s.add(m[1]); });
      return [...s];
    });
    expect(used.length).toBeGreaterThan(15);
    expect(used.filter((x) => /-(classique|noel|anniv)[.-]/.test(x))).toEqual([]);
  });

  test("boutons d'action des fenêtres parents visibles (fond présent sous le texte blanc)", async ({ page }) => {
    for (const amb of ["classique", "sainte"]) {
      await open(page, { role: "admin", amb });
      for (const [opener, id] of [["#pInv", "invGo"], ["#pFiche", "ficheSave"], ["#pAmb", "ambSave"], ["#pMoment", "momSave"]]) {
        await page.evaluate((s) => document.querySelector(s).click(), opener);
        const bg = await page.locator("#" + id).evaluate((x) => { const s = getComputedStyle(x); return { img: s.backgroundImage, col: s.backgroundColor }; });
        expect(bg.img !== "none" || !/rgba\(0, 0, 0, 0\)/.test(bg.col), amb + " #" + id).toBe(true);
        await page.keyboard.press("Escape");
      }
    }
  });

  test("passage manuel entre les 4 ambiances puis retour en automatique (aperçu, mise en ligne, images du thème)", async ({ page }) => {
    const { state } = await open(page, { role: "admin", amb: "classique" });
    const root = page.locator(".eleanore-app");
    for (const k of ["noel", "anniv", "sainte", "classique", "auto"]) {
      await page.evaluate(() => document.querySelector("#pAmb").click());
      await page.locator('#ambList [data-amb="' + k + '"]').click();
      if (k !== "auto") await expect(root).toHaveAttribute("data-amb", k);         // aperçu immédiat
      await page.locator("#ambSave").click();
      await expect(page.locator("#ambDlg")).not.toHaveAttribute("open", "");
      await expect.poll(() => (state.lists.fiche.find((x) => x.Title === "Ambiance") || {}).Valeur).toBe(k);
      const amb = await root.getAttribute("data-amb");
      if (k !== "auto") {
        expect(amb).toBe(k);
        const rib = await page.locator('.categories button[data-category="Tous"]').evaluate((x) => getComputedStyle(x).backgroundImage);
        expect(rib).toContain("ribbon-" + k + "-");
      }
    }
  });

  test("ambiance par défaut : sans réglage dans la fiche, le calendrier décide (automatique)", async ({ page }) => {
    for (const [date, attendu] of [["2026-12-10T10:00:00", "noel"], ["2027-06-25T10:00:00", "sainte"], ["2027-03-01T10:00:00", "classique"]]) {
      await page.clock.setFixedTime(new Date(date));
      await open(page, { amb: "aucune" });
      await expect(page.locator(".eleanore-app")).toHaveAttribute("data-amb", attendu);
    }
  });

  test("carte merci : un cadeau de Noël reste « Noël » même en ambiance Sainte", async ({ page }) => {
    await open(page, { role: "admin", amb: "sainte", bookings: [{ Id: 501, CadeauId: 11, AuthorId: 9, Created: "2026-11-20T10:00:00Z" }] });
    await page.evaluate(() => document.querySelector("#pDash").click());
    // Attendre que la fenêtre soit dessinée avant de chercher le lien (sinon le test regardait trop tôt et abandonnait).
    const pret = page.locator(".mercibtn").or(page.locator("dialog[open]").getByText(/^(Voir quand même|Voir|Sûr \?.*Voir)$/)).first();
    await expect(pret).toBeVisible();
    for (let i = 0; i < 3 && !(await page.locator(".mercibtn").count()); i++) {
      const v = page.locator("dialog[open]").getByText(/^(Voir quand même|Voir|Sûr \?.*Voir)$/).last();
      if (await v.count()) { await v.click(); await expect(page.locator(".mercibtn").or(page.locator("dialog[open]").getByText(/^(Voir quand même|Voir|Sûr \?.*Voir)$/)).first()).toBeVisible(); } else break;
    }
    await page.locator(".mercibtn").first().click();
    await expect(page.locator('#carteDlg [data-occ="noel"]')).toHaveClass(/selected/);
  });
});

test.describe("1.26.2/1.26.3 — retours mobile", () => {
  test("accueil Sainte : scène royale (couronnes) entière", async ({ page, isMobile }) => {
    await open(page, { amb: "sainte" });
    const img = page.locator(".hero .heroart img");
    await expect(img).toHaveAttribute("src", /inv-sainte\.webp/);
    const r = await img.evaluate((i) => { const b = i.getBoundingClientRect(); return b.width / b.height; });
    if (!isMobile) expect(Math.abs(r - 1.6)).toBeLessThan(0.25); // PC : ni étirée ni rognée en bandeau (téléphone : l'image remplit le cadre)
  });

  test("boutons simples dans tous les thèmes (aucune aquarelle btn-*)", async ({ page }) => {
    for (const amb of ["classique", "noel", "anniv", "sainte"]) {
      await open(page, { role: "admin", amb });
      const st = (sel) => page.locator(sel).first().evaluate((e) => { const s = getComputedStyle(e); return { bg: s.backgroundImage, bc: s.backgroundColor, bd: s.borderTopColor, bi: s.borderImageSource }; });
      const aquarelles = await page.evaluate(() => [...document.querySelectorAll(".eleanore-app :is(button,a,summary,label)")].filter((e) => /btn-[a-z]+-\d/.test(getComputedStyle(e).backgroundImage + getComputedStyle(e).borderImageSource)).map((e) => e.id || e.textContent.trim().slice(0, 20)));
      expect(aquarelles, amb).toEqual([]);
      for (const sel of ["#askClaude", "#ficheSave", ".hero .primary"]) expect((await st(sel)).bg, amb + " " + sel).toContain("linear-gradient");
      const sec = await st("#pFiche"); expect(sec.bc, amb).toBe("rgb(255, 255, 255)"); expect(sec.bd, amb).toBe("rgb(176, 58, 98)");
    }
  });

  test("Espace parents : bouton × pour fermer, et fermeture après un choix (téléphone)", async ({ page, isMobile }) => {
    test.skip(!isMobile, "téléphone uniquement");
    await open(page, { role: "admin" });
    const root = page.locator(".eleanore-app");
    await page.locator("#menuBtn").tap(); await page.locator("#mmenu").getByText("Espace parents").tap();
    await expect(root).toHaveClass(/parentopen/);
    await page.locator("#parentbar .pbclose").tap();
    await expect(root).not.toHaveClass(/parentopen/);
    await page.locator("#menuBtn").tap(); await page.locator("#mmenu").getByText("Espace parents").tap();
    await page.locator("#pFiche").tap();
    await expect(root).not.toHaveClass(/parentopen/);
    await expect(page.locator("#ficheDlg, dialog[open]").first()).toBeVisible();
  });

  test("invitation Sainte : illustration dédiée (lettre), les autres thèmes gardent la leur", async ({ page }) => {
    for (const [amb, f] of [["sainte", /invit-sainte\.webp/], ["noel", /inv-noel\.webp/]]) {
      await open(page, { role: "admin", amb });
      await page.evaluate(() => document.querySelector("#pInv").click());
      await expect(page.locator("#invDlg .invban")).toHaveAttribute("src", f);
      await expect.poll(() => page.locator("#invDlg .invban").evaluate((i) => i.complete && i.naturalWidth)).toBeGreaterThan(0);
    }
    await expect(page.locator(".hero .heroart img")).not.toHaveAttribute("src", /invit-sainte/);
  });

  test("filtres : le champ « Autre montant » reste dans son cadre", async ({ page, isMobile }) => {
    test.skip(!isMobile, "téléphone uniquement");
    await open(page);
    await page.evaluate(() => { const x = [...document.querySelectorAll("button")].find((e) => /Votre budget/.test(e.textContent)); x && x.click(); });
    const g = await page.evaluate(() => { const s = document.querySelector(".custombudget>span").getBoundingClientRect(), i = document.querySelector("#budget").getBoundingClientRect(); return { s: [s.left, s.top, s.right, s.bottom], i: [i.left, i.top, i.right, i.bottom] }; });
    expect(g.i[0]).toBeGreaterThanOrEqual(g.s[0] - 0.5); expect(g.i[1]).toBeGreaterThanOrEqual(g.s[1] - 0.5);
    expect(g.i[2]).toBeLessThanOrEqual(g.s[2] + 0.5); expect(g.i[3]).toBeLessThanOrEqual(g.s[3] + 0.5);
  });
});

test.describe("1.27.0 — tutos en vraie navigation", () => {
  const DEMO = require("fs").readFileSync(require("path").join(__dirname, "../harness/media/tuto-demo.mp4"));
  // la vidéo est demandée dès le chargement : on recharge après avoir posé les fausses réponses du test
  const openHelp = async (page) => { await page.reload(); await expect(page.locator("#grid article.card").first()).toBeVisible({ timeout: 15000 });
    await page.evaluate(() => document.querySelector("#help").showModal()); await expect(page.locator("#help video.tutovid").first()).toBeAttached(); };

  test("la vidéo suit le thème et le format, avec ses pastilles d'étapes", async ({ page, isMobile }) => {
    const fmt = isMobile ? "mobile" : "pc";
    await open(page, { amb: "sainte" });
    await page.route("**/tuto-proches-sainte-*.mp4*", (r) => r.fulfill({ status: 200, contentType: "video/mp4", body: DEMO }));
    await openHelp(page);
    const v = page.locator("#help video.tutovid").first();
    await expect(v).toHaveAttribute("src", new RegExp("/Interface-cadeaux/tuto-proches-sainte-" + fmt + "\\.mp4\\?v=7"));
    const chips = page.locator("#help .tutochap [data-t]");
    expect(await chips.count()).toBeGreaterThanOrEqual(8);
    await chips.nth(2).click();
    await expect.poll(() => v.evaluate((x) => x.currentTime)).toBeGreaterThan(0);
  });

  test("vidéo du thème absente : repli sur l'ancienne vidéo du format, sans pastilles", async ({ page, isMobile }) => {
    const fmt = isMobile ? "mobile" : "pc";
    await open(page, { amb: "noel" });
    await page.route("**/tuto-proches-noel-*.mp4*", (r) => r.fulfill({ status: 404, body: "" }));
    await page.route("**/tuto-proches-" + fmt + ".mp4*", (r) => r.fulfill({ status: 200, contentType: "video/mp4", body: DEMO }));
    await openHelp(page);
    const v = page.locator("#help video.tutovid").first();
    await v.evaluate((x) => x.load());
    await expect(v).toHaveAttribute("src", new RegExp("tuto-proches-" + fmt + "\\.mp4\\?v=6"));
    await expect(page.locator("#help .tutochap")).toHaveCount(0);
  });

  test("parents : guide des parents avec sa vidéo, et celle des proches dans l'autre onglet", async ({ page }) => {
    await open(page, { role: "admin", amb: "anniv" });
    await page.route("**/tuto-*-anniv-*.mp4*", (r) => r.fulfill({ status: 200, contentType: "video/mp4", body: DEMO }));
    await openHelp(page);
    await expect(page.locator('#help [data-gpane="a"] video')).toHaveAttribute("src", /Export-parents\/tuto-parents-anniv-/);
    await expect(page.locator('#help [data-gpane="p"] video')).toHaveAttribute("src", /Interface-cadeaux\/tuto-proches-anniv-/);
    // 1.27.3 : la vidéo des parents a ses 8 pastilles d'étapes
    await expect(page.locator('#help [data-gpane="a"] .tutochap [data-t]')).toHaveCount(8);
  });
});

test.describe("1.27.1 — onglets de catégories sur PC", () => {
  test("aucun onglet ne déborde ni ne chevauche son voisin (catégories vides « À venir »), de 1181 à 1920 px", async ({ page, isMobile }) => {
    test.skip(isMobile, "PC seulement");
    const { catalogue } = require("../harness/fixtures.js");
    const only = catalogue().filter((x) => x.Categorie === "Tonie"); // comme en production : seules les Tonies sont remplies
    for (const [w, h] of [[1920, 1080], [1920, 1200], [1536, 864], [1440, 900], [1366, 768], [1181, 800]]) {
      await page.setViewportSize({ width: w, height: h });
      await open(page, { amb: "noel", catalogue: only });
      await expect(page.locator('.categories button[data-category="Moments à partager"] span')).toHaveText("À venir");
      const bad = await page.evaluate(() => {
        const bs = [...document.querySelectorAll(".categories button[data-category]")], rs = bs.map((b) => b.getBoundingClientRect()), out = [];
        bs.forEach((b, i) => {
          const s = b.querySelector("span"), right = s ? s.getBoundingClientRect().right : 0;
          if (b.scrollWidth > b.clientWidth + 1 || right > rs[i].right + 1) out.push(b.dataset.category + " déborde");
          if (i && rs[i - 1].right > rs[i].left + 1) out.push(bs[i - 1].dataset.category + " chevauche " + b.dataset.category);
        });
        return out;
      });
      expect(bad, w + "×" + h).toEqual([]);
    }
  });
});

test.describe("1.27.2 — Nono de « Mes favoris » sur PC", () => {
  test("Nono ne recouvre pas le texte « Mes favoris » (proche et parent, plusieurs largeurs)", async ({ page, isMobile }) => {
    test.skip(isMobile, "PC seulement (sur téléphone le bouton n'a pas de texte)");
    for (const role of ["proche", "admin"]) for (const [w, h] of [[1920, 1080], [1366, 768], [1024, 768]]) {
      await page.setViewportSize({ width: w, height: h });
      await open(page, { role, amb: "noel" });
      const m = await page.evaluate(() => {
        const sf = document.querySelector("#showFavs"), r = sf.getBoundingClientRect(), a = getComputedStyle(sf, "::after");
        const tw = document.createTreeWalker(sf, NodeFilter.SHOW_TEXT); let n, tl = null;
        while ((n = tw.nextNode())) if (n.textContent.trim()) { const rg = document.createRange(); rg.selectNodeContents(n); tl = rg.getBoundingClientRect().left; break; }
        return { favtop: sf.classList.contains("favtop"), nonoRight: r.left + parseFloat(a.left) + parseFloat(a.width), textLeft: tl };
      });
      expect(m.favtop, role + " " + w).toBe(true);
      expect(m.textLeft, role + " " + w).not.toBeNull();
      expect(m.nonoRight, role + " " + w + " : Nono déborde sur le texte").toBeLessThanOrEqual(m.textLeft);
    }
  });
});

test.describe("1.27.4 — lien court dans l'invitation", () => {
  test("le message d'invitation donne le lien court (plus le long lien SharePoint)", async ({ page }) => {
    await open(page, { role: "admin", amb: "noel" });
    await page.evaluate(() => document.querySelector("#pInv").click());
    await expect(page.locator("#invMsg")).toHaveValue(new RegExp(require("../../build/config.js")().valeurs.LIEN_COURT.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&")));
    await expect(page.locator("#invMsg")).not.toHaveValue(/Envies-Eleanore\.aspx/);
  });
});
