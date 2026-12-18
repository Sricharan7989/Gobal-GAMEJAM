import { buttonSizes } from "@/components/ui/Button";
import RegisterButton from "@/components/ui/RegisterButton";
import { classicCopy } from "@/lib/classic-copy";
import { event, hero, registerLink } from "@/lib/content";
import ArenaLink from "./ArenaLink";
import StatTiles from "./StatTiles";

export default function Hero() {
  return (
    <section id="home" className="classic-sky py-12 text-center sm:py-16 md:py-28">
      <div className="mx-auto flex max-w-site flex-col items-center px-4 sm:px-6">
        <p className="max-w-full rounded-lg border border-base bg-raised px-3 py-2 font-mono text-[0.65rem] tracking-[0.16em] text-accent uppercase sm:px-4 sm:text-xs sm:tracking-widest">
          {hero.eyebrow}
        </p>
        <h1 className="mt-5 max-w-5xl text-[clamp(2.25rem,10vw,6rem)] leading-[1.05] font-bold tracking-tight text-balance sm:mt-6">
          {event.name}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-balance sm:mt-5 sm:text-lg md:text-2xl">
          {hero.headline}
        </p>
        <p className="mt-3 max-w-2xl text-xs text-lo sm:text-sm md:text-base">
          {event.dates} · {event.venue}, {event.city}
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <div className="grid uppercase">
            <RegisterButton size="lg">{registerLink.label}</RegisterButton>
          </div>
          <ArenaLink
            className={`inline-flex items-center justify-center rounded-md border border-base font-semibold transition-colors hover:border-accent hover:bg-raised ${buttonSizes.lg}`}
          >
            {classicCopy.enterArena}
          </ArenaLink>
        </div>

        <StatTiles />
      </div>
    </section>
  );
}
