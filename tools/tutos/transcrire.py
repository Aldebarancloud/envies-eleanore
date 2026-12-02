#!/usr/bin/env python3
"""Transcrit une voix off (français) avec horodatage des mots -> <fichier>.mots.json. Usage : transcrire.py <audio> <dossier-modèle>"""
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
audio, mdir = sys.argv[1], sys.argv[2]
m = WhisperModel(mdir, device="cpu", compute_type="int8", cpu_threads=2)
pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", audio, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"], capture_output=True, check=True).stdout
samples = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
segs, info = m.transcribe(samples, language="fr", word_timestamps=True, vad_filter=False, beam_size=5,
                          initial_prompt="Les envies d'Eléanore. Nono le petit lapin. Mamie Jo.")
words = []
for s in segs:
    for w in s.words: words.append({"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)})
json.dump(words, open(audio + ".mots.json", "w"), ensure_ascii=False)
print(" ".join(x["w"] for x in words))
