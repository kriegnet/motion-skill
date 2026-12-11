/*
 * LaunchFilm.tsx
 * A 10-second Apple-style launch film for a fictional app, "Aurora".
 *
 * 30 fps · 1920×1080 · 300 frames
 *
 * Beat sheet
 * ──────────
 *  0.0 → 2.0 s   f 0–60     look    a hairline draws open, one blue point arrives
 *  1.6 → 6.0 s   f 48–180   name    "Aurora" masks up; tagline follows 10 frames later
 *  5.6 → 8.6 s   f 168–258  proof   a material card settles; the number counts to 3.2×
 *  8.2 → 10.0 s  f 246–300  end     lockup + "Available now."; fade to black
 *
 * One hero per beat, overlapping tails, no colour outside the stage and one
 * accent. Entrances are Apple springs; exits are shorter and do not reverse.
 */
import React from 'react';
import {
  AbsoluteFill,
  Composition,
  interpolate,
  Sequence,
  useCurrentFrame,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import {useAppleSpring} from './apple-spring';

const {fontFamily} = loadFont();

const FPS = 30;
const DURATION_IN_FRAMES = 10 * FPS;
const WIDTH = 1920;
const HEIGHT = 1080;

const INK = '#f5f5f7';
const MUTED = '#86868b';
const ACCENT = '#0071e3';

const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

export type LaunchFilmProps = {
  reducedMotion?: boolean;
};

/* ── Stage ────────────────────────────────────────────────────────────────
 * One monochrome stage for the whole piece. The glow is ambient, not a hero.
 */
const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{backgroundColor: '#000', color: INK, fontFamily}}>
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0) 62%)',
      }}
    />
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.6) 100%)',
      }}
    />
    {children}
  </AbsoluteFill>
);

/* ── Shared type ──────────────────────────────────────────────────────────
 * The Apple reveal: the line slides out from under its own clip.
 */
const MaskedLine: React.FC<{
  text: string;
  size: number;
  weight?: number;
  color?: string;
  tracking?: string;
  delay?: number;
  reducedMotion?: boolean;
}> = ({text, size, weight = 600, color = INK, tracking = '-0.03em', delay = 0, reducedMotion = false}) => {
  const progress = useAppleSpring({duration: 0.6, delay});

  return (
    <div style={{overflow: 'hidden', paddingBottom: size * 0.12}}>
      <div
        style={{
          fontSize: size,
          fontWeight: weight,
          lineHeight: 1.05,
          letterSpacing: tracking,
          color,
          opacity: reducedMotion ? progress : 1,
          translate: reducedMotion ? undefined : `0 ${(1 - progress) * 110}%`,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/* ── Beat 1 · look ─────────────────────────────────────────────────────── */
const Ignition: React.FC<{reducedMotion: boolean}> = ({reducedMotion}) => {
  const draw = useAppleSpring({duration: 0.9});
  const dot = useAppleSpring({duration: 0.4, delay: 10});

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div
        style={{
          width: reducedMotion ? 520 : draw * 520,
          height: 2,
          backgroundColor: INK,
          opacity: 0.9,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: ACCENT,
          opacity: dot,
          scale: reducedMotion ? 1 : dot,
        }}
      />
    </AbsoluteFill>
  );
};

/* ── Beat 2 · name ─────────────────────────────────────────────────────── */
const Name: React.FC<{duration: number; reducedMotion: boolean}> = ({
  duration,
  reducedMotion,
}) => {
  const frame = useCurrentFrame();
  const exit = interpolate(frame, [duration - 18, duration], [1, 0], CLAMP);

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        opacity: exit,
      }}
    >
      <MaskedLine text="Aurora" size={148} reducedMotion={reducedMotion} />
      <MaskedLine
        text="Light, reimagined."
        size={34}
        weight={400}
        color={MUTED}
        tracking="0.01em"
        delay={10}
        reducedMotion={reducedMotion}
      />
    </AbsoluteFill>
  );
};

/* ── Beat 3 · proof ────────────────────────────────────────────────────── */
const Proof: React.FC<{duration: number; reducedMotion: boolean}> = ({
  duration,
  reducedMotion,
}) => {
  const frame = useCurrentFrame();
  const card = useAppleSpring({duration: 0.6});
  const number = useAppleSpring({duration: 0.9, delay: 8});
  const exit = interpolate(frame, [duration - 16, duration], [1, 0], CLAMP);

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: exit}}>
      <div
        style={{
          width: 640,
          padding: 44,
          borderRadius: 30,
          background: 'rgba(255,255,255,0.09)',
          backdropFilter: `blur(${26 * card}px) saturate(180%)`,
          borderTop: '1px solid rgba(255,255,255,0.36)',
          boxShadow: `0 ${28 * card}px ${90 * card}px rgba(0,0,0,0.5)`,
          opacity: card,
          scale: reducedMotion ? 1 : 0.96 + card * 0.04,
        }}
      >
        <div style={{fontSize: 22, fontWeight: 500, color: MUTED, letterSpacing: '0.01em'}}>
          Scene rendering
        </div>
        <div
          style={{
            fontSize: 132,
            fontWeight: 600,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            marginTop: 8,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {(number * 3.2).toFixed(1)}×
        </div>
        <div style={{height: 1, backgroundColor: 'rgba(255,255,255,0.18)', margin: '26px 0'}} />
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 8, height: 8, borderRadius: '50%', backgroundColor: ACCENT}} />
          <div style={{fontSize: 24, fontWeight: 500, color: INK}}>faster than real time</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ── Beat 4 · end ─────────────────────────────────────────────────────── */
const EndCard: React.FC<{duration: number; reducedMotion: boolean}> = ({
  duration,
  reducedMotion,
}) => {
  const frame = useCurrentFrame();
  const mark = useAppleSpring({duration: 0.6});
  const line = useAppleSpring({duration: 0.6, delay: 6});
  const fade = interpolate(frame, [duration - 30, duration], [1, 0], CLAMP);

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        opacity: fade,
      }}
    >
      <div
        style={{
          fontSize: 46,
          fontWeight: 600,
          letterSpacing: '-0.03em',
          opacity: mark,
          translate: reducedMotion ? undefined : `0 ${(1 - mark) * 16}px`,
        }}
      >
        Aurora
      </div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 400,
          color: MUTED,
          letterSpacing: '0.01em',
          opacity: line,
        }}
      >
        Available now.
      </div>
    </AbsoluteFill>
  );
};

/* ── Film ─────────────────────────────────────────────────────────────── */
export const LaunchFilm: React.FC<LaunchFilmProps> = ({reducedMotion = false}) => {
  return (
    <Stage>
      <Sequence from={0} durationInFrames={60} name="Beat 1 · look">
        <Ignition reducedMotion={reducedMotion} />
      </Sequence>

      <Sequence from={48} durationInFrames={132} name="Beat 2 · name">
        <Name duration={132} reducedMotion={reducedMotion} />
      </Sequence>

      <Sequence from={168} durationInFrames={90} name="Beat 3 · proof">
        <Proof duration={90} reducedMotion={reducedMotion} />
      </Sequence>

      <Sequence from={246} durationInFrames={54} name="Beat 4 · end">
        <EndCard duration={54} reducedMotion={reducedMotion} />
      </Sequence>
    </Stage>
  );
};

/* ── Registration ─────────────────────────────────────────────────────── */
export const RemotionRoot: React.FC = () => (
  <Composition
    id="LaunchFilm"
    component={LaunchFilm}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
    defaultProps={{reducedMotion: false}}
  />
);
