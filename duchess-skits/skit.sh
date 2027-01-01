#!/bin/bash
# ./skit.sh pee  ->  out/pee.mp4   (skits: pee puppy groom newyear; needs npm install once)
set -e; cd "$(dirname "$0")"; mkdir -p out; n=$1
npm run -s build 2>/dev/null; python3 timeline.py $n; python3 audio.py $n; node render.js "$@"
ffmpeg -y -v error -f concat -i out/$n.list -i out/$n.wav -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -ac 2 -c:a aac -b:a 192k -shortest -movflags +faststart out/$n.mp4; ls -l out/$n.mp4
