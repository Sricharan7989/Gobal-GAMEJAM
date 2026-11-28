import { Suspense } from "react";
import { ArrowDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { event, hero, registerLink } from "@/lib/content";
import { HeroStats, HeroStatsFallback } from "./HeroStats";

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-svh flex-col">
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />

      <div className="mx-auto flex w-full max-w-site flex-1 flex-col items-center justify-center px-6 pt-20 text-center md:pb-8 md:pt-24">
        <p className="rounded-lg border border-base bg-raised px-4 py-2 font-mono text-xs uppercase tracking-widest text-accent">
          {hero.eyebrow}
        </p>
        <h1 className="mt-6 max-w-5xl text-5xl font-bold tracking-tight text-balance md:text-7xl xl:text-8xl">
          {hero.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-lo">{hero.subheadline}</p>
        <p className="mt-2 text-sm text-lo">
          {event.dates} · {event.city}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={registerLink.href} size="lg">
            {hero.primaryCta}
          </Button>
          <Button href="#tracks" variant="ghost" size="lg">
            {hero.secondaryCta}
          </Button>
        </div>
        <div className="mt-6 flex w-full justify-center md:mt-12">
          <Suspense fallback={<HeroStatsFallback />}>
            <HeroStats />
          </Suspense>
        </div>
      </div>

      <a
        href="#about"
        className="mx-auto mb-4 flex flex-col items-center gap-1 rounded-sm font-mono text-xs uppercase tracking-widest text-lo hover:text-hi"
      >
        {hero.scrollCue}
        <ArrowDown aria-hidden="true" className="size-4" />
      </a>
    </section>
  );
}
