export default function HeroBackdrop() {
  return (
    // Layers are split so the intro, loop and scroll exit never share a property.
    <div
      aria-hidden="true"
      data-exit="grid"
      className="hero-grid pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        data-hero="grid"
        data-reveal
        className="hero-horizon absolute inset-x-0 bottom-0 h-3/5"
      >
        <div className="absolute -inset-x-1/2 bottom-0 h-[200%] origin-bottom overflow-hidden [transform:rotateX(60deg)]">
          <div
            data-hero="plane"
            className="hero-floor absolute inset-x-0 -top-12 bottom-0"
          />
        </div>
      </div>
    </div>
  );
}
