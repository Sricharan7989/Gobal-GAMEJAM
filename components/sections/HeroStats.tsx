import { Suspense, type ReactNode } from "react";
import { hero, prizePool } from "@/lib/content";
import { formatCount } from "@/lib/format";
import { loadStats } from "@/lib/stats";

interface CountProps {
  value: number;
  prefix?: string;
  suffix?: string;
  stat?: string;
}

// suppressHydrationWarning: the count-up may rewrite a streamed value
// before React has hydrated it.
function Count({ value, prefix, suffix, stat }: CountProps) {
  return (
    <span
      data-count
      data-stat={stat}
      data-value={value}
      data-prefix={prefix}
      data-suffix={suffix}
      suppressHydrationWarning
    >
      {formatCount(value, prefix, suffix)}
    </span>
  );
}

// Shown while loading and when the number is unknown.
const placeholder = (label: string) => (
  <>
    <span aria-hidden="true">–</span>
    <span className="sr-only">{label}</span>
  </>
);

async function SpotsLeft() {
  const spotsLeft = (await loadStats()).figures?.spotsLeft ?? null;
  if (spotsLeft === null) return placeholder(hero.statsUnavailable);
  return <Count value={spotsLeft} stat="spots" />;
}

async function Teams() {
  const teamsRegistered = (await loadStats()).figures?.teamsRegistered ?? null;
  if (teamsRegistered === null) return placeholder(hero.statsUnavailable);
  return <Count value={teamsRegistered} />;
}

// Only the values are suspended, so the tiles exist for the intro to animate.
const live = (value: ReactNode) => (
  <Suspense fallback={placeholder(hero.statsLoading)}>{value}</Suspense>
);

export default function HeroStats() {
  const { statLabels } = hero;
  const items = [
    { label: statLabels.spotsLeft, value: live(<SpotsLeft />) },
    { label: statLabels.teams, value: live(<Teams />) },
    {
      label: statLabels.prizePool,
      value: <Count value={prizePool} prefix="₹" />,
    },
    {
      label: statLabels.duration,
      value: <Count value={hero.durationHours} suffix={hero.durationSuffix} />,
    },
  ];

  return (
    <dl className="grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map(({ label, value }) => (
        <div
          key={label}
          data-hero="stat"
          data-reveal
          className="flex flex-col-reverse rounded-md border border-base bg-raised px-3 py-4"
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
