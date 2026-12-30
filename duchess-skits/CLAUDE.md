# Duchess the cat: project notes
A separate project from the zodiac fights. The zodiac rules in the parent folder (channel, VS cover, trait moves, announcer credit) do not apply here, and no zodiac characters or styles come in.

- Main character: Duchess, a vain white fluffy cat with a pink bow. She began as a poodle; on 2026-12-30 the user wrote "will continue with the cat", read as switching the lead. `--lead poodle` still exists but no skit has been checked with it.
- Family: Mommy (orange head wrap, yellow top), Daddy (beard, vest, heart drawers), a puppy, the vet.
- Format: vertical low-poly 3D comedy skit, about 30 s, first-person Jamaican patois voiceover, big captions. Study in `reference.md`.
- Borrow the format, not the reference's cat, names, diet plot, "bombocl—" closer or follow-button overlay. Our closer is "Blouse an' sk—".
- Batch 1, approved 2026-12-30: 7 Weak Bladder (`pee`), 5 A Di Puppy Do It (`puppy`), 9 Fresh Groom (`groom`).
- Saved for a later batch (offer these before writing new ones): 1, 2, 3, 4, 6, 8, 10. The user approves each batch before rendering.
- Voice: ElevenLabs "Annakay" (RRIjxt3K1iKEkfsLGRXU), eleven_v4, one take per skit, one line per paragraph with `[pause]`. Claude's pick; the user has not confirmed it.
- Posting channel is not decided. Ask; do not assume the zodiac channel.
- `results.md` gets one row per posted video, so later skits follow what works.

## Making a video
`npm install`, then `./skit.sh pee` gives `out/pee.mp4`. `node render.js pee --mid` gives one still per shot for checking.
- `skits.json`: caption chunks with their start and end in the voice take (from the ElevenLabs word timings). `"draft": true` = no voice yet, timing guessed.
- `src/scenes.js`: the shots. `src/kit.js`: characters and sets. `audio.py`: music and effects, all synthesized here.
