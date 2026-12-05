let query: MediaQueryList | null = null;

/** Cheap enough to ask every frame, and follows the preference live. */
export function isReducedMotion() {
  query ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  return query.matches;
}
