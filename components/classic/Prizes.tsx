import {
  prizes,
  sectionHeadings,
  specialPrizes,
  specialPrizesLabel,
} from "@/lib/content";
import { formatRupees } from "@/lib/format";
import PrizeCard from "./PrizeCard";
import Section from "./Section";

export default function Prizes() {
  return (
    <Section id="prizes" {...sectionHeadings.prizes}>
      {!prizes.length && <p className="text-lo">Prize categories and awards will be announced by the organizers. Contact <a className="text-accent underline" href="mailto:iota@iiits.in">IOTA</a> with event questions.</p>}
      <ol className="grid gap-4 md:grid-cols-3 md:items-end">
        {prizes.map((prize, index) => (
          <PrizeCard key={prize.rank} prize={prize} index={index} />
        ))}
      </ol>

      {specialPrizes.length > 0 && <h3 className="mt-12 font-mono text-sm tracking-widest text-lo uppercase">
        {specialPrizesLabel}
      </h3>}
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {specialPrizes.map((prize) => (
          <li
            key={prize.rank}
            className="rounded-md border border-base bg-raised p-4"
          >
            <p className="text-sm text-lo">{prize.rank}</p>
            <p className="font-display text-xl font-bold tabular-nums">
              {formatRupees(prize.amount)}
            </p>
            <p className="mt-1 text-xs text-lo">{prize.perks.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
