/*
 * Tourne un tuto : node tools/tutos/run.js <proches|parents> <mobile|pc> <classique|noel|anniv|sainte> <dossier>
 * Le banc simulé (test/harness/sp-mock.js) sert le build de dist/ ; rien n'est écrit sur le vrai site.
 */
"use strict";
const path = require("path"), fs = require("fs");
const { chromium } = require("playwright");
const mock = require("../../test/harness/sp-mock.js");
const { Rec, FMT } = require("./rec.js");
const demo = require("./demo-data.js");

async function shoot(kind, fmt, amb, dir, extra = {}) {
  const S = require("./" + kind + ".js"), F = FMT[fmt];
  const b = await chromium.launch({ args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream", "--autoplay-policy=no-user-gesture-required"] });
  const c = await b.newContext({ viewport: F.viewport, deviceScaleFactor: F.deviceScaleFactor, isMobile: F.isMobile, hasTouch: F.hasTouch, locale: "fr-FR", timezoneId: "Europe/Paris", permissions: ["microphone", "camera", "clipboard-read", "clipboard-write"], acceptDownloads: true });
  const p = await c.newPage();
  if (S.clock) await p.clock.setFixedTime(new Date(typeof S.clock === "function" ? S.clock(amb) : S.clock));
  await p.addInitScript((first) => { try { window.open = function () { return null; }; localStorage.setItem("eleanore-favhint", "1"); if (!first) { localStorage.setItem("eleanore-welcome:p", "1"); localStorage.setItem("eleanore-welcome:a", "1"); } } catch (e) {} }, !!S.firstVisit);
  const state = await mock.install(p, Object.assign({ role: S.role, amb, user: S.user, flowDelay: 1200, catalogue: demo.catalogue() }, S.mock ? S.mock(demo, amb) : {}, extra));
  const errors = []; p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(mock.SITE + "/SitePages/Envies-Eleanore.aspx?env=WebView");
  await p.waitForSelector("#grid article.card", { timeout: 20000 });
  await p.waitForSelector(".bootscreen", { state: "detached" }).catch(() => {});
  await p.waitForTimeout(1200);
  // voix off facultative : dossier produit par voix.py (index.json + morceaux), passé par TUTO_VOIX_<PARCOURS>
  const vdir = process.env["TUTO_VOIX_" + kind.toUpperCase()];
  const voice = vdir ? { dir: vdir, index: JSON.parse(fs.readFileSync(path.join(vdir, "index.json"), "utf8")) } : null;
  const r = new Rec(p, { fmt, amb, dir, voice });
  const heroImg = await p.locator(".hero .heroart img").first().getAttribute("src").catch(() => null);
  const h = {
    state, mock, amb,
    chapter: (n, during) => { const [t, s] = S.chapters[n - 1]; return r.chapter(n === S.chapters.length ? 0 : n, t, s, heroImg, async () => {
      await p.evaluate(() => { document.querySelectorAll("dialog[open]").forEach((d) => d.close()); const a = document.querySelector(".eleanore-app"); a && a.classList.remove("parentopen", "menuopen"); });
      if (during) await during();
    }, "ch" + n); },
    resetFilters: () => p.evaluate(() => {
      const fire = (e, t) => e && e.dispatchEvent(new Event(t, { bubbles: true }));
      const bud = document.querySelector("#budget"); if (bud) { bud.value = ""; fire(bud, "input"); fire(bud, "change"); }
      ["#age", "#priority"].forEach((s) => { const e = document.querySelector(s); if (e) { e.selectedIndex = 0; fire(e, "change"); } });
      const all = document.querySelector('[data-budget=""]'); all && all.click();
      const tous = document.querySelector('[data-category="Tous"]'); tous && tous.click();
      document.querySelectorAll("dialog[open]").forEach((d) => d.close());
      window.scrollTo(0, 0);
    }),
    /* Ferme la fenêtre au premier plan avec sa croix (celle que le test de point désigne, pas une fenêtre du dessous). */
    closeTop: async () => {
      const id = await p.evaluate(() => {
        const ds = [...document.querySelectorAll("dialog[open]")];
        for (const d of ds) { const x = d.querySelector("[data-close]"); if (!x) continue; x.scrollIntoView({ block: "nearest" }); const r = x.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (e && (e === x || x.contains(e))) { x.setAttribute("data-tuto-x", "1"); return true; } }
        return false;
      });
      if (id) { await r.tap(p.locator("[data-tuto-x]"), { after: 600 }); await p.evaluate(() => document.querySelectorAll("[data-tuto-x]").forEach((e) => e.removeAttribute("data-tuto-x"))); }
    },
    openBookings: async () => { await r.tap("#myBookings", { after: 1100 }); },
    tapCategory: async (name) => { await r.tap(p.locator('[data-category^="' + name + '"]').first(), { after: 1000 }); },
    errors,
  };
  await r.start();
  let fail = null;
  try { await S.run(r, p, h); } catch (e) { fail = e; await p.screenshot({ path: path.join(dir, "ECHEC.png") }).catch(() => {}); }
  const n = await r.stop();
  await c.close();
  await require("./bands.js").renderBands(b, dir);
  await b.close();
  if (fail) throw fail;
  const missing = voice ? Object.keys(voice.index).filter((k) => !r.vused.has(k)) : [];
  return { frames: n, errors, voixNonUtilisee: missing };
}
module.exports = { shoot };
if (require.main === module) {
  const [kind, fmt, amb, dir] = process.argv.slice(2);
  fs.rmSync(dir, { recursive: true, force: true });
  shoot(kind, fmt, amb, path.resolve(dir)).then((o) => console.log(JSON.stringify(o)), (e) => { console.error("ÉCHEC :", e.message.split("\n")[0]); process.exit(1); });
}
