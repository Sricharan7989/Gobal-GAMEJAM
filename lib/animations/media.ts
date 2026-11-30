import gsap from "gsap";

const QUERIES = {
  desktop: "(min-width: 768px)",
  mobile: "(max-width: 767.98px)",
  reduce: "(prefers-reduced-motion: reduce)",
  finePointer: "(hover: hover) and (pointer: fine)",
};

const MOBILE_SPEED = 0.6;

export interface Motion {
  isDesktop: boolean;
  /** Desktop width with a mouse: tilt and parallax are allowed. */
  hasCursor: boolean;
  /** Scales a duration, delay or stagger for the current screen. */
  time: (seconds: number) => number;
  /** Results of any extra queries passed to withMotion. */
  matches: Record<string, boolean>;
}

/**
 * The one matchMedia entry point. Under reduced motion `setup` never runs, so
 * the server-rendered final state stays: no hidden elements, transforms,
 * counters or loops. Switching the preference live reverts to that state.
 */
export function withMotion(
  setup: (motion: Motion) => void | (() => void),
  extra: Record<string, string> = {},
) {
  gsap.matchMedia().add({ ...QUERIES, ...extra }, (context) => {
    const matches: Record<string, boolean> = context.conditions ?? {};
    if (matches.reduce) return;
    const isDesktop = matches.desktop;
    return setup({
      isDesktop,
      hasCursor: isDesktop && matches.finePointer,
      time: (seconds) => (isDesktop ? seconds : seconds * MOBILE_SPEED),
      matches,
    });
  });
}

export const prefersReducedMotion = () =>
  window.matchMedia(QUERIES.reduce).matches;

/** For tweens fired by state changes: 0 under reduced motion. */
export function motionTime(seconds: number) {
  if (window.matchMedia(QUERIES.reduce).matches) return 0;
  const mobile = window.matchMedia(QUERIES.mobile).matches;
  return mobile ? seconds * MOBILE_SPEED : seconds;
}

export const isMobileScreen = () => window.matchMedia(QUERIES.mobile).matches;
