import { hero, prizePool } from "@/lib/content";
import { formatCount, formatRupees } from "@/lib/format";
import { loadStats } from "@/lib/stats";

const unknown = (
  <>
    <span aria-hidden="true">–</span>
    <span className="sr-only">{hero.statsUnavailable}</span>
  </>
);

const live = (value: number | null) =>
  value === null ? unknown : formatCount(value);

export default async function StatTiles() {
  const { spotsLeft, teamsRegistered } = await loadStats();
  const { statLabels } = hero;
  const tiles = [
    { label: statLabels.spotsLeft, value: live(spotsLeft) },
    { label: statLabels.teams, value: live(teamsRegistered) },
    { label: statLabels.prizePool, value: formatRupees(prizePool) },
    {
      label: statLabels.duration,
      value: formatCount(hero.durationHours, "", hero.durationSuffix),
    },
  ];

  return (
    <dl className="mt-12 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
      {tiles.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-col-reverse justify-end rounded-md border border-base bg-raised px-3 py-4"
        >
          <dt className="mt-1 text-xs text-lo">{label}</dt>
          <dd className="font-display text-2xl font-bold tabular-nums">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
