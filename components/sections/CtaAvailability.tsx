import { cta } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { registrationStatusOf } from "@/lib/live-stats";
import { loadStats } from "@/lib/stats";

export async function CtaDescription() {
  const closed = registrationStatusOf(await loadStats()) === "closed";
  return closed ? cta.closedDescription : cta.description;
}

export default async function CtaAvailability() {
  const stats = await loadStats();
  const { spotsLeft, closesAt } = stats;

  // The button above already says registration is closed.
  if (registrationStatusOf(stats) === "closed") return null;
  if (spotsLeft === null && closesAt === null) return <p>{cta.unavailable}</p>;

  return (
    // Stacked on phones, where one line would break mid-date.
    <p className="flex flex-col sm:flex-row sm:gap-2">
      {spotsLeft !== null && (
        <span className="text-accent tabular-nums">
          {/* The count-up may rewrite this before React hydrates it. */}
          <span data-count data-value={spotsLeft} suppressHydrationWarning>
            {spotsLeft}
          </span>{" "}
          {cta.spotsLeft}
        </span>
      )}
      {spotsLeft !== null && closesAt !== null && (
        <span aria-hidden="true" className="hidden sm:inline">
          ·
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
