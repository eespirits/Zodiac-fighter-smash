#!/bin/bash
# ./fight.sh leo scorpio [seed]  ->  out/leo-vs-scorpio.mp4
set -e; cd "$(dirname "$0")"; mkdir -p out
[ -n "$SKIP_RENDER" ] || node make.js "$@"
python3 audio.py
printf "file part%d.mp4\n" 0 1 2 3 > out/list.txt
ffmpeg -y -v error -f concat -i out/list.txt -i out/audio.wav -c:v copy -af loudnorm=I=-14:TP=-1.5,alimiter=limit=0.6:level=0 -ar 48000 -ac 2 -c:a aac -b:a 256k -shortest -movflags +faststart "out/$1-vs-$2.mp4"
ls -l "out/$1-vs-$2.mp4"
