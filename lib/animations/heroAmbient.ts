import gsap from "gsap";

/**
 * Button glow pulse and cursor parallax. Call inside gsap.matchMedia so the
 * tweens are reverted and the returned listener cleanup runs.
 */
export function addAmbient(q: gsap.utils.SelectorFunc) {
  // Delayed until the buttons have landed.
  gsap.to(q('[data-hero="pulse"]'), {
    opacity: 1,
    duration: 1.2,
    delay: 2,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });

  // Each target drifts opposite the cursor, up to `range` pixels.
  const movers = [
    { name: "headline", range: 8 },
    { name: "glow", range: 20 },
  ].map(({ name, range }) => {
    const [target] = q(`[data-parallax="${name}"]`);
    const vars = { duration: 0.6, ease: "power3" };
    return {
      range,
      x: gsap.quickTo(target, "x", vars),
      y: gsap.quickTo(target, "y", vars),
    };
  });

  const onMove = (event: MouseEvent) => {
    const dx = (event.clientX / window.innerWidth) * 2 - 1;
    const dy = (event.clientY / window.innerHeight) * 2 - 1;
    movers.forEach(({ range, x, y }) => {
      x(-dx * range);
      y(-dy * range);
    });
  };

  window.addEventListener("mousemove", onMove);
  return () => window.removeEventListener("mousemove", onMove);
}
