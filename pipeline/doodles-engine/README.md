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

---------------------------------------------------------------------------
## UPDATE Dec 21: V11 STYLE (the current look for ALL new videos; Bryce approved and posted it)

Reference film: **films/thor11.js** with plates in **plates/thortoon11/** (posted as YouTube TO5QMrsdbmw).
Copy its structure and helpers for every new film. It replaces thor3.js as the reference.

### Backgrounds: very cartoony 3D with lots of detail and depth (Bryce's top rule)
- Generate 8–10 plates per video. Include real camera-angle variants of the main room: eye level, LOW angle looking up, HIGH angle looking down, SIDE view, reverse/outward view, plus a close tabletop or object insert.
- Use the shot's own place description, and ask for foreground, midground and far-background layers, lots of props, and haze in the distance. Then append this STYLE text verbatim:
  STYLE: very stylized 3D animated cartoon, like a bright family animated movie or a cartoon video game: exaggerated chunky, rounded, bevelled toy-like shapes, slightly wonky playful proportions, smooth simple textures with almost no grain or noise, bold saturated colors, clean toon shading with crisp soft shadows, bold dark outlines around shapes. Clearly a cartoon, not realistic. No people, no characters, no text.
- Eye-level plates need "plain open floor across the lower third" so characters can stand on it.
- Post-process every plate with `python3 tools/toon_detail.py in.png plates/NAME/key.jpg`. This adds thin ink outlines and a 2x upscale to 2304x4096, so moving cameras stay sharp.

### Camera (no shake, ever; every move deliberate)
- Every shot gets its own planned move. Use a mix of:
  - a dolly into a face and a pull-out reveal
  - a low angle up at a big character and a high angle down
  - a side truck and an over-the-shoulder shot
  - a crane down, a tilt up from the feet to the face
  - a POV shot (e.g. the giant's eyes looking down)
  - a reaction cutaway / double-take
  - a top-down object insert and an arc around the finale
- Close-ups stay at least about 3.3 units from the face. Bryce said some were too close.
- P() places the plate from the midpoint of the move. Raise the margin (2.1–2.8) for big moves, then check stills at the first and last frames for black edges.
- Shot options:
  - `dutch:` canted angle for scheming or tension
  - `whipIn/whipOut` + `whipAmt: .3`: whip pans, also blurred in post (see the render steps)
  - speed ramp = hold for a beat, then a fast move (3 keys)
  - push-through = the last 0.4 s rushes into a face, then cut
- PUNCH list: quick snap zoom-ins (fov ×0.88–0.94) on punchline words, timed from data/NAME.words.json.
- FILM.fadeIn = false. Frame 1 must already show the joke or the most dramatic image.

### Depth and lighting helpers (all in thor11.js)
- `fgRel(b, c, kind, side, dist, vis, h, blur, o)`: soft out-of-focus foreground props (pillar, marble, icepillar, banner, candles, brazier) framing the picture edge for parallax. Use `o.at` to frame from a later camera time (pull-outs).
- `motes(b, 'embers'|'dust'|'sparkle'|'frost', box)`: floating particles at many depths.
- `rackPlate()`: rack focus, where the blurred plate fades to sharp.
- `shafts(b, c, color, n, dist, op)`: light shafts. `ground(b, tint, flicker)`: soft contact shadows under everyone, plus firelight flicker on the characters.
- `LOOKS` (one entry per shot, in the same order as `shots`): a screen-space light pool from the scene's light source, plus soft shade on the far side.
- Characters and side characters must stand ON the floor next to each other, never far behind on stairs or mid-air. No hopping (`dy: 0`). Set `tiltBills` false on high crane shots.

### Sound and render
- Effects 8.5 dB under the narration (audio.py default is now 8.5).
- Add whooshes on whip pans and big moves, plus a small sound on reaction cutaways.
- Render:
  ```
  node render.js NAME video ../../out/NAME_raw0.mp4
  ffmpeg -i NAME_raw0.mp4 -vf "gblur=sigma=24:sigmaV=0.01:steps=3:enable='between(t,A,B)+...'" -c:v libx264 -crf 12 -an NAME_raw.mp4
  ```
  where each `between(t,A,B)` is a whip window of ±0.14 s around the cut. Then run `./finish.sh NAME out.mp4`.

### Dec 22 additions
- `films/kit11.js`: the thor11 helpers (P, fgRel, motes, shafts, ground, rackPlate, LOOKS post, PUNCH) as a shared module, plus `onPlate()` to pin a prop onto a spot in the plate, and extra foreground kinds (rock, amphora). New films import it instead of copying the helpers (see films/cyclops.js, films/amaterasu.js). Avoid the blurred `lantern`/`leaves` foregrounds: they read as blobs.
- `tools/tighten_vo.py NAME [keep] [keep_dramatic] [tempo]`: George pauses ~0.5 s between sentences; this trims the silences found in the audio (word end times stretch into pauses, so it uses the audio) and re-times data/NAME.words.json. Use it when a voiceover runs over 40 s.
- Chromium for render.js: CHROME_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome

### Dec 24 additions (fast pace)
- `FILM.fadeOut = false` (engine.js): no fade to black at the end, so a Short whose last line leads back into the first loops cleanly. Used by films/midas.js and films/sekhmet.js.
- `MINRUN=20 python3 tools/tighten_vo.py NAME 0.15 0.28 TEMPO`: MINRUN (10 ms frames, default 28) also trims shorter pauses. With TEMPO 1.15-1.19 this took George from ~145 wpm to 194 wpm with no pause over 0.24 s.
