#!/bin/bash
# Tourne et monte les tutos : batch.sh <sortie> [combinaisons "kind:fmt:amb" ...] ; 2 en parallèle.
OUT=$1; shift; mkdir -p "$OUT/raw"; cd "$(dirname "$0")/../.."
export NODE_PATH=$PWD/node_modules TUTO_VOIX_PROCHES TUTO_VOIX_PARENTS
one() { IFS=: read kind fmt amb <<< "$1"; name="tuto-$kind-$amb-$fmt"; d="$OUT/raw/$name"
  if timeout 600 node tools/tutos/run.js "$kind" "$fmt" "$amb" "$d" > "$d.log" 2>&1 && python3 tools/tutos/compose.py "$d" "$OUT/$name.mp4" > "$OUT/$name.json" 2>>"$d.log"; then echo "OK $name $(cat "$OUT/$name.json")"; else echo "ÉCHEC $name : $(tail -1 "$d.log")"; fi; }
export -f one; export OUT
printf '%s\n' "$@" | xargs -P 2 -I{} bash -c 'one {}'
echo FIN
