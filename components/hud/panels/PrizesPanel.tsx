import { Trophy } from "lucide-react";
import Card from "@/components/ui/Card";
import { prizes, specialPrizes, specialPrizesLabel } from "@/lib/content";
import { formatRupees } from "@/lib/format";

export default function PrizesPanel() {
  return (
    <>
      {!prizes.length && <p className="text-center text-lo">Prize categories and awards will be announced by the organizers.</p>}
      <ol className="grid gap-3 sm:grid-cols-3">
        {prizes.map((prize) => (
          <li key={prize.rank} className="flex">
            <Card
              highlight={prize.highlight}
              className={`flex flex-1 flex-col items-center text-center ${prize.highlight ? "accent-glow" : ""}`}
            >
              <Trophy
                aria-hidden="true"
                className={`size-8 ${prize.highlight ? "text-accent" : "text-lo"}`}
              />
              <h3 className="mt-3 font-medium text-lo">{prize.rank}</h3>
              <p
                className={`mt-1 font-display text-2xl font-bold tabular-nums ${prize.highlight ? "text-accent" : ""}`}
              >
                {formatRupees(prize.amount)}
              </p>
              <ul className="mt-4 w-full space-y-1 border-t border-base pt-4 text-sm text-lo">
                {prize.perks.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
            </Card>
          </li>
        ))}
      </ol>

      {specialPrizes.length > 0 && <h3 className="mt-8 text-center font-mono text-sm tracking-widest text-lo uppercase">
        {specialPrizesLabel}
      </h3>}
      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
        {specialPrizes.map((prize) => (
          <li
            key={prize.rank}
            className="rounded-md border border-base px-3 py-3 text-center"
          >
            <p className="text-sm text-lo">{prize.rank}</p>
            <p className="font-display text-xl font-bold tabular-nums">
              {formatRupees(prize.amount)}
            </p>
            <p className="mt-1 text-xs text-lo">{prize.perks.join(" · ")}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
