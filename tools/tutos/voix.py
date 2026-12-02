#!/usr/bin/env python3
"""Découpe une voix off en phrases calées sur les légendes d'un parcours.
Usage : voix.py <audio> <parcours.js> <dossier-sortie>
Lit les légendes (r.caption("…")) et les titres de chapitres du parcours, retrouve chaque phrase dans la
transcription horodatée (<audio>.mots.json, transcrire.py), garde la DERNIÈRE prise d'une phrase redite,
et écrit <sortie>/NN.wav + index.json { clé normalisée : { fichier, durée } }."""
import json, os, re, subprocess, sys, difflib, unicodedata
audio, scen, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
def norm(t):
    t = unicodedata.normalize("NFD", t.lower()); t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    t = t.replace("’", "'").replace("€", " euros ")
    t = re.sub(r"\b20\b", "vingt", t); t = re.sub(r"[^a-z0-9' ]+", " ", t); t = t.replace("'", " ")
    return " ".join(t.split())
src = open(scen, encoding="utf-8").read()
titles = re.findall(r'^\s*\["([^"]+)",\s*"[^"]*"\],?$', src, re.M)
parts = re.split(r"await h\.chapter\((\d+)", src)
lines = []  # (clé, texte attendu)
for k in range(1, len(parts), 2):
    n = int(parts[k]); body = parts[k + 1]
    t = titles[n - 1]; say = t if n == len(titles) else "Étape %d : %s." % (n, t[0].lower() + t[1:])
    lines.append(("ch%d" % n, say))
    seen = set()
    for c in re.findall(r'r\.caption\("([^"]+)"', body):
        if norm(c) in seen: continue
        seen.add(norm(c)); lines.append((norm(c), c))
W = json.load(open(audio + ".mots.json"))
toks = [norm(w["w"]) for w in W]
res, pos = {}, 0
for key, say in lines:
    target = norm(say); nw = len(target.split()); best = (0, None)
    for i in range(pos, min(len(W), pos + 60)):
        for L in range(max(1, nw - 3), nw + 4):
            if i + L > len(W): break
            r = difflib.SequenceMatcher(None, target, " ".join(toks[i:i + L])).ratio()
            if r > best[0] + 0.02 or (r >= best[0] - 0.02 and best[1] and i > best[1][0] and r > 0.8): best = (max(r, best[0]), (i, L))
    if not best[1] or best[0] < 0.55: print("INTROUVABLE", key, best[0]); continue
    i, L = best[1]
    # élargir aux mots du même souffle (écart < 0,35 s) quand la ressemblance ne baisse pas : mots coupés par la transcription
    sc = lambda a, l: difflib.SequenceMatcher(None, target, " ".join(toks[a:a + l])).ratio()
    while i > pos and W[i]["s"] - W[i - 1]["e"] < 0.35 and sc(i - 1, L + 1) >= sc(i, L) - 0.04: i -= 1; L += 1
    for _ in range(2):
        if i + L < len(W) and W[i + L]["s"] - W[i + L - 1]["e"] < 0.35 and sc(i, L + 1) >= sc(i, L) - 0.04: L += 1
    pos = i + L
    s = max(0, W[i]["s"] - 0.10); e = W[i + L - 1]["e"] + 0.22
    f = os.path.join(out, "%02d.wav" % len(res))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "%.3f" % s, "-to", "%.3f" % e, "-i", audio, "-ac", "1", "-ar", "48000",
                    "-af", "afade=t=in:d=0.04,areverse,afade=t=in:d=0.08,areverse", f], check=True)
    res[key] = {"f": os.path.basename(f), "d": round(e - s, 2), "said": " ".join(w["w"] for w in W[i:i + L]), "score": round(best[0], 2)}
    print("%-5s %.2f  %5.2fs  %s" % (key[:5], best[0], e - s, res[key]["said"][:80]))
json.dump(res, open(os.path.join(out, "index.json"), "w"), ensure_ascii=False, indent=0)
print(len(res), "/", len(lines), "phrases")
