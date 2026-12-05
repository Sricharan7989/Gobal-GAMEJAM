import SectionHeading from "@/components/ui/SectionHeading";
import { sectionHeadings, sponsorTierLabels, sponsors } from "@/lib/content";
import type { Sponsor } from "@/lib/types";
import { SponsorsSection } from "./AnimatedSections";
import SponsorLink from "./SponsorLink";
import SponsorMarquee from "./SponsorMarquee";

const byTier = (tier: Sponsor["tier"]) =>
  sponsors.filter((sponsor) => sponsor.tier === tier);

const titleSponsors = byTier("title");
const gridSponsors = [...byTier("gold"), ...byTier("silver")];
const partners = byTier("partner");

function TierLabel({ children }: { children: string }) {
  return (
    <h3 className="mb-4 text-center font-mono text-sm uppercase tracking-widest text-lo">
      {children}
    </h3>
  );
}

export default function Sponsors() {
  return (
    <SponsorsSection id="sponsors" className="py-section lg:py-section-lg">
      <div className="mx-auto max-w-site px-6">
        <SectionHeading {...sectionHeadings.sponsors} align="center" />

        <div data-tier className="mt-10">
          <TierLabel>{sponsorTierLabels.title}</TierLabel>
          {titleSponsors.map((sponsor) => (
            <SponsorLink
              key={sponsor.name}
              sponsor={sponsor}
              className="h-40 w-full text-3xl"
            />
          ))}
        </div>

        <div data-tier className="mt-10">
          <TierLabel>
            {`${sponsorTierLabels.gold} · ${sponsorTierLabels.silver}`}
          </TierLabel>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {gridSponsors.map((sponsor) => (
              <li key={sponsor.name}>
                <SponsorLink sponsor={sponsor} className="h-28" />
              </li>
            ))}
          </ul>
        </div>

        <div data-tier className="mt-10">
          <TierLabel>{sponsorTierLabels.partner}</TierLabel>
          <SponsorMarquee sponsors={partners} />
        </div>
      </div>
    </SponsorsSection>
  );
}
