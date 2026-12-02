#!/usr/bin/env python3
"""Monte un tuto : écran du site (images horodatées) + bandeau de légende (fondus de 0,3 s) -> MP4 H.264 30 i/s.
Usage : compose.py <dossier> <sortie.mp4>   Affiche les temps de début des chapitres (s)."""
import json, os, subprocess, sys
from PIL import Image

d, out = sys.argv[1], sys.argv[2]
J = json.load(open(os.path.join(d, 'frames.json'))); B = json.load(open(os.path.join(d, 'bands.json')))
mob = J['fmt'] == 'mobile'
W, H = (1080, 1920) if mob else (1920, 1080)
SH = 1700 if mob else 960; BH = 220 if mob else 120
fr = J['frames']; T0 = fr[0]['t']; T1 = J['t1']
# 1) écran
with open(os.path.join(d, 'screen.ffconcat'), 'w') as f:
    f.write('ffconcat version 1.0\n')
    for i, x in enumerate(fr):
        dur = (fr[i + 1]['t'] if i + 1 < len(fr) else T1) - x['t']
        f.write("file '%s'\nduration %.4f\n" % (x['f'], max(dur, 0.001)))
    f.write("file '%s'\n" % fr[-1]['f'])
# 2) bandeau : états successifs, fondu de 6 images entre deux états
bd = os.path.join(d, 'bands'); tl = [(T0, 0)] + [(max(T0, e['t']), e['i']) for e in B['timeline']]
segs = []  # (fichier, durée)
FADE, STEPS = 0.3, 6
cur_i, cur_t = tl[0][1], T0
for t, i in tl[1:]:
    if i == cur_i: continue
    segs.append(('bands/%03d.png' % cur_i, max(0.001, t - cur_t)))
    a = Image.open(os.path.join(bd, '%03d.png' % cur_i)).convert('RGB'); b = Image.open(os.path.join(bd, '%03d.png' % i)).convert('RGB')
    for k in range(1, STEPS):
        name = 'bands/x%03d_%03d_%d.png' % (cur_i, i, k)
        if not os.path.exists(os.path.join(d, name)): Image.blend(a, b, k / STEPS).save(os.path.join(d, name))
        segs.append((name, FADE / STEPS))
    cur_i, cur_t = i, t + FADE * (STEPS - 1) / STEPS
segs.append(('bands/%03d.png' % cur_i, max(0.001, T1 - cur_t)))
with open(os.path.join(d, 'band.ffconcat'), 'w') as f:
    f.write('ffconcat version 1.0\n')
    for n, du in segs: f.write("file '%s'\nduration %.4f\n" % (n, du))
    f.write("file '%s'\n" % segs[-1][0])
# 3) voix off : chaque phrase posée à l'instant de sa légende (ou de sa carte de chapitre)
voix = [(c['t'] - T0, c['voice']) for c in J.get('captions', []) if c.get('voice')] + [(m['t'] - T0, m['voice']) for m in J['marks'] if m.get('voice')]
voix.sort()
ys, yb = (BH, 0) if mob else (0, SH)
tmp = out[:-4] + '.part.mp4'
cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'screen.ffconcat', '-f', 'concat', '-safe', '0', '-i', 'band.ffconcat']
for _, f in voix: cmd += ['-i', f]
fc = '[0:v]fps=30,scale=%d:%d,pad=%d:%d:0:%d:color=0xfbf3ec[s];[1:v]fps=30,scale=%d:%d[b];[s][b]overlay=0:%d:eof_action=repeat,format=yuv420p[v]' % (W, SH, W, H, ys, W, BH, yb)
amap = []
if voix:
    for k, (t, _) in enumerate(voix):
        ms = max(0, int(round(t * 1000)))
        fc += ';[%d:a]aresample=48000,aformat=channel_layouts=mono,adelay=%d:all=1[a%d]' % (k + 2, ms, k)
    fc += ';' + ''.join('[a%d]' % k for k in range(len(voix))) + 'amix=inputs=%d:normalize=0:dropout_transition=0,highpass=f=80,loudnorm=I=-17:TP=-2:LRA=9,aresample=48000,apad[aout]' % len(voix)
    amap = ['-map', '[aout]', '-c:a', 'aac', '-b:a', '128k', '-ac', '1']
cmd += ['-filter_complex', fc, '-map', '[v]'] + amap + ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-t', '%.3f' % (T1 - T0), tmp]
subprocess.run(cmd, cwd=d, check=True)
os.replace(tmp, out)
starts = [round(m['t'] - T0, 1) for m in sorted(J['marks'], key=lambda m: m['t'])]
print(json.dumps({'chapters': starts, 'duration': round(T1 - T0, 1)}))
