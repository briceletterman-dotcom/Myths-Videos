# Doodles engine (rebuilt 2026-12-19)

The kit3 folder referenced in the animation doc was not in this repo, so this three.js
pipeline was rebuilt to the same style: 3D toon sets + the 2D egg-head hero billboard,
lip sync from the voiceover envelope, word-timed captions, zoom in/out transitions.

Setup: `npm i three@0.160.1 @fontsource/fredoka` in this folder.
Per film: `films/NAME.js`, `data/NAME.words.json` (ElevenLabs word timings),
`python3 tools_env.py NAME` (lip-sync envelope from /home/claude/vo/NAME.mp3),
`node render.js NAME stills shots OUTDIR 0.35` (still checks),
`node render.js NAME video /home/claude/out/NAME_raw.mp4` (full render),
`python3 audio.py NAME END greek|egypt|arthur data/NAME.cues.json /home/claude/out/aud`
(music + SFX measured with volumedetect; music ~18 dB and effects >= 6 dB under narration),
`./finish.sh NAME /abs/out.mp4` (mux + encode under 50 MB).
