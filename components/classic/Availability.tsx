import { cta } from "@/lib/content";
import { formatDate } from "@/lib/format";
import type { RegistrationFigures } from "@/lib/live-stats";

export default function Availability({
  spotsLeft,
  closesAt,
}: RegistrationFigures) {
  return (
    <p className="mt-6 flex flex-col gap-1 text-sm text-lo sm:flex-row sm:gap-3">
      {spotsLeft === null && closesAt === null && cta.unavailable}
      {spotsLeft !== null && (
        <span className="text-accent tabular-nums">
          {spotsLeft} {cta.spotsLeft}
        </span>
      )}
      {closesAt !== null && (
        <span>
          {cta.closes} <time dateTime={closesAt}>{formatDate(closesAt)}</time>
        </span>
      )}
    </p>
  );
}
