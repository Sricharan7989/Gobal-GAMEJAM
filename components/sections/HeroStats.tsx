import { hero, prizes, specialPrizes } from "@/lib/content";
import { formatRupees } from "@/lib/format";
import { getStats } from "@/lib/mock-data";

const prizePool = [...prizes, ...specialPrizes].reduce(
  (total, prize) => total + prize.amount,
  0,
);

function Tiles({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-col-reverse rounded-md border border-base bg-raised px-3 py-4"
        >
          <dt className="mt-1 text-xs text-lo">{label}</dt>
          <dd className="font-display text-2xl font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function buildItems(spotsLeft: string, teams: string) {
  const { statLabels } = hero;
  return [
    { label: statLabels.spotsLeft, value: spotsLeft },
    { label: statLabels.teams, value: teams },
    { label: statLabels.prizePool, value: formatRupees(prizePool) },
    { label: statLabels.duration, value: hero.duration },
  ];
}

export async function HeroStats() {
  const stats = await getStats();
  return (
    <Tiles
      items={buildItems(
        String(stats.spotsLeft),
        String(stats.teamsRegistered),
      )}
    />
  );
}

export function HeroStatsFallback() {
  return (
    <div aria-busy="true" aria-label={hero.statsLoading} className="contents">
      <Tiles items={buildItems("–", "–")} />
    </div>
  );
}
