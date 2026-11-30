import { registerPanel as copy } from "@/lib/content";
import { formatDate } from "@/lib/format";
import type { LiveStats } from "@/lib/live-stats";

/** Slots left, how full the event is, and when sign-ups close. */
export default function SlotMeter({ stats }: { stats: LiveStats | null }) {
  const left = stats?.spotsLeft ?? null;
  const total = stats?.spotsTotal ?? null;
  const closesAt = stats?.closesAt ?? null;
  const claimed =
    left !== null && total !== null && total > 0
      ? Math.round(Math.min(Math.max(1 - left / total, 0), 1) * 100)
      : null;
  const label = copy.slots
    .replace("{left}", String(left ?? copy.unknownCount))
    .replace("{total}", String(total ?? copy.unknownCount));
  const status =
    stats === null
      ? copy.slotsLoading
      : left === null || total === null
        ? copy.slotsUnavailable
        : null;

  return (
    <div role="status" className="w-full max-w-md">
      <p className="font-display text-xl font-bold tabular-nums">{label}</p>
      <div
        role="progressbar"
        aria-label={copy.progressLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={claimed ?? undefined}
        className="mt-2 h-3 overflow-hidden rounded-full border border-base bg-base"
      >
        {/* An SVG width attribute, so no inline style is needed. */}
        <svg aria-hidden="true" className="block size-full">
          <rect
            width={`${claimed ?? 0}%`}
            height="100%"
            className="fill-accent"
          />
        </svg>
      </div>
      {status && <p className="mt-2 text-sm text-lo">{status}</p>}
      <p className="mt-2 text-sm text-lo">
        {copy.closes}{" "}
        {closesAt ? (
          <time dateTime={closesAt} className="text-hi">
            {formatDate(closesAt)}
          </time>
        ) : (
          copy.closesUnknown
        )}
      </p>
    </div>
  );
}
