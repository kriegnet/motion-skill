---
name: motion
description: Use when creating or reviewing motion of any kind: UI animation, micro-interactions, transitions, loading and state changes, scroll effects, motion graphics and video (Remotion), kinetic typography, Lottie, GSAP, CSS or spring animation, or when choosing timing, easing, choreography, or Apple-style restraint.
---

# Motion

One entry point for motion work in any medium. It routes to the deep material
instead of repeating it.

**Core principle: motion is a conversation between you and the object, not a
prescription by the interface.** It exists to explain a change, carry
momentum, or make something feel alive; when it does none of those, remove it.

## Route by surface

| Surface | Mode | Read |
| --- | --- | --- |
| App UI, components, micro-interactions | Operate | this file + `references/motion-design/index.md` |
| Landing page, product film, launch | Persuade | this file + the Apple layer below |
| Explainer, data, docs animation | Read | `references/motion-design/reference/` |
| Portfolio, gallery, immersive | Experience | Apple layer, camera and holds |
| Remotion video | any | `references/remotion-recipes.tsx`, `examples/LaunchFilm.tsx` |
| Lottie, GSAP, CSS, Spring, Framer | any | this file + `references/motion-design/index.md` |

For real UI surfaces, pair this with the `impeccable` skill. For Remotion API
mechanics, pair it with `remotion-best-practices`.

## The 8-step checklist (every animation)

1. **Emotional target** — joy, calm, urgency, elegance?
2. **Motion personality** — playful, premium, corporate, energetic? Pick one
   per project.
3. **Primary property** — position, scale, rotation, opacity.
4. **Duration** — from the table below.
5. **Easing direction** — entrance decelerates, exit accelerates.
6. **Hero element** — what does the eye follow?
7. **Secondary + ambient layers** — richness without competition.
8. **1/3 rules** — distance and simultaneous elements.

## Universal rules

- **Three pillars:** emotional intent (what should they feel), visual
  narrative (setup → action → resolution), motion craft (physics, paths,
  secondary motion). A flat animation is missing layers.
- **Three layers:** primary (the action), secondary (shadow, icon shift),
  ambient (background life). No more than one third of elements in motion at
  once.
- **Duration** (UI): tooltip 80–120 ms, press/toggle 120–180 ms, icon
  150–250 ms, card 200–350 ms, modal 300–400 ms, page 400–600 ms, dramatic
  reveal 600–1200 ms. Distance scales duration; entrances run 30–50 % longer
  than exits.
- **Easing direction:** entrance = decelerate (ease-out), exit = accelerate
  (ease-in), on-screen = ease-in-out, looping ambient = sine.
- **Springs** for anything a user can touch or interrupt: they keep position
  and velocity continuous. Default to critical damping (no overshoot); add
  bounce only when the gesture carried momentum.
- **Continuity:** enter and exit along the same path; anchor motion to its
  source; animate from the current on-screen value, never from the target.
- **One hero per moment.** Stagger supporting elements; total stagger stays
  short (micro 20–40 ms, standard 50–100 ms, dramatic 100–200 ms).
- **Never:** linear easing for spatial movement (only spinners and progress),
  opacity-only for an important state change, or more than one third of the
  screen travelled without an intermediate keyframe.
- **Reduced motion is not no motion:** replace slides, springs and parallax
  with short cross-fades or static state changes; keep the information.

## The Apple layer

When the brief is Apple-style (or the output is a Remotion film), add:

- **One idea per beat, one hero per frame, one physical model per piece.**
- **Springs from two parameters**, not ad-hoc damping:

```
mass = 1
stiffness = (2π / duration)²
damping = 4π(1 − bounce) / duration        (bounce ≥ 0)
        = 4π / (duration × (1 + bounce))   (bounce < 0)
```

- **Restraint:** most of the frame is still. Measured from 14 Apple films:
  ~19 cuts/min, ~39 % fully static frames, median shot ~2.2 s, hero holds of
  5–8 s. A piece cutting three times faster is a different genre.
- **Stage follows the object** (dark or light, held for the film), **the
  product is the colour**, and type is one family revealed by masked lines at
  a fixed baseline.
- **Hide the mechanism, keep the material real, let the viewer be the camera.**

Depth: `references/apple-motion-language.md` (principles, springs,
typography, materials, accessibility) and `references/apple-edit-anatomy.md`
(measured rhythm of 14 films, why Apple chooses it, edit recipe).

## Remotion in practice

- Drive everything from `useCurrentFrame()` + `spring()` / `interpolate()`;
  never CSS transitions or keyframes.
- Clamp every interpolation (`extrapolateLeft/Right: 'clamp'`).
- Keep `useCurrentFrame()` in the smallest leaf that needs it.
- Express timings as seconds × `fps`, never magic frame numbers.
- Load fonts explicitly (Inter via `@remotion/google-fonts` is the free SF
  stand-in); `-apple-system` does not exist on a Linux render.
- Add a `reducedMotion` prop with a cross-fade variant and register it in
  `defaultProps`.
- Put audio on the same frame as its visual cause.
- Start from `examples/LaunchFilm.tsx`; copy patterns from
  `references/remotion-recipes.tsx`.

## Verification

- [ ] Every animation has a stated intent and one hero.
- [ ] Duration and easing match the element type and direction.
- [ ] At most a third of the elements move at once; stagger is budgeted.
- [ ] Springs are used where interaction or interruption is possible.
- [ ] Entrances and exits have continuous paths; nothing teleports.
- [ ] Bounce appears only where something physically arrives.
- [ ] Text is legible, not clipped, and the font is loaded.
- [ ] One accent colour; text contrast ≥ 4.5:1.
- [ ] Reduced-motion variant works and keeps the information.
- [ ] No CSS transitions/keyframes in Remotion; all interpolations clamped.
- [ ] Played at 25 % and frame by frame: no jump, no accidental double move.
- [ ] The piece ends on a still frame that reads.

## Files

- `references/motion-design/index.md` — general motion design (timing,
  easing, choreography, personality, Disney principles, patterns). Its
  `director/`, `patterns/` and `reference/` folders hold the deep dives.
- `references/apple-motion-language.md` — Apple's motion principles, spring
  physics, typography, materials, accessibility.
- `references/apple-edit-anatomy.md` — measured anatomy of 14 Apple films and
  a practical edit recipe.
- `references/remotion-recipes.tsx` — copy-ready Remotion patterns.
- `examples/apple-spring.ts` — `appleSpringConfig()` / `useAppleSpring()`.
- `examples/LaunchFilm.tsx` — a complete 10 s Apple-style launch film.
