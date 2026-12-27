# Zodiac Fighters
`./fight.sh <sign> <sign> [seed]` renders a full 1v1 (opening, fight, winner screen). Same seed = same fight.
- roster.js: names, taglines, moves, ultimates   - power.json: auto-tuned damage balance (`node balance.js`)
- draw.js: character art   - engine.js: combat   - scene.js: opening, stage, HUD, results   - audio.py: music, SFX, announcer
`node check.js` makes contact sheets of all fighters and ultimates.

Needs: node + playwright (Chromium), python3 + numpy, ffmpeg, and the Inter and DejaVu Sans fonts.

![Roster](docs/roster.jpg)
