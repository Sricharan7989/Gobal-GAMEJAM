import { registerPanel as copy } from "@/lib/content";
import { formatDate } from "@/lib/format";
import type { RegistrationFigures } from "@/lib/live-stats";

/** Slots left, how full the event is, and when sign-ups close. */
export default function SlotMeter({
  figures,
}: {
  figures: RegistrationFigures;
}) {
  const { spotsLeft: left, spotsTotal: total, closesAt } = figures;
  // No bar or count without both numbers: an empty bar would read as zero.
  const known = left !== null && total !== null;
  const claimed = known
    ? Math.round(Math.min(Math.max(1 - left / total, 0), 1) * 100)
    : 0;

  return (
    <div role="status" className="w-full max-w-md">
      {known ? (
        <>
          <p className="font-display text-xl font-bold tabular-nums">
            {copy.slots
              .replace("{left}", String(left))
              .replace("{total}", String(total))}
          </p>
          <div
            role="progressbar"
            aria-label={copy.progressLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={claimed}
            className="mt-2 h-3 overflow-hidden rounded-full border border-base bg-base"
          >
            {/* An SVG width attribute, so no inline style is needed. */}
            <svg aria-hidden="true" className="block size-full">
              <rect
                width={`${claimed}%`}
                height="100%"
                className="fill-accent"
              />
            </svg>
          </div>
        </>
      ) : (
        <p className="text-sm text-lo">{copy.slotsUnavailable}</p>
      )}
      {closesAt && (
        <p className="mt-2 text-sm text-lo">
          {copy.closes}{" "}
          <time dateTime={closesAt} className="text-hi">
            {formatDate(closesAt)}
          </time>
        </p>
      )}
    </div>
  );
}
