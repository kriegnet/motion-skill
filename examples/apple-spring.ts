/**
 * Apple's Spring(duration:bounce:) for Remotion.
 *
 * Apple's WWDC23 model (mass = 1):
 *   stiffness = (2π / duration)²
 *   damping   = 4π(1 − bounce) / duration        when bounce ≥ 0
 *             = 4π / (duration × (1 + bounce))   when bounce < 0
 *
 * duration is perceptual, in seconds: it is the period of the spring's
 * natural oscillation, not its settling time. bounce 0 is critically damped
 * (no overshoot); 0.3 is clearly bouncy; negative is overdamped.
 *
 * Remotion's spring() takes the same physical parameters (mass, stiffness,
 * damping), so this config transfers directly.
 */
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

export type AppleSpringConfig = {
  mass: number;
  stiffness: number;
  damping: number;
  overshootClamping?: boolean;
};

export type AppleSpringOptions = {
  /** Perceptual duration in seconds. Must be > 0. */
  duration: number;
  /** -1…1. 0 = no bounce. Default 0. */
  bounce?: number;
  /** Default 1. Raise for heavier elements. */
  mass?: number;
  /** Clamp the output at the target value. Default false. */
  overshootClamping?: boolean;
};

/** Pure conversion: no React, no Remotion state. */
export const appleSpringConfig = ({
  duration,
  bounce = 0,
  mass = 1,
  overshootClamping = false,
}: AppleSpringOptions): AppleSpringConfig => {
  if (duration <= 0) {
    throw new Error(`duration must be > 0 (got ${duration})`);
  }
  if (bounce < -1 || bounce > 1) {
    throw new Error(`bounce must be in [-1, 1] (got ${bounce})`);
  }

  const stiffness = ((2 * Math.PI) / duration) ** 2 * mass;
  const damping =
    bounce >= 0
      ? (4 * Math.PI * (1 - bounce)) / duration
      : (4 * Math.PI) / (duration * (1 + bounce));

  return {mass, stiffness, damping, overshootClamping};
};

/**
 * Hook: the Apple spring for the current frame, from 0 to 1.
 * Use inside a <Sequence> to get a local frame.
 */
export const useAppleSpring = ({
  duration,
  bounce = 0,
  mass = 1,
  overshootClamping = false,
  from = 0,
  to = 1,
  delay = 0,
}: AppleSpringOptions & {
  from?: number;
  to?: number;
  /** Delay in frames, local to the sequence. */
  delay?: number;
}): number => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return spring({
    frame,
    fps,
    from,
    to,
    delay,
    config: appleSpringConfig({duration, bounce, mass, overshootClamping}),
  });
};
