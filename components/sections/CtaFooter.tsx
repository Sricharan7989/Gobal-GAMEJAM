import { Suspense } from "react";
import Button from "@/components/ui/Button";
import { cta, registerLink } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { getStats } from "@/lib/mock-data";
import { CtaFooterMotion } from "./AnimatedSections";
import Footer from "./Footer";

async function Availability() {
  const stats = await getStats();

  if (!stats.registrationOpen) return <p>{cta.closed}</p>;

  return (
    <p>
      <span className="text-accent tabular-nums">
        {/* The count-up may rewrite this before React hydrates it. */}
        <span data-count data-value={stats.spotsLeft} suppressHydrationWarning>
          {stats.spotsLeft}
        </span>{" "}
        {cta.spotsLeft}
      </span>
      {" · "}
      {cta.closes}{" "}
      <time dateTime={stats.closesAt}>{formatDate(stats.closesAt)}</time>
    </p>
  );
}

export default function CtaFooter() {
  return (
    <CtaFooterMotion>
      <section id="cta" className="py-section lg:py-section-lg">
        <div className="mx-auto flex max-w-site flex-col items-center px-6 text-center">
          <h2
            data-cta-title
            className="max-w-4xl text-5xl font-bold tracking-tight text-balance md:text-7xl"
          >
            {cta.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-lo">{cta.description}</p>
          <div className="mt-10">
            <Button href={registerLink.href} size="lg">
              {cta.button}
            </Button>
          </div>
          <div data-availability className="mt-6 text-sm text-lo">
            <Suspense fallback={<p>{cta.statsLoading}</p>}>
              <Availability />
            </Suspense>
          </div>
        </div>
      </section>
      <Footer />
    </CtaFooterMotion>
  );
}
