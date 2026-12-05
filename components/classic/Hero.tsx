import { buttonSizes } from "@/components/ui/Button";
import RegisterButton from "@/components/ui/RegisterButton";
import { classicCopy } from "@/lib/classic-copy";
import { event, hero, registerLink } from "@/lib/content";
import StatTiles from "./StatTiles";

export default function Hero() {
  return (
    <section id="home" className="classic-sky py-16 text-center md:py-28">
      <div className="mx-auto flex max-w-site flex-col items-center px-4 sm:px-6">
        <p className="rounded-lg border border-base bg-raised px-4 py-2 font-mono text-xs tracking-widest text-accent uppercase">
          {hero.eyebrow}
        </p>
        <h1 className="mt-6 text-[clamp(2.5rem,1rem+7vw,6rem)] leading-[1.05] font-bold tracking-tight text-balance">
          {event.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-balance md:text-2xl">
          {hero.headline}
        </p>
        <p className="mt-3 text-sm text-lo md:text-base">
          {event.dates} · {event.venue}, {event.city}
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <div className="grid uppercase">
            <RegisterButton size="lg">{registerLink.label}</RegisterButton>
          </div>
          {/* A plain anchor: nothing 3D is fetched until the visitor asks. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className={`inline-flex items-center justify-center rounded-md border border-base font-semibold transition-colors hover:border-accent hover:bg-raised ${buttonSizes.lg}`}
          >
            {classicCopy.enterArena}
          </a>
        </div>

        <StatTiles />
      </div>
    </section>
  );
}
