import { Trophy } from "lucide-react";
import { formatRupees } from "@/lib/format";
import type { Prize } from "@/lib/types";

// Source order is 1st, 2nd, 3rd; wide screens put the winner in the middle.
const podium = ["md:order-2", "md:order-1", "md:order-3"];

export default function PrizeCard(props: { prize: Prize; index: number }) {
  const { prize, index } = props;
  const frame = prize.highlight
    ? "accent-glow border-2 border-accent px-6 py-10 md:py-14"
    : "border-base p-6";

  return (
    <li
      className={`rounded-lg border bg-raised text-center ${podium[index] ?? ""} ${frame}`}
    >
      <Trophy
        aria-hidden="true"
        className={`mx-auto ${prize.highlight ? "size-12 text-accent" : "size-8 text-lo"}`}
      />
      <h3 className="mt-4 text-lg font-medium text-lo">{prize.rank}</h3>
      <p
        className={`mt-2 font-display font-bold tabular-nums ${prize.highlight ? "text-4xl text-accent sm:text-5xl md:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl"}`}
      >
        {formatRupees(prize.amount)}
      </p>
      <ul className="mt-6 space-y-2 border-t border-base pt-6 text-sm text-lo">
        {prize.perks.map((perk) => (
          <li key={perk}>{perk}</li>
        ))}
      </ul>
    </li>
  );
}
