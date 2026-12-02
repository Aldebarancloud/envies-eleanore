/*
 * Enregistreur de tutos « vraie navigation » (banc simulé, données fictives).
 *
 * - Capture : screencast Chrome DevTools (JPEG), horodaté ; l'encodage à cadence fixe se fait ensuite (encode.js).
 * - Doigt (téléphone) ou pointeur (ordinateur), légendes et cartes de chapitre sont dessinés DANS la page,
 *   dans un « popover » (couche supérieure) qu'on ramène au premier plan après chaque ouverture de fenêtre.
 * - Les couleurs et polices suivent le thème affiché (classique, noel, anniv, sainte).
 */
"use strict";
const fs = require("fs"), path = require("path");

const FMT = {
  // Vidéo = écran du site + bandeau de légende (en haut sur téléphone, en bas sur ordinateur) : la légende ne cache jamais l'interface.
  mobile: { viewport: { width: 432, height: 680 }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true, out: [1080, 1920], shot: [1080, 1700], band: { h: 220, at: "top" } },
  pc: { viewport: { width: 1440, height: 720 }, deviceScaleFactor: 4 / 3, isMobile: false, hasTouch: false, out: [1920, 1080], shot: [1920, 960], band: { h: 120, at: "bottom" } },
};
const INK = { classique: "#b2486d", noel: "#a8434c", anniv: "#7a5bb0", sainte: "#6f4c88" };
const PAPER = { classique: "#fffaf4", noel: "#fff8f0", anniv: "#fffaf3", sainte: "#fdf8fc" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* Clé d'une phrase : même normalisation que voix.py (accents, ponctuation, « 20 € » → « vingt euros »). */
function vkey(t) {
  t = t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/’/g, "'").replace(/€/g, " euros ");
  t = t.replace(/\b20\b/g, "vingt").replace(/[^a-z0-9' ]+/g, " ").replace(/'/g, " ");
  return t.split(/\s+/).filter(Boolean).join(" ");
}

class Rec {
  constructor(page, { fmt, amb, dir, voice }) { this.page = page; this.fmt = fmt; this.amb = amb; this.dir = dir; this.frames = []; this.marks = []; this.mob = fmt === "mobile"; this.voice = voice || null; this.voiceUntil = 0; this.vused = new Set(); }

  /* Voix off : attend la fin de la phrase précédente, puis renvoie la phrase (fichier, durée) ou null. */
  async say(key) {
    if (!this.voice) return null;
    const v = this.voice.index[key];
    if (!v) { console.warn("voix manquante :", key); return null; }
    const wait = this.voiceUntil + 0.3 - Date.now() / 1000;
    if (wait > 0) await this.pause(wait * 1000);
    this.voiceUntil = Date.now() / 1000 + v.d; this.vused.add(key);
    return path.join(this.voice.dir, v.f);
  }

  async start() {
    fs.mkdirSync(this.dir, { recursive: true });
    await this.overlay();
    this.cdp = await this.page.context().newCDPSession(this.page);
    let n = 0;
    this.cdp.on("Page.screencastFrame", async (f) => {
      const file = path.join(this.dir, String(n++).padStart(6, "0") + ".jpg");
      fs.writeFileSync(file, Buffer.from(f.data, "base64"));
      this.frames.push({ file, t: f.metadata.timestamp });
      try { await this.cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch (e) {}
    });
    const [w, h] = FMT[this.fmt].shot;
    await this.cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: w, maxHeight: h, everyNthFrame: 1 });
    this.t0 = Date.now() / 1000;
    await this.nudge();
  }

  async stop() {
    const w = this.voiceUntil + 0.8 - Date.now() / 1000; if (w > 0) await this.pause(w * 1000);
    await this.nudge(); await sleep(400);
    this.t1 = Date.now() / 1000;
    await this.cdp.send("Page.stopScreencast");
    fs.writeFileSync(path.join(this.dir, "frames.json"), JSON.stringify({ t0: this.t0, t1: this.t1, frames: this.frames.map((f) => ({ f: path.basename(f.file), t: f.t })), marks: this.marks, captions: this.caps || [], fmt: this.fmt, amb: this.amb }));
    return this.frames.length;
  }

  mark(name) { this.marks.push({ name, t: Date.now() / 1000 }); }

  /* Le screencast n'envoie une image que si l'écran change : un pixel qui bascule garde le flux vivant. */
  async nudge() { await this.page.evaluate(() => { const k = document.getElementById("tutoKeep"); if (k) k.style.opacity = k.style.opacity === "0.02" ? "0.03" : "0.02"; }); }

  async overlay() {
    const ink = INK[this.amb] || INK.classique, paper = PAPER[this.amb] || PAPER.classique, mob = this.mob;
    await this.page.evaluate(({ ink, paper, mob }) => {
      if (document.getElementById("tutoLayer")) return;
      const L = document.createElement("div"); L.id = "tutoLayer"; L.setAttribute("popover", "manual");
      L.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;pointer-events:none;overflow:visible;z-index:2147483647";
      L.innerHTML = `
<style>
#tutoLayer *{box-sizing:border-box}
#tutoCap{position:fixed;left:50%;${mob ? "top:64px" : "bottom:26px"};transform:translate(-50%,${mob ? "-12px" : "12px"});opacity:0;transition:opacity .35s,transform .35s;
  max-width:${mob ? "92vw" : "62vw"};padding:${mob ? "10px 16px" : "14px 26px"};border-radius:18px;background:${paper}f2;color:#3d2b33;border:1.5px solid ${ink}55;
  box-shadow:0 10px 28px rgba(70,30,45,.22);font:500 ${mob ? "16px/1.3" : "22px/1.3"} Georgia,'Times New Roman',serif;text-align:center}
#tutoCap.on{opacity:1;transform:translate(-50%,0)}
#tutoCap b{display:block;font:700 ${mob ? "10.5px" : "13px"}/1.2 system-ui,sans-serif;letter-spacing:.14em;color:${ink};text-transform:uppercase;margin-bottom:4px}
#tutoFinger{position:fixed;left:0;top:0;width:${mob ? 46 : 0}px;height:${mob ? 46 : 0}px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.55);border:2.5px solid ${ink}cc;
  box-shadow:0 4px 14px rgba(60,20,40,.28);opacity:0;transition:transform .55s cubic-bezier(.45,.05,.3,1),opacity .25s,width .12s,height .12s,margin .12s}
#tutoFinger.press{width:36px;height:36px;margin:-18px 0 0 -18px;background:${ink}66}
#tutoPtr{position:fixed;left:0;top:0;width:${mob ? 0 : 30}px;height:${mob ? 0 : 30}px;opacity:0;transition:transform .7s cubic-bezier(.45,.05,.3,1),opacity .25s;filter:drop-shadow(0 3px 4px rgba(0,0,0,.3))}
#tutoRip{position:fixed;left:0;top:0;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;border:3px solid ${ink};opacity:0;transform:scale(.3)}
#tutoRip.go{animation:tutoRip .55s ease-out}
@keyframes tutoRip{0%{opacity:.8;transform:scale(.3)}100%{opacity:0;transform:scale(1.25)}}
#tutoCard{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${mob ? 18 : 22}px;background:${paper};opacity:0;transition:opacity .45s;padding:0 8vw;text-align:center}
#tutoCard.on{opacity:1}
#tutoCard img{width:${mob ? "88vw" : "44vw"};aspect-ratio:16/10;object-fit:cover;border-radius:22px 18px 26px 20px;box-shadow:0 12px 30px rgba(80,40,50,.18)}
#tutoCard small{font:700 ${mob ? "12px" : "15px"}/1 system-ui,sans-serif;letter-spacing:.2em;color:${ink};text-transform:uppercase}
#tutoCard h2{margin:0;font:italic 600 ${mob ? "34px" : "50px"}/1.12 Georgia,serif;color:#3d2b33}
#tutoCard p{margin:0;font:400 ${mob ? "16px" : "21px"}/1.4 system-ui,sans-serif;color:#6d5862;max-width:${mob ? "84vw" : "40vw"}}
</style>
<div id="tutoCard"><img alt=""><small></small><h2></h2><p></p></div>
<div id="tutoCap"></div><div id="tutoRip"></div><div id="tutoFinger"></div>
<svg id="tutoPtr" viewBox="0 0 24 24"><path d="M3 2l15 11.5-6.6.9 3.9 7.4-2.9 1.4-3.8-7.5L3 20.5z" fill="#fff" stroke="#2b2026" stroke-width="1.6" stroke-linejoin="round"/></svg>
<div id="tutoKeep" style="position:fixed;right:0;bottom:0;width:2px;height:2px;background:#000;opacity:.02"></div>`;
      document.documentElement.appendChild(L);
      L.showPopover();
      window.__tutoFront = () => { try { L.hidePopover(); L.showPopover(); } catch (e) {} };
      new MutationObserver(() => window.__tutoFront()).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["open"] });
    }, { ink, paper, mob });
  }

  async front() { await this.page.evaluate(() => window.__tutoFront && window.__tutoFront()); }

  async caption(text, eyebrow) {
    const voice = await this.say(vkey(text));
    (this.caps = this.caps || []).push({ t: Date.now() / 1000, text, eyebrow: eyebrow || this.eyebrow || "", voice });
    await sleep(450);
  }
  async hideCaption() { (this.caps = this.caps || []).push({ t: Date.now() / 1000, text: "", eyebrow: "" }); await sleep(150); }

  async chapter(n, title, sub, img, during, vk) {
    const voice = await this.say(vk || "ch" + n);
    this.mark("ch" + n);
    if (voice) this.marks[this.marks.length - 1].voice = voice;
    const vdur = voice ? this.voiceUntil - Date.now() / 1000 : 0;
    this.eyebrow = (n ? "Étape " + n : "Le guide") + " · " + title;
    await this.hideCaption();
    await this.front();
    await this.page.evaluate(({ n, title, sub, img }) => {
      const c = document.getElementById("tutoCard");
      c.querySelector("img").src = img; c.querySelector("small").textContent = n ? "Étape " + n : "Guide";
      c.querySelector("h2").textContent = title; c.querySelector("p").textContent = sub || "";
      c.classList.add("on");
    }, { n, title, sub, img });
    await this.page.waitForFunction(() => { const i = document.querySelector("#tutoCard img"); return i.complete; }, null, { timeout: 5000 }).catch(() => {});
    const t = Date.now();
    if (during) await during();               // remise en état hors champ, pendant que la carte couvre l'écran
    await sleep(Math.max(600, Math.max(2600, vdur * 1000 + 700) - (Date.now() - t)));
    await this.front();
    await this.page.evaluate(() => document.getElementById("tutoCard").classList.remove("on"));
    await sleep(500);
  }

  async box(target) {
    const loc = typeof target === "string" ? this.page.locator(target).first() : target;
    await loc.waitFor({ state: "visible", timeout: 15000 });
    await loc.scrollIntoViewIfNeeded().catch(() => {});
    const b = await loc.boundingBox();
    return { loc, x: b.x + b.width / 2, y: b.y + b.height / 2 };
  }

  async moveTo(x, y) {
    await this.front();
    await this.page.evaluate(({ x, y, mob }) => {
      const el = document.getElementById(mob ? "tutoFinger" : "tutoPtr");
      el.style.opacity = "1"; el.style.transform = `translate(${x}px,${y}px)`;
    }, { x, y, mob: this.mob });
    await sleep(this.mob ? 650 : 780);
  }

  /* Toucher / cliquer : on amène le doigt ou le pointeur, on marque l'appui, puis vraie action Playwright. */
  async tap(target, { after = 700 } = {}) {
    const { loc, x, y } = await this.box(target);
    await this.moveTo(x, y);
    await this.page.evaluate(({ x, y, mob }) => {
      const r = document.getElementById("tutoRip"); r.style.left = x + "px"; r.style.top = y + "px"; r.classList.remove("go"); void r.offsetWidth; r.classList.add("go");
      if (mob) { const f = document.getElementById("tutoFinger"); f.classList.add("press"); setTimeout(() => f.classList.remove("press"), 220); }
    }, { x, y, mob: this.mob });
    await sleep(160);
    if (this.mob) await loc.tap(); else await loc.click();
    await sleep(after);
    if (this.mob) await this.page.evaluate(() => { document.getElementById("tutoFinger").style.opacity = "0"; });
  }

  async type(target, text, { delay = 55 } = {}) {
    await this.tap(target, { after: 250 });
    const loc = typeof target === "string" ? this.page.locator(target).first() : target;
    await loc.pressSequentially(text, { delay });
    await sleep(400);
  }

  async select(target, label) {
    await this.tap(target, { after: 200 });
    const loc = typeof target === "string" ? this.page.locator(target).first() : target;
    await loc.selectOption({ label }).catch(async () => loc.selectOption(label));
    await sleep(600);
  }

  /* Défilement doux (avec un geste de doigt sur téléphone). */
  async scrollBy(dy, ms = 1400) {
    const vp = FMT[this.fmt].viewport;
    if (this.mob) await this.page.evaluate(({ x, y }) => { const f = document.getElementById("tutoFinger"); f.style.transition = "none"; f.style.transform = `translate(${x}px,${y}px)`; f.style.opacity = "1"; void f.offsetWidth; f.style.transition = ""; }, { x: vp.width * 0.72, y: vp.height * 0.72 });
    await this.page.evaluate(({ dy, ms, mob, x, y }) => new Promise((res) => {
      const sc = document.scrollingElement, a = sc.scrollTop, t0 = performance.now(), f = document.getElementById("tutoFinger");
      const ease = (t) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      (function step(now) { const t = Math.min(1, (now - t0) / ms), e = ease(t); sc.scrollTop = a + dy * e;
        if (mob) { f.style.transition = "none"; f.style.transform = `translate(${x}px,${y - Math.sign(dy) * Math.min(260, Math.abs(dy) * .5) * e}px)`; }
        if (t < 1) requestAnimationFrame(step); else { if (mob) { f.style.transition = ""; f.style.opacity = "0"; } res(); } })(t0);
    }), { dy, ms, mob: this.mob, x: vp.width * 0.72, y: vp.height * 0.72 });
    await sleep(350);
  }

  async scrollTo(target, offset = 0.3) {
    const loc = typeof target === "string" ? this.page.locator(target).first() : target;
    await loc.waitFor({ state: "attached", timeout: 15000 });
    const dy = await loc.evaluate((e, off) => e.getBoundingClientRect().top - innerHeight * off, offset);
    if (Math.abs(dy) > 8) await this.scrollBy(dy, Math.min(2200, 700 + Math.abs(dy) * 0.9));
  }

  async pause(ms) { const end = Date.now() + ms; while (Date.now() < end) { await this.nudge(); await sleep(Math.min(500, end - Date.now())); } }
}

module.exports = { Rec, FMT, INK, sleep, vkey };
