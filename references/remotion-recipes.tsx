/*
 * Remotion recipes for Apple-style motion.
 * Copy the recipe you need; keep the spring tokens consistent across the piece.
 */
import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Audio} from '@remotion/media';
import {TransitionSeries, springTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {loadFont} from '@remotion/google-fonts/Inter';
import {appleSpringConfig, useAppleSpring} from '../examples/apple-spring';

const {fontFamily} = loadFont();

/* 1 ── Masked line reveal ──────────────────────────────────────────────────
 * The Apple way to reveal type: the line slides out from under its own clip.
 * Keep the baseline fixed; do not animate tracking while revealing.
 */
export const MaskedLine: React.FC<{text: string; delay?: number}> = ({
  text,
  delay = 0,
}) => {
  const progress = useAppleSpring({duration: 0.6, delay});

  return (
    <div style={{overflow: 'hidden', paddingBottom: '0.12em'}}>
      <div
        style={{
          fontFamily,
          translate: `0 ${(1 - progress) * 110}%`,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/* 2 ── Staggered group ────────────────────────────────────────────────────
 * Hero first, supporting elements 2–5 frames apart. Never all at once.
 */
export const StaggeredGroup: React.FC<{items: string[]}> = ({items}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
    {items.map((item, i) => (
      <MaskedLine key={item} text={item} delay={i * 3} />
    ))}
  </div>
);

/* 3 ── Hero entrance: paired properties, one physical model ───────────────
 * Position and opacity share the spring; scale uses perceptual scaling.
 */
export const HeroTitle: React.FC<{children: React.ReactNode}> = ({children}) => {
  const progress = useAppleSpring({duration: 0.7});

  return (
    <div
      style={{
        fontFamily,
        fontSize: 148,
        fontWeight: 600,
        letterSpacing: '-0.035em',
        lineHeight: 1.02,
        color: '#f5f5f7',
        opacity: progress,
        translate: `0 ${(1 - progress) * 44}px`,
        scale: interpolate(progress, [0, 1], [0.985, 1]),
      }}
    >
      {children}
    </div>
  );
};

/* 4 ── Number counter ────────────────────────────────────────────────────
 * A spring, not a linear ramp: the number decelerates like a physical dial.
 */
export const Counter: React.FC<{to: number; delay?: number; suffix?: string}> = ({
  to,
  delay = 0,
  suffix = '',
}) => {
  const progress = useAppleSpring({duration: 0.8, delay});

  return (
    <span style={{fontFamily, fontVariantNumeric: 'tabular-nums'}}>
      {(progress * to).toFixed(1)}
      {suffix}
    </span>
  );
};

/* 5 ── SVG draw-on ───────────────────────────────────────────────────────
 * pathLength={1} normalises the path so the dash math is length-independent.
 */
export const DrawnRing: React.FC<{size?: number}> = ({size = 220}) => {
  const progress = useAppleSpring({duration: 0.9});

  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke="#0071e3"
        strokeWidth="2"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - progress}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
    </svg>
  );
};

/* 6 ── Material card ─────────────────────────────────────────────────────
 * Bigger surface = thicker material: more blur, deeper shadow, bright top edge.
 */
export const MaterialCard: React.FC<{children: React.ReactNode}> = ({children}) => {
  const progress = useAppleSpring({duration: 0.6});

  return (
    <div
      style={{
        width: 720,
        padding: 48,
        borderRadius: 32,
        background: 'rgba(255,255,255,0.10)',
        backdropFilter: `blur(${24 * progress}px) saturate(180%)`,
        borderTop: '1px solid rgba(255,255,255,0.38)',
        boxShadow: `0 ${24 * progress}px ${80 * progress}px rgba(0,0,0,0.45)`,
        opacity: progress,
        scale: interpolate(progress, [0, 1], [0.96, 1]),
      }}
    >
      {children}
    </div>
  );
};

/* 7 ── Cut-based scenes ───────────────────────────────────────────────────
 * Use TransitionSeries only when the piece cuts. Spring timing, short overlap.
 */
export const CutFilm: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={2 * fps} name="Beat 1">
        <AbsoluteFill style={{backgroundColor: '#000'}} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({
          config: appleSpringConfig({duration: 0.5}),
          durationInFrames: Math.round(0.4 * fps),
        })}
      />
      <TransitionSeries.Sequence durationInFrames={3 * fps} name="Beat 2">
        <AbsoluteFill style={{backgroundColor: '#f5f5f7'}} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};

/* 8 ── Reduced motion ────────────────────────────────────────────────────
 * Same information, no vestibular motion: cross-fade, no translate/scale.
 */
export const useReveal = (reducedMotion: boolean, delay = 0): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const physical = useAppleSpring({duration: 0.6, delay});

  if (!reducedMotion) {
    return physical;
  }

  return interpolate(frame - delay, [0, Math.round(0.3 * fps)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

/* 9 ── Sound on the same frame as its cause ───────────────────────────────
 * A whoosh without a visual cause, or a click two frames late, breaks trust.
 */
export const Cue: React.FC<{at: number; src: string; volume?: number}> = ({
  at,
  src,
  volume = 0.6,
}) => (
  <Sequence from={at} name={`sfx · ${src}`}>
    <Audio src={staticFile(src)} volume={volume} />
  </Sequence>
);
