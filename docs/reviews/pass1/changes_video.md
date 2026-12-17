# Pass 1: video renderer changes

Files changed: `scripts/video/render.py`, `scripts/video/scenes.py`, `scripts/video/motifs.py`. No content file and no app file was touched. Nothing was written to `assets/videos/`: test renders are in `/tmp/vtest/`.

## How to render

```
node scripts/build-content.mjs
python3 scripts/video/render.py <key> <out.mp4> <poster.jpg> [smoke|vape] [--scenes 3,5] [--voice path.onnx]
python3 scripts/video/render.py --list [smoke|vape] [key]     # which art each scene gets, nothing rendered
```

Keys are unchanged: `trap`, `gives`, `body`, `minutes`, `wave`, `lastPuff`, `lastPuffNoSmoke`, `yourScript`. The first three arguments work as before, so existing commands still run. Run `--list` after every copy change and read it before rendering.

## Measured on the current copy (2 CPU cores)

| Video | Length = sum of Sec | Size | Render time |
|---|---|---|---|
| trap | 192 s | 2.38 MB | 38 s |
| gives | 192 s | 2.07 MB | 31 s |
| body | 217 s | 2.54 MB | 42 s |
| minutes | 120 s | 1.59 MB | 28 s |
| wave | 223 s | 2.72 MB | 39 s |
| lastPuff | 384 s | 3.25 MB | 60 s |
| lastPuffNoSmoke | 213 s | 1.88 MB | 35 s |
| yourScript | 116 s | 1.30 MB | 21 s |
| **Total** | 1,657 s | **17.7 MB** | about 5 min |

`ffprobe` gives each file's duration equal to its Sec sum to the millisecond. No scene needed its voice sped up. The four vape renders (trap, gives, minutes, lastPuff) are the same sizes and times within 3%.

## 1. Layout

- Art card is 660 x 780 (was 640 x 560), at x 30, y 200. Caption box sits under it (660 x 238).
- Title up to 50 px, caption up to 38 px. Both shrink to fit: title to 2 lines, caption to 4. A title written as `A / B / C` is drawn as three lines.
- Fonts are the app's own (Figtree, Bricolage Grotesque), loaded from `node_modules` through a temporary fontconfig file. Before, in-art labels fell back to a system font.
- Scenes with no on-screen text keep the same card position, so the title band is blank there. This keeps the picture from jumping between scenes.

## 2. Movement

- Every frame is drawn and piped to ffmpeg at **12 fps** (was one still per caption at 24 fps). Header, title and caption are drawn once per caption and reused.
- A slow push-in (4.5% over the scene) on picture scenes. Chart, list and tile scenes do not zoom (`cam='none'`).
- A 0.42 s crossfade at every scene change. It happens inside the new scene, so scene start times do not move.
- Things which really move: the breathing circle (see below), sea waves, the single wave line with a dot travelling along it, the timer hand, the scale tilting as each item lands, clocks dropping in, the see-saw, the dip chart drawing itself, the door opening, smoke and mist, blinking eyes, the mouse walking.
- **Breathing circle** follows the spoken counts. "Breathe in, 2, 3, 4." grows it, "Hold, ..." holds it, "Out, ..." shrinks it, and the number in the circle counts along. In a scene with no counts it breathes slowly on its own.
- In a `(pause)` of 1.5 s or more, a small ring fills in the corner of the caption box, so the screen does not look frozen.
- Encoding: H.264 CRF 31, preset medium, tune animation, a keyframe at every scene start (clean seeking for the transcript), AAC mono **40 kb/s** (was 64). The old files were almost all audio.

## 3. Timing rule

Each scene is exactly its `Sec` value: `Sec x 12` frames and `Sec x 22050` audio samples. If the voice is too long, the renderer (in order) tightens gaps, speaks faster (never below length scale 0.8), shortens pauses (never below 40%), and as a last step cuts at the scene end. Each step prints a warning to stderr with the scene number. Fix those by raising `Sec` in the copy.

## 4. Captions

Short fragments are joined to their neighbour, so "A fit." or "It isn't." no longer stand alone. The rule: join when one side has fewer than 5 words (or the next has fewer than 4) and the result is under 105 characters. Breathing counts are never joined.

## 5. People

`motifs.CAST` has 20 characters: ages from child to grandparent, five skin tones, short, long, curly, bun and bald hair, beards, glasses, hijab, ghutra and kandura, abaya, scrubs, hi-vis and hard hat, shirt and tie.

- Lead in the smoke cut: `omar` (late 30s, beard). Lead in the vape cut: `lina` (mid 20s). The no-smoke Day 7 smoke cut is led by `sara`. `sara` is also the recurring second person (table, tea, crowd).
- Day 1 crowd: 14 different people in three rows, including a nurse, a builder, a driver, office workers, older adults, a man in kandura and women in hijab.
- `person()` refuses to draw a smile on anyone holding a cigarette or vape. It forces a neutral face.
- New faces: `cough`, `unsure`, `down`, `back` (seen from behind).

## 6. Named bugs

| Bug | Now |
|---|---|
| Day 1 trap baited with a cigarette | Cheese, in soft colours. In the "You love this." scene the cheese fades into the product halfway through. |
| School scene: three smiles | Friends laugh with empty hands first (new copy), then the first puff: bent over, eyes shut, cough puffs. The smoker never smiles. |
| Day 2 feathers invisible, items vanish | Feathers are white with a dark outline on a deeper background. The pans are computed from the rows in order (`prepare_gives`), so an item stays once it lands. Feathers lift off when the copy says so. Scene 10 shows the dip chart. Labels are 38 px or more. |
| Day 4 table above heads | Family is drawn first, table in front of them at waist height. |
| Day 4 parent smiling beside child | Dinner: the chair is empty, the parent is small behind the glass door, back turned. Goal scene: the child is alone, only a wisp shows above a wall. The parent is not drawn. |
| Day 6 no clear wave, person always in the sea | One large rise-peak-fall line with a travelling dot and the words Rise, Peak, Fall. The person stands on dry sand. They are in the water only in the "fighting" scene, where the wave tips them over. |
| Emergency: red cross, one-word captions | A calm card with the signs as a list which stays on screen, a red warning triangle and an SOS button with a phone handset. No red cross. The list is read from the quoted items in the scene's visual direction, or from the voice-over if there are none. |
| Day 7 smiling smoker in sunset light | Cool grey-blue light and no sun in every scene but the last. Eyes open, neutral mouth. Warm sunrise, open arms and a smile only in the final scene. |
| Day 7 scene 9 | Smoke cut: a bent stub in an ashtray, the wisp fades out. Vape cut: the vape is put down, its light goes off, the hand moves away. |
| No-smoke scene 9 empty | The outline fades while warm light comes into the room. Room, window and table stay. |
| Vape in a house bin | Packs, lighters and pipes go into one bag. Vape, pods and charger go into a second, smaller bag with a battery mark, or a green battery bin when the copy names one. |
| Reasons scenes: three empty bars | Soft moving background only. The app draws the user's reasons. |

## 7. Variants

`render.py <key> <out> <poster> vape` renders the vape cut: same script, same timing, same captions. In the vape cut every held or shown product is a vape, smoke becomes pale mist, and the lead is `lina`.

In the smoke cut a vape still appears where the script names one: the car and thought bubble on Day 1, the friend on Day 2, the vapes scene on Day 3, the battery bag on Day 7.

Not added to the app. Rendered for test only: `/tmp/vtest/all/{trap,gives,minutes,lastPuff}_vape.mp4`.

**What the app needs to select the variant** (engineer list):

1. Render four more files (9.3 MB in the test renders) with suggested names `Day1_The_trap_vape.mp4`, `Day2_What_nicotine_gives_you_vape.mp4`, `Day4_The_lost_minutes_vape.mp4`, `Day7_The_last_puff_vape.mp4`, plus posters. The other four keys accept `vape` too, if wanted. The no-smoke cut is the one worth adding next: it shows the user's own product outline.
2. `src/config/videos.ts`: add an optional `vape` entry per video (`file`, `bundled`, `poster`), and make `videoSource(id, variant)` fall back to the smoke file when there is no vape file.
3. A selector: `variant = 'vape'` when the user's products from onboarding include a vape and no cigarettes, cigars, shisha or midwakh. Dual users get the smoke cut. This needs the products answer to be readable where `video-exercise.tsx` picks its source.
4. No transcript change: Sec values and captions are identical, so scene highlighting and the 7.5 voice swap work as they do now.
5. `docs/VIDEOS.md` needs the new file names, the 12 fps and 40 kb/s figures, and the new total size.

## 8. How scenes are chosen (robust to copy changes)

`scenes.plan()` picks the art for each row in three steps:

1. **Rules**: the first pattern found in the row's Visual direction plus On-screen text. This follows a row when it is renumbered, cut or moved.
2. **Scene number map**, for rows no rule catches (only no-smoke scene 1, "Same as above.").
3. **Default**: every video has one calm picture which fits any line. Defaults: trap `title`, gives `scale`, body `body_glow`, minutes `clocks_colour`, wave `sea`, lastPuff `lp_sit`, lastPuffNoSmoke `ns_sit`, yourScript `sea`.

Tested: an unknown row falls to the default in all eight videos, and all 70 drawers run with an empty state in both variants.

Things read from the copy, so they follow edits: the pan contents on Day 2, the timeline labels on Day 3, the tag label "carbon monoxide", the bar names and labels in the vapes scene, "45°C", the floating words on Day 6, the emergency list, the outline fade on the no-smoke cut.

## 9. Words baked into the art

All come from the scripts: Gives, Takes, "You love this.", Normal, Rise, Peak, Fall, SOS, Emergency (only if the visual direction says it), the emergency signs, the timeline labels, Smoke, Vape mist, Nicotine, Tiny particles, Metals, carbon monoxide, 45°C, Health, Family, Breath. If any of these change in the copy, check with `--list` and a test render.

## 10. Not done, and why

- **Recorded human voice**: needs a decision and a budget. `--voice` takes any Piper voice file meanwhile (`en_GB-jenny_dioco-medium.onnx` is on this machine).
- **Day 7 split into user-paced parts, audio-first Day 7** (psychologist V10, V11): an app change, not a render change.
- **Separate vape scripts for Day 3 and Day 4** (vaper V4, V5): copy work. The vape cut here uses the same script, as asked. In the Day 4 vape cut the person stays at the table, eyes down on the vape.
- **A character who ages between scenes**: the teenager is a younger-looking stand-in for the lead, not an aged model.
- **Day 4 scene 2 "hand pats a pocket"** and **scene 7 park and walk shots**: not drawn. The scene shows the heat, the rain and the goal.
- **Day 6 scene 8**: gum, water, walk and phone are four tiles. SOS lights up on the phone tile near the end.
- **No shock or disgust art**: damage is soft grey only. No blackened lungs, no wounds, no teeth.
