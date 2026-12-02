/*
 * Audit responsive automatique (faux SharePoint) : pour chaque thème × largeur,
 * capture la page et mesure les défauts objectivables :
 *  - débordement horizontal de la page ;
 *  - éléments visibles qui sortent de l'écran ;
 *  - textes visibles de moins de 12 px (et < 10 px) ;
 *  - zones tactiles visibles < 44×44 px (largeurs ≤ 768 px) ;
 *  - textes tronqués (contenu plus large que la boîte, overflow masqué) ;
 *  - éléments interactifs qui se chevauchent (boutons flottants…).
 *
 *   node tools/audit-layout.js <dossier> [role] [themes séparés par des virgules] [largeurs]
 */
"use strict";
const { chromium } = require("@playwright/test");
const fs = require("fs"), path = require("path");
const mock = require("../test/harness/sp-mock.js");

const WIDTHS = [320, 360, 390, 430, 768, 1024, 1366, 1920, 2560];
const HEIGHT = (w) => (w <= 430 ? 844 : w <= 1024 ? 1024 : w <= 1366 ? 768 : w <= 1920 ? 1080 : 1440);

const PROBE = () => {
  const vw = document.documentElement.clientWidth, out = { overflowX: document.documentElement.scrollWidth - vw, offscreen: [], small: {}, tiny: [], taps: [], clipped: [], overlaps: [] };
  const app = document.querySelector(".eleanore-app"); if (!app) return out;
  const visible = (e) => { const s = getComputedStyle(e); if (s.display === "none" || s.visibility === "hidden" || Number(s.opacity) === 0) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const label = (e) => (e.id ? "#" + e.id : e.tagName.toLowerCase()) + (e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/).slice(0, 2).join(".") : "") + " « " + (e.innerText || e.getAttribute("aria-label") || e.alt || "").trim().replace(/\s+/g, " ").slice(0, 40) + " »";
  for (const e of app.querySelectorAll("*")) {
    if (!visible(e) || e.closest("dialog:not([open])")) continue;
    const r = e.getBoundingClientRect(), s = getComputedStyle(e);
    if (r.right > vw + 1 && s.position !== "fixed" && !e.closest(".categories,.catrow,[data-scroll]")) out.offscreen.push(label(e) + ` (droite ${Math.round(r.right)} > ${vw})`);
    const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (own) {
      const fz = parseFloat(s.fontSize);
      if (fz < 12) { out.small[Math.round(fz * 10) / 10] = (out.small[Math.round(fz * 10) / 10] || 0) + 1; if (fz < 10) out.tiny.push(label(e) + " " + fz + "px"); }
      if ((s.overflow === "hidden" || s.textOverflow === "ellipsis") && e.scrollWidth > e.clientWidth + 2) out.clipped.push(label(e));
    }
    if (vw <= 768 && e.matches("button,a[href],select,input:not([type=hidden]),[role=button]") && (r.width < 44 || r.height < 44)) out.taps.push(label(e) + ` ${Math.round(r.width)}×${Math.round(r.height)}`);
  }
  const fixed = [...app.querySelectorAll("*")].filter((e) => visible(e) && getComputedStyle(e).position === "fixed" && e.matches("button,a,div"));
  const inter = [...app.querySelectorAll("button,a[href],input,select")].filter(visible);
  for (const f of fixed) { const a = f.getBoundingClientRect(); for (const i of inter) { if (f.contains(i) || i.contains(f)) continue; const b = i.getBoundingClientRect(); if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) { out.overlaps.push(label(f) + " couvre " + label(i)); break; } } }
  return out;
};

(async () => {
  const outDir = process.argv[2] || "recette/preuves/audit", role = process.argv[3] || "proche";
  const themes = (process.argv[4] || "classique,noel,anniv,sainte").split(","), widths = process.argv[5] ? process.argv[5].split(",").map(Number) : WIDTHS;
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch(), report = [];
  for (const amb of themes) for (const w of widths) {
    const mob = w <= 430;
    const ctx = await b.newContext({ viewport: { width: w, height: HEIGHT(w) }, isMobile: mob, hasTouch: w <= 1024, deviceScaleFactor: 1, locale: "fr-FR" });
    await ctx.addInitScript(() => { try { localStorage.setItem("eleanore-welcome:p", "1"); localStorage.setItem("eleanore-welcome:a", "1"); } catch (e) {} });
    const pg = await ctx.newPage();
    await mock.install(pg, { role, amb });
    const errs = []; pg.on("pageerror", (e) => errs.push(e.message));
    await pg.goto(mock.SITE + "/SitePages/Envies-Eleanore.aspx");
    await pg.waitForFunction(() => document.querySelectorAll("article.card").length > 0 && document.querySelector(".eleanore-app").dataset.amb, null, { timeout: 15000 }).catch(() => {});
    await pg.waitForTimeout(800);
    const m = await pg.evaluate(PROBE);
    const jsErr = await pg.evaluate(() => window.__errors || []);
    const name = `${amb}-${w}`;
    await pg.screenshot({ path: path.join(outDir, name + ".png"), fullPage: true });
    report.push({ theme: amb, width: w, role, errors: errs.concat(jsErr), ...m });
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(path.join(outDir, "mesures.json"), JSON.stringify(report, null, 1));
  for (const r of report) console.log(`${r.theme.padEnd(9)} ${String(r.width).padStart(4)}  débord=${r.overflowX}  horsÉcran=${r.offscreen.length}  <12px=${JSON.stringify(r.small)}  <10px=${r.tiny.length}  cibles<44=${r.taps.length}  tronqués=${r.clipped.length}  chevauch=${r.overlaps.length}  erreursJS=${r.errors.length}`);
})();
