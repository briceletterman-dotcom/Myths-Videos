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

## Painted backgrounds (Dec 20, Bryce's chosen look; matches the reference channel)
Every shot sits on a painted 9:16 background plate instead of a toon 3D set.
- Generate 5–7 plates per video with ElevenLabs `creative_generate_image`, model `gpt-image-2.5-sunburst`,
  model_parameters `{"aspect_ratio":"9:16","resolution":"2K"}`, all on one flow. Reuse each plate for several shots
  (different camera framings). Prompt pattern: "Background plate for a vertical animated short. <place, era, props,
  time of day>. Stylized 3D animated-film look like a modern animated movie: rich painterly detail, soft global
  illumination, cinematic lighting, slight depth of field. Eye-level camera, open floor in the lower third where
  characters will stand. No people, no characters, no text."  Add a close-up "object" plate (tabletop etc.) for insert shots.
- Download, convert to 1080x1920 jpg into `plates/NAME/`, then load with `loadPlates()` and place with `plate()`
  (see `films/thor2.js`, the reference film for this look: `P()` per shot and `finish(b, tint)` to tint characters to the plate's light).
- Captions: one small white word at a time (engine default). Cinematic grade + vignette is applied by the engine.

### UPDATE Dec 20 (Bryce): backgrounds must be CARTOON 3D, not realistic/painterly
Bryce rejected the realistic painted plates (characters looked pasted on). Use the cel-shaded cartoon-3D style that
matches the reference channel; reference film is now `films/thor3.js` with plates in `plates/thortoon/`.
STYLE text to put in every plate prompt (verbatim):
"STYLE: cel-shaded stylized 3D cartoon render like a colorful cartoon video game or animated TV series. Clean, simple,
chunky shapes; smooth flat colors with soft gradient shading; thin dark outlines on the edges of objects; bright
saturated colors; very little texture noise; toy-like proportions; soft <warm/sunny/moonlit> lighting. NOT
photorealistic, NOT painterly, NOT highly detailed. Camera at eye level, plain open floor across the lower third.
No people, no characters, no text."

### Always-moving camera (Bryce, Dec 20)
engine.js adds a continuous zoom (alternating push-in / pull-out per shot) and a slow rotating roll to every shot on top of its camera keys. Keep it on; set a shot `motion: false` only for a deliberate still frame.
