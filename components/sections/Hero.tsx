import { ArrowDown } from "lucide-react";
import Button from "@/components/ui/Button";
import RegisterButton from "@/components/ui/RegisterButton";
import InlineScript from "@/components/ui/InlineScript";
import { heroIntroScript } from "@/lib/animations/heroIntroScript";
import { event, hero } from "@/lib/content";
import HeroBackdrop from "./HeroBackdrop";
import HeroMotion from "./HeroMotion";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <>
      <InlineScript html={heroIntroScript} />
      <HeroMotion>
        <HeroBackdrop />
        <div className="mx-auto flex w-full max-w-site flex-1 flex-col items-center justify-center px-4 pt-16 text-center sm:px-6 sm:pt-20 md:pb-8 md:pt-24">
          <p
            data-hero="badge"
            data-reveal
            className="rounded-lg border border-base bg-raised px-4 py-2 font-mono text-xs uppercase tracking-widest text-accent"
          >
            {hero.eyebrow}
          </p>

          <div className="relative mt-6">
            <div
              aria-hidden="true"
              data-parallax="glow"
              className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
            >
              <div
                data-hero="glow"
                data-reveal
                className="hero-glow h-96 w-screen max-w-4xl shrink-0"
              />
            </div>
            <div data-exit="headline">
              <div data-parallax="headline">
                <h1
                  data-hero="headline"
                  data-reveal
                  className="max-w-5xl text-[clamp(2rem,8vw,6rem)] leading-[1.05] font-bold tracking-tight text-balance"
                >
                  {hero.headline}
                </h1>
              </div>
            </div>
          </div>

          <p data-hero="tagline" data-reveal className="mt-5 max-w-2xl text-base text-lo sm:mt-6 sm:text-lg">
            {hero.subheadline}
          </p>
          <p data-hero="meta" data-reveal className="mt-2 max-w-full text-xs text-lo sm:text-sm">
            {event.dates} · {event.city}
          </p>

          <div className="mt-7 flex w-full max-w-md flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row">
            {/* No glow behind the closed state. */}
            <div
              data-hero="button"
              data-reveal
              className="relative isolate grid [&:has([data-registration=closed])>[data-hero=pulse]]:hidden"
            >
              <span
                aria-hidden="true"
                data-hero="pulse"
                className="hero-pulse absolute inset-0 -z-10 rounded-md opacity-0"
              />
              <RegisterButton size="lg">{hero.primaryCta}</RegisterButton>
            </div>
            <div data-hero="button" data-reveal className="grid">
              <Button href="#tracks" variant="ghost" size="lg">
                {hero.secondaryCta}
              </Button>
            </div>
          </div>

          <div data-exit="stats" className="mt-6 flex w-full justify-center md:mt-12">
            <HeroStats />
          </div>
        </div>

        <a
          href="#about"
          data-hero="cue"
          data-reveal
          className="mx-auto mt-3 mb-4 flex flex-col items-center gap-1 rounded-sm font-mono text-xs uppercase tracking-widest text-lo hover:text-hi"
        >
          {hero.scrollCue}
          <span data-hero="arrow">
            <ArrowDown aria-hidden="true" className="size-4" />
          </span>
        </a>
      </HeroMotion>
    </>
  );
}
