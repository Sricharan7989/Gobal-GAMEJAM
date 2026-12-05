import type { Sponsor } from "@/lib/types";
import SponsorLink from "./SponsorLink";

// One half of the track must be wider than the container, or the loop shows a
// gap. Raise this if there are very few partners.
const REPEATS_PER_HALF = 2;
const COPIES = REPEATS_PER_HALF * 2;

export default function SponsorMarquee({ sponsors }: { sponsors: Sponsor[] }) {
  return (
    <div data-marquee className="overflow-clip">
      {/* Padding on items, not gap, so -50% lands exactly on the second half. */}
      <ul className="marquee-track flex w-max motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4">
        {Array.from({ length: COPIES }, (_, copy) =>
          sponsors.map((sponsor) => (
            <li
              key={`${copy}-${sponsor.name}`}
              aria-hidden={copy > 0 || undefined}
              className={`w-64 shrink-0 px-2 ${copy > 0 ? "motion-reduce:hidden" : ""}`}
            >
              <SponsorLink
                sponsor={sponsor}
                duplicate={copy > 0}
                className="h-20 text-sm focus-visible:-outline-offset-2"
              />
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
