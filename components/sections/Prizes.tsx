import { Trophy } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  prizes,
  sectionHeadings,
  specialPrizes,
  specialPrizesLabel,
} from "@/lib/content";
import { formatRupees } from "@/lib/format";
import { PrizesSection } from "./AnimatedSections";

// Indexed by rank: source order is 1st, 2nd, 3rd so mobile stacks correctly.
const podium = [
  "md:order-2 md:min-h-112",
  "md:order-1 md:min-h-96",
  "md:order-3 md:min-h-80",
];

// suppressHydrationWarning: the count-up may rewrite it before hydration.
function Amount({ value }: { value: number }) {
  return (
    <span data-count data-value={value} suppressHydrationWarning>
      {formatRupees(value)}
    </span>
  );
}

export default function Prizes() {
  return (
    <PrizesSection id="prizes" className="py-section lg:py-section-lg">
      <div className="mx-auto max-w-site px-6">
        <SectionHeading {...sectionHeadings.prizes} align="center" />
        {!prizes.length && <p className="mx-auto mt-8 max-w-2xl text-center text-lo">Prize categories and awards will be announced by the organizers. Contact <a className="text-accent underline" href="mailto:iota@iiits.in">IOTA</a> with event questions.</p>}

        <ol
          data-podium
          data-count-group
          className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3 md:items-end"
        >
          {prizes.map((prize, index) => (
            <li
              key={prize.rank}
              data-podium-step
              className={`flex flex-col ${podium[index]}`}
            >
              <Card
                highlight={prize.highlight}
                className="relative flex flex-1 flex-col items-center text-center"
              >
                {prize.highlight && (
                  <span
                    aria-hidden="true"
                    data-glow
                    className="accent-glow pointer-events-none absolute inset-0 rounded-lg opacity-0"
                  />
                )}
                <Trophy
                  aria-hidden="true"
                  className={`size-8 ${prize.highlight ? "text-accent" : "text-lo"}`}
                />
                <h3 className="mt-4 text-lg font-medium text-lo">
                  {prize.rank}
                </h3>
                <p className="mt-2 font-display text-4xl font-bold tabular-nums">
                  <Amount value={prize.amount} />
                </p>
                <ul className="mt-6 w-full space-y-2 border-t border-base pt-6 text-sm text-lo">
                  {prize.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ol>

        {specialPrizes.length > 0 && <h3 className="mt-12 text-center font-mono text-sm uppercase tracking-widest text-lo">
          {specialPrizesLabel}
        </h3>}
        <ul
          data-count-group
          className="mx-auto mt-4 grid max-w-5xl gap-3 sm:grid-cols-3"
        >
          {specialPrizes.map((prize) => (
            <li
              key={prize.rank}
              data-chip
              className="rounded-lg border border-base bg-raised px-4 py-3 text-center"
            >
              <p className="text-sm text-lo">{prize.rank}</p>
              <p className="font-display text-xl font-bold tabular-nums">
                <Amount value={prize.amount} />
              </p>
              <p className="mt-1 text-xs text-lo">{prize.perks.join(" · ")}</p>
            </li>
          ))}
        </ul>
      </div>
    </PrizesSection>
  );
}
