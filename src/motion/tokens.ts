import type { Transition } from 'motion/react';

// Motion tokens. Use these values everywhere, not new numbers.

export const DURATIONS = {
  fast: 0.15,
  base: 0.3,
  press: 0.1,
} as const;

// The one easing curve for the whole app.
export const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

// Springs. Bounce 0 for hover, press and open/close.
// Bounce 0.2 only when a drag is released.
export const SPRINGS: Record<'base' | 'drag', Transition> = {
  base: { type: 'spring', bounce: 0, duration: 0.3 },
  drag: { type: 'spring', bounce: 0.2, duration: 0.3 },
};

// Fade and small swaps that are not springs.
export const FADE: Transition = { duration: DURATIONS.base, ease: EASE_OUT };
export const SWAP: Transition = { duration: DURATIONS.fast, ease: EASE_OUT };
export const PRESS: Transition = { duration: DURATIONS.press, ease: 'easeOut' };

// Press scale for every tappable thing.
export const PRESS_SCALE = 0.97;
