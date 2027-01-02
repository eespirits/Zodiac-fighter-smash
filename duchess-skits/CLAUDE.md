# Duchess the poodle: project notes
A separate project from the zodiac fights. The zodiac rules in the parent folder (channel, VS cover, trait moves, announcer credit) do not apply here, and no zodiac characters or styles come in.

- Main character: Duchess, a vain white **poodle** with a pink bow (the user confirmed poodle on 2026-12-30). A cat version exists as `--lead cat`; do not use it unless asked.
- Family: Mommy (orange head wrap, yellow top), Daddy (beard, vest, heart drawers), a puppy, the vet.
- Format: vertical low-poly 3D comedy skit, about 30 s, first-person Jamaican patois voiceover, big captions. Study in `reference.md`.
- Borrow the format, not the reference's cat, names, diet plot or follow-button overlay.
- Closer: Duchess says "Bombaclat!" in full (user's choice, 2026-12-30; "Blouse an' sk—" confused them). Three deliveries are in `audio/bombaclat.mp3`.
- Batch 1, approved 2026-12-30: 7 Weak Bladder (`pee`), 5 A Di Puppy Do It (`puppy`), 9 Fresh Groom (`groom`).
- New Year's special (`newyear`, 2027-01-01, user asked): Mi Nuh Fraid A Fireworks. Scenes in `src/newyear.js`. Built on what held viewers in `groom` (4,522 views, 58% watched in 19 h): trouble visible in frame 1, joke by 3 s, a deadline by 8 s, her look changes 3+ times, 25-30 s.
- Batch 2, approved 2027-01-02: 13 Christmas Tree (`tree`, rendered), 12 Daddy Cut Mi Hair (`haircut`) and 4 Guard Dog (`guard`). Scenes in `src/batch2.js`. `haircut` and `guard` are built and checked as stills but are still `"draft": true`: ElevenLabs was busy, so record the voice, set real timings in `skits.json`, remove `draft`, then render.
- Saved for a later batch (offer these before writing new ones): 1, 2, 3, 6, 8, 10, 11. The user approves each batch before rendering.
- Voice: ElevenLabs "Annakay" (RRIjxt3K1iKEkfsLGRXU), eleven_v4, one take per skit, one line per paragraph with `[pause]`. Claude's pick; the user has not confirmed it.
- `pee` reuses a take recorded for a cat, with the litter-box line cut. The dog version ("So mi lif' mi leg", "Rain a fall. Daddy a sleep stan' up") was never recorded: ElevenLabs' free plan was busy.
- Buffer: skits go to the TikTok channel named **eespirits** (user, 2026-12-30). Look it up by name; if missing, ask. Cover `thumbnailOffset` 1000 ms, AI-generated switch off, no ElevenLabs credit in captions (user, 2026-12-31). Save as drafts; publish only when the user asks. When the user says to post, post it right away: no confirmation questions (user, 2026-12-30). Pick any unstated detail yourself and report it after.
- Posted: `groom` 2026-12-30, `pee` and `newyear` 2026-12-31, `puppy` 2027-01-01. Numbers in `results.md`.
- `results.md` gets one row per posted video, so later skits follow what works.

## Making a video
`npm install`, then `./skit.sh pee` gives `out/pee.mp4`. `node render.js pee --mid` gives one still per shot for checking.
- `skits.json`: caption chunks with their start and end in the voice take (from the ElevenLabs word timings). `"draft": true` = no voice yet, timing guessed. `hold` = silent beat on screen before a line.
- `src/scenes.js`: the shots. `src/kit.js`: characters and sets. `audio.py`: music and effects, all synthesized here.
