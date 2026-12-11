# Apple's Motion Language, Translated to Film

Sources: Apple Human Interface Guidelines *Motion* (2025 revision), *Designing Fluid
Interfaces* (WWDC18), *Animate with springs* (WWDC23), *The Details of UI Typography*
(WWDC20), *Principles of Great Design* (WWDC26), and the `apple-design` skill.

This is the "why" behind every rule in `SKILL.md`. Read it when a choice is not
obvious or when reviewing a piece.

## 1. What motion is for

Apple's HIG says motion exists to convey **status**, give **feedback**, provide
**instruction**, and enrich the experience. It serves four human needs:
predictability (safety), understanding, achievement, joy.

The test for every element: *what does the viewer know or feel after this move
that they did not before?* If the answer is nothing, delete the move. Apple's
own wording: add motion purposefully, never for its own sake; gratuitous motion
distracts and can even feel physically uncomfortable.

## 2. The physical model: springs, not curves

Springs are the only animation type that keeps **position and velocity
continuous** in both cases: starting at rest and starting from a gesture. A
fixed Bezier curve cannot carry initial velocity; a spring can. A spring also
settles gradually instead of stopping abruptly, which reads as a real object.

Apple's designer-facing parameters are **duration** (perceptual, in seconds) and
**bounce** (−1…1):

```
mass      = 1
stiffness = (2π / duration)²
damping   = 4π(1 − bounce) / duration        when bounce ≥ 0
          = 4π / (duration × (1 + bounce))   when bounce < 0
```

The damping ratio that decides overshoot is therefore `ζ = 1 − bounce` for
non-negative bounce, and `ζ = 1 / (1 + bounce)` below zero.

> Careful: several blogs transcribe Apple's slide as
> `damping = 1 − 4π × bounce / duration`. Taken literally that gives ζ ≈ 0.04
> at bounce 0, i.e. almost no damping, which contradicts both the talk's
> "bounce 0 is smooth, no overshoot" and its own physics. The formula above
> reproduces Apple's stated behaviour exactly (bounce 0 → critical damping)
> and matches the Spring model in SwiftUI.

Character of the curve:

| bounce | damping ratio | feel |
| --- | --- | --- |
| 0 | 1.00 | smooth, no overshoot; long graceful tail |
| 0.15 | 0.85 | barely bouncy, brisker tail |
| 0.3 | 0.70 | clearly bouncy |
| 0.4+ | ≤ 0.60 | exaggerated; Apple warns against it for UI |
| negative | > 1 | flattened / overdamped; good for deceleration |

Apple ships these UI values (damping ratio / response):

| Interaction | ζ | response |
| --- | --- | --- |
| Move / reposition | 1.0 | 0.4 s |
| Rotation | 0.8 | 0.4 s |
| Drawer / sheet | 0.8 | 0.3 s |

For film, stretch everything slightly: the audience is watching, not touching.

| Beat | duration | bounce |
| --- | --- | --- |
| Micro feedback (button, counter tick) | 0.25–0.35 s | 0 |
| Supporting reveal (caption, line, icon) | 0.35–0.5 s | 0 |
| Hero entrance (title, product) | 0.5–0.8 s | 0–0.15 |
| Physical arrival (object lands, snaps) | 0.4–0.6 s | 0.15–0.3 |
| Camera push / parallax | 1.0–2.0 s | 0 |

Use bounce only when something physically arrived or momentum demands it. A
menu that merely fades in should not overshoot; a card thrown by a flick may.

## 3. Continuity and spatial honesty

- **Enter and exit along the same path.** Slide in from the right, dismiss to
  the right. In from the right and out the bottom feels disconnected.
- **Anchor motion to its source.** A popover grows from its trigger, not from
  the screen centre. Set the transform origin accordingly.
- **Animate from the current value, never the target.** If a move is
  interrupted or re-targeted, read the live on-screen value and start there.
- **Carry velocity through re-targets.** Replacing a moving object's animation
  with a fresh one at zero velocity produces a visible "brick wall".
- **Decompose 2D motion into independent X and Y springs.** One spring on
  distance desynchronises when axes have different velocities.
- **If a move communicates nothing, hide it:** fade out, relocate, fade in.

## 4. Choreography

- **One hero per beat.** The viewer follows one thing at a time. With three or
  more elements, no more than a third should be in active motion at once.
- **Stagger, don't stack.** Ranges that work: 20–40 ms for a micro cascade,
  50–100 ms for a standard group, 100–200 ms for a dramatic reveal. Keep the
  whole stagger under ~500 ms unless the sequence is deliberately a wave.
- **Overlap beats.** The next beat can start while the previous spring is still
  settling; that tail is what makes cuts feel musical instead of mechanical.
- **Hold.** Give each beat at least ~1.5× its perceptual duration before the
  next thing moves. Reading time is not animation time; the audience needs the
  settle.
- **Counter-motion.** If the hero moves right, ambient layers can drift left at
  20–30 % of the speed. It adds depth without competing.
- **Hint direction.** Intermediate frames should telegraph where things are
  going, not merely interpolate blindly.

## 5. Restraint and rhythm

Apple product films are mostly still: a black or white stage, one object or one
line at a time, slow push-ins, match cuts, long holds, and almost no showy
transitions. The motion is a camera and a hand, not a fireworks show.

Feedback animations should be brief and precise. In apps, avoid animating
frequent interactions at all; in film, avoid animating every word.

## 6. Typography

- One family, hierarchy from **weight + size + leading as a set**. SF Pro is the
  native choice; on Linux or in web code use `system-ui` with a licensed SF Pro
  if present, otherwise a close grotesk such as Inter.
- **Tracking is size-specific and font-specific.** For SF Pro, follow the HIG
  curve, which is U-shaped (1/1000 em): +41 at 6 pt, 0 at 12 pt, −26 at 17 pt,
  −23 at 20 pt, +3 at 24 pt, +12 at 34 pt, 0 at 80 pt. The most negative values
  sit at reading sizes, not display sizes. For very large film titles, test
  −0.01 to −0.03 em and judge on screen. For non-SF fonts, large display text
  usually wants negative tracking while small text may need positive.
- **Leading is inversely related to size.** Tight on big headings (≈1.0–1.1),
  comfortable on body (≈1.4–1.6).
- **Reveal type as lines or words, not letter confetti.** Mask the line and
  slide it out from under its own clip; keep the baseline fixed.
- Align optically: round letters overshoot the baseline; punctuation hangs.
- Respect Dynamic Type when the output is a real UI.

## 7. Materials and depth

- Translucency is a functional layer: it brings hierarchy without stealing
  focus. Approximate with `backdrop-filter: blur()` plus a semi-transparent
  background.
- **Never stack a light translucent surface on another.** Legibility collapses.
- **Bigger surface = thicker material:** stronger blur and a deeper shadow than
  a small chip.
- One light source. A bright top edge reads as light catching the material.
- Dim to focus a modal task; offset without a scrim for a parallel panel.
- **Materialise, don't just fade:** animate blur radius and scale together so
  the surface arrives as a material.

## 8. Colour

Apple's web palette is a useful, restrained starting point:

| role | value |
| --- | --- |
| stage dark | `#000000` |
| ink on light | `#1d1d1f` |
| off-white | `#f5f5f7` |
| secondary grey | `#86868b` |
| accent blue | `#0071e3` |

Keep the stage monochrome and let one accent carry meaning. Gradients should be
felt, not noticed. Text contrast ≥ 4.5:1.

## 9. Sound

Three rules from Apple's audio-haptic guidance: **causality** (it must be
obvious what caused the sound), **harmony** (sound and visual fire on the same
frame), **utility** (reserve it for meaningful moments). A whoosh with no visual
cause, or a click that lands two frames late, destroys the illusion.

## 10. Accessibility and comfort

- **Reduce Motion** does not mean "no feedback": replace slides, springs and
  parallax with short cross-fades or static state changes. Drop overshoot. Keep
  information-carrying opacity/colour changes.
- Avoid sustained oscillations near **0.2 Hz** (one cycle per 5 s); people are
  especially sensitive to that frequency.
- Large moving objects should be semi-transparent while travelling, and big
  surfaces can fade out during a long reposition and back in when settled.
- Keep motion out of the periphery of an immersive view; never make motion the
  only carrier of information. Provide captions.

## 11. The Apple film grammar

Five shot archetypes cover most of a launch film. Pick one per beat; do not
blend them.

| Shot | Length | What happens | What must not happen |
| --- | --- | --- | --- |
| Ignition | 1.5–3 s | black stage; one hairline, edge light or product silhouette; ambient bloom | text, logo, or a full product yet |
| Type card | 2–4 s | one line masks up; tagline 8–12 frames later; long hold | two competing lines, tracking tricks |
| Product hero | 3–5 s | object enters, slow push or ≤ 7° rotation, settles | bounce, spin, or a second object |
| UI / proof detail | 2–4 s | crop of the interface or one number; counter or chart draw; small caption | a full dashboard, five stats |
| End card | 2–3 s | lockup + one availability line; fade to black | a new claim, a CTA stack |

Cut grammar: cut on meaning or on a sound hit, never because a clip ran out.
Match-cut shapes across beats (a line becomes a baseline, a circle becomes an
icon). Keep the audio bed continuous across cuts; let the visual cut land on a
beat. A hard cut between two same-coloured stages can replace a transition
entirely.

## 12. The review test

Play the piece at 25 % speed, frame by frame. Then ask:

1. Can I name the intent of every beat?
2. Does anything move that communicates nothing?
3. Does anything appear or disappear without a continuous path?
4. Does any spring overshoot when nothing physically arrived?
5. Is there a still frame I remember? If not, it is noise.
6. Would it survive silently (no music)? Would it survive with Reduce Motion?

## 13. Measured rhythm in Apple's own films

A 14-film sample from Apple's official YouTube channel measures ~19 cuts/min,
a median shot of ~2.2 s, ~39 % completely static frames, hero holds of 5–8 s,
and a dark stage more often than a light one (about 2:1). The full table,
method, colour/motion profiles and the reasons behind them are in
`apple-edit-anatomy.md`.

Use these as a sanity check, not a target to hit: if your piece cuts three
times faster than Apple's and nothing is ever still, it will read as a
different genre.

## 14. Going deeper

- Apple HIG, *Motion*: `developer.apple.com/design/human-interface-guidelines/motion`
- *Designing Fluid Interfaces* (WWDC18) and *Animate with springs* (WWDC23) on
  Apple's developer video site.
- The `apple-design` skill in this workspace distils the same talks for web UI.
- Official Remotion skills (`remotion-dev/skills`) for API mechanics; official
  GSAP skills (`greensock/gsap-skills`) for timeline and stagger patterns when
  the renderer is web rather than Remotion.
- `LottieFiles/motion-design-skill` for general choreography tables (three
  pillars, 1/3 rules, stagger budgets) that apply to any motion engine.
