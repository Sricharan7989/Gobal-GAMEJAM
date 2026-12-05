import { cta, registrationSoon } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { loadStats } from "@/lib/stats";

export async function CtaDescription() {
  const { status } = await loadStats();
  if (status === "coming_soon") return registrationSoon.line;
  return status === "closed" ? cta.closedDescription : cta.description;
}

export default async function CtaAvailability() {
  const { figures } = await loadStats();

  // Nothing to count unless sign-ups are open.
  if (!figures) return null;
  const { spotsLeft, closesAt } = figures;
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
