# The Anatomy of an Apple Edit

How Apple's own films are built, from measurement plus Apple's stated design
principles. Companion to `apple-motion-language.md`.

## Method

- **Sample:** 14 films from Apple's official YouTube channel (`@Apple`), about
  19 minutes total: 12 short product/design films and 2 long ones ("Introducing
  iPhone 18 Pro", "The Dreamer"). Not the whole channel: it lists 235 videos.
- **Measurement:** frames decoded at 10 fps (grayscale, 160×90) and 5 fps
  (RGB) with ffmpeg. Hard cuts from frame-difference spikes; shot lengths,
  holds and static share from those; brightness, saturation and colourfulness
  from the RGB frames. No OCR and no image understanding: typography comes
  from Apple's published HIG, and intent from 6 behind-the-scenes/design film
  transcripts (auto-captions, quoted approximately).

## Measured rhythm (14 films)

| film | dur | cuts/min | shot p50 | static | hold max | luma | saturation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| iPad mini | 64.0 | 16.9 | 2.10 s | 31.9 % | 4.9 s | 158 | 0.105 |
| iPhone 18 Pro | 54.8 | 12.0 | 2.15 s | 32.2 % | 4.9 s | 25 | 0.137 |
| Apple Card Design | 56.0 | 7.5 | 4.70 s | 62.3 % | 7.9 s | 154 | 0.007 |
| Introducing iPhone 18 Pro | 177.4 | 28.1 | 1.05 s | 31.8 % | 7.3 s | 59 | 0.326 |
| Apple HomeView | 63.7 | 12.2 | 3.65 s | 44.5 % | 4.9 s | 196 | 0.061 |
| Vision Pro reactions | 52.6 | 2.3 | 10.60 s | 73.5 % | 7.6 s | 6 | 0.264 |
| "The Dreamer" | 233.1 | 26.0 | 1.70 s | 21.0 % | 5.8 s | 70 | 0.418 |
| Apple Watch Series 12 | 62.6 | 12.5 | 2.40 s | 26.1 % | 7.4 s | 39 | 0.288 |
| AirPods 5 | 49.5 | 23.0 | 2.25 s | 28.5 % | 4.9 s | 133 | 0.314 |
| Apple TV 4K | 89.3 | 21.5 | 1.50 s | 38.1 % | 4.9 s | 166 | 0.173 |
| Stop-motion behind the scenes | 48.7 | 64.1 | 0.70 s | 15.4 % | 5.2 s | 84 | 0.363 |
| MacBook Pro M6 | 57.6 | 11.5 | 2.95 s | 46.4 % | 4.8 s | 23 | 0.153 |
| Introducing iPad mini | 80.2 | 26.9 | 2.00 s | 36.8 % | 4.8 s | 72 | 0.294 |
| HomePod mini 2 | 40.0 | 6.0 | 6.80 s | 52.9 % | 4.9 s | 199 | 0.036 |
| **mean** | | **19.3** | **2.2 s** | **38.7 %** | **7.4 s** | | **0.210** |

Aggregates: dark-stage frames 41.5 %, light-stage frames 21.4 %, mean
colourfulness 23.4/255. The stop-motion BTS is the fast outlier; talking-head
and design films are the slow ones.

## What composes the edit

### 1. Rhythm: a cut is a new thought

Median shot ~2 s, average ~3.5 s, but a heavy tail: p90 shots run 4–35 s. Short
product films sit at 6–13 cuts/min; long narrative pieces at 26–28. Apple
spends **about 39 % of all frames completely static** and holds a single shot
for **5–8 seconds** regularly.

Why: attention is serial. Each shot carries one idea; more cuts per minute
means less time per idea and weaker memory. Long holds let the eye finish
scanning the object and the brain store it. The cuts land when the idea
changes, not on a beat grid.

### 2. Stage: dark or light follows the object

Dark-stage frames outnumber light-stage ones about 2:1, but the split is per
film, not a brand constant: Apple Card and MacBook films are light (luma 154–
199), AirPods/Watch/MacBook Pro dark (23–39). The stage is chosen for contrast
with the product and the mood, then held for the whole film.

### 3. Colour: the product is the colour

Mean saturation 0.21, with the design films near zero (Apple Card 0.007,
HomePod 0.036) and the colourful product/BTS films up to 0.36–0.42. The rule is
not "monochrome", it is **a quiet field plus the product**: type and chrome stay
white/black/grey, and one accent (usually Apple blue `#0071e3`) carries state.

### 4. Motion: bursts between holds

Median frame-to-frame motion on moving frames ranges 2–12 (of 255), and ~30 %
of frames move fast enough to read as motion. The profile is bursty: a slow
push or a reveal, then stillness. Nothing moves continuously for the whole
film; the camera rests as often as the subject.

### 5. Typography: SF, optical sizes, and a U-shaped tracking curve

From the HIG (Typography):

- Platform text sizes: iOS/iPadOS 17 pt default, 11 pt min; macOS 13/10;
  tvOS 29/23; visionOS 17/12; watchOS 16/12.
- Avoid light weights for small text; Regular/Medium/Semibold/Bold read
  better.
- SF Pro automatically adjusts tracking at every point size (dynamic optical
  sizes). The HIG curve for SF Pro on iOS is **U-shaped**, in 1/1000 em:
  6 pt +41, 12 pt 0, **17 pt −26**, 20 pt −23, 24 pt +3, 34 pt +12, 48 pt +8,
  80 pt 0. The most negative tracking is around 17–20 pt, not at display sizes.
- One typeface family is the norm; hierarchy comes from weight + size + leading
  as a set.
- Text is revealed as a line or word under a mask, at a fixed baseline; the
  tracking is never animated during the reveal.

Practical translation for film: use SF Pro (or Inter as the free stand-in) and
respect its optical curve; for very large titles test −0.01 to −0.03 em and
judge on screen, because a 148 px title is outside the HIG's UI table.

### 6. Camera and space: the viewer is the camera

From Apple's *The Making of Submerged* (Vision Pro, auto-captions):

- The 180° format makes the viewer "naturally become the camera operator":
  action in peripheral vision makes you turn toward it.
- Sound is integrated into the set, and light too, because the immersive
  camera sees everything; the moving mechanisms are hidden inside the set.
- The set is built from real metal where possible, with gloss/satin variation,
  because "every detail is apparent" in the headset.

That is the Apple principle in practice: **the mechanism is hidden; the
material is real; the viewer is given agency inside the frame.**

### 7. Sound

The films are music-led. Sound effects land on physical events (click, whoosh,
thud), never decoratively; voiceover appears only in narrative or
behind-the-scenes pieces. Same three rules as the HIG: causality, harmony on
the same frame, utility.

### 8. Why these choices, in Apple's own framework

| Measured choice | Apple principle it serves |
| --- | --- |
| Few cuts, long holds | Simplicity: one idea at a time; fewer, clearer steps |
| Product is the only colour | Craft: nothing random; hierarchy through contrast |
| Real materials, hidden camera | Craft and Responsibility: authenticity, nothing fake on screen |
| Viewer free to look around | Agency: the frame gives choices instead of forcing one path |
| Accessible type sizes, contrast | Responsibility and Flexibility: the full range of abilities |
| Familiar SF typography | Familiarity: things that look the same behave the same |
| One payoff per film | Delight: the result of the other principles, not confetti |

## A practical edit recipe

1. Write the one sentence the viewer should remember. Cut everything that
   does not serve it.
2. Pick a stage (dark or light) that contrasts with the product, and keep it.
3. Plan shots at ~2 s median, with one long hold (4–8 s) on the hero.
4. Budget motion in bursts: reveal, settle, rest. Target ~30–40 % static
   frames, 10–25 cuts/min for a short product film.
5. Keep type white/black/grey in one family; one accent for state.
6. Reveal text by masked line at a fixed baseline; never animate tracking.
7. Hide the mechanism: no visible cursor, timeline or UI in the final film.
8. End on a still lockup and let it breathe for 1–2 s.

## Caveats

- The sample is 14 of 235 channel videos; the BTS and long films skew some
  means.
- Hard-cut detection misses dissolves, match cuts and slow transitions, so
  the true transition rate is higher than the measured cut rate.
- Auto-captions are approximate; the quoted intent is directionally right,
  not verbatim.
