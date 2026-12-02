/* Rend les bandeaux de légende (PNG) d'un enregistrement, dans la DA du thème : bands/NNN.png + bands.json. */
"use strict";
const fs = require("fs"), path = require("path");
const { FMT, INK } = require("./rec.js");
const PAPER = { classique: "#fbf3ec", noel: "#fcf1e8", anniv: "#fcf3ea", sainte: "#f8f0f8" };
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

async function renderBands(browser, dir) {
  const J = JSON.parse(fs.readFileSync(path.join(dir, "frames.json"), "utf8"));
  const F = FMT[J.fmt], W = F.out[0], H = F.band.h, mob = J.fmt === "mobile", ink = INK[J.amb] || INK.classique, paper = PAPER[J.amb] || PAPER.classique;
  const states = [{ text: "", eyebrow: "" }]; const key = (c) => c.eyebrow + "|" + c.text;
  const seen = new Map([[key(states[0]), 0]]);
  const timeline = (J.captions || []).map((c) => { const k = key(c); if (!seen.has(k)) { seen.set(k, states.length); states.push({ text: c.text, eyebrow: c.eyebrow }); } return { t: c.t, i: seen.get(k) }; });
  const out = path.join(dir, "bands"); fs.mkdirSync(out, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }); const p = await ctx.newPage();
  const edge = F.band.at === "top" ? "border-bottom" : "border-top";
  for (let i = 0; i < states.length; i++) {
    const s = states[i];
    const body = s.text
      ? `<div class="eb">${esc(s.eyebrow)}</div><div class="tx">${esc(s.text)}</div>`
      : `<div class="brand">Les envies d’Eléanore · <i>le guide</i></div>`;
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
      html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden}
      body{background:${paper};${edge}:${mob ? 5 : 4}px solid ${ink}33;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 ${mob ? 64 : 120}px;text-align:center;
        background-image:radial-gradient(circle at 8% 30%,${ink}12 0 ${mob ? 90 : 70}px,transparent ${mob ? 92 : 72}px),radial-gradient(circle at 94% 80%,${ink}0f 0 ${mob ? 110 : 80}px,transparent ${mob ? 112 : 82}px)}
      .eb{font:700 ${mob ? 27 : 21}px/1.2 system-ui,'Segoe UI',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:${ink};margin-bottom:${mob ? 12 : 6}px}
      .tx{font:500 ${mob ? 44 : 38}px/1.25 Georgia,'Times New Roman',serif;color:#3d2b33}
      .brand{font:400 ${mob ? 34 : 28}px/1 Georgia,serif;color:${ink}99}
      </style></head><body>${body}</body></html>`);
    await p.screenshot({ path: path.join(out, String(i).padStart(3, "0") + ".png") });
  }
  await ctx.close();
  fs.writeFileSync(path.join(dir, "bands.json"), JSON.stringify({ states: states.length, timeline }));
}
module.exports = { renderBands };
