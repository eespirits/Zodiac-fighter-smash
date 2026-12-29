# Zodiac Fighters: working rules
- Render a fight with `./fight.sh <sign> <sign>`; output lands in `out/`.
- Buffer: every new zodiac video goes to the TikTok channel named **eespirits** (changed 2026-12-29; it was superzodiacsmash before). Look it up by name with `list_channels` each time. If it is missing or disconnected, stop and ask; never fall back to another channel.
- Keep TikTok's AI-generated switch off on each post (`metadata.tiktok.isAiGenerated: false`).
- Cover: always set the video's `thumbnailOffset` to the VS screen: 6300 ms with the title opening (3300 ms for old videos without it). Buffer drops it when a post is copied or its video is re-attached, so check it again after either.
- Save as a **draft** only. Never queue, schedule or publish unless the user asks for it.
- End captions with `Voice: elevenlabs.io` (the announcer is an ElevenLabs voice).
- Keep this project separate: no characters, jokes or styles from the user's other projects.
- Every video opens with the 3-second animated title (`intro.js`). Its lettering is cut from the owner's artwork by `logo.py`.
- Fighters, music and stage stay original: no Nintendo characters, logos or music.
