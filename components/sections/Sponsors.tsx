import SectionHeading from "@/components/ui/SectionHeading";
import { sectionHeadings, sponsorTierLabels, sponsors } from "@/lib/content";
import type { Sponsor } from "@/lib/types";

const byTier = (tier: Sponsor["tier"]) =>
  sponsors.filter((sponsor) => sponsor.tier === tier);

const titleSponsors = byTier("title");
const gridSponsors = [...byTier("gold"), ...byTier("silver")];
const partners = byTier("partner");

// Shows the name until real logo files exist at sponsor.logo.
function SponsorLink({
  sponsor,
  className,
}: {
  sponsor: Sponsor;
  className: string;
}) {
  return (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex flex-col items-center justify-center rounded-lg border border-base bg-raised p-4 text-center font-display font-bold text-lo hover:text-hi ${className}`}
    >
      {sponsor.name}
    </a>
  );
}

function TierLabel({ children }: { children: string }) {
  return (
    <h3 className="mt-10 mb-4 text-center font-mono text-sm uppercase tracking-widest text-lo">
      {children}
    </h3>
  );
}

export default function Sponsors() {
  return (
    <section id="sponsors" className="py-section lg:py-section-lg">
      <div className="mx-auto max-w-site px-6">
        <SectionHeading {...sectionHeadings.sponsors} align="center" />

        <TierLabel>{sponsorTierLabels.title}</TierLabel>
        {titleSponsors.map((sponsor) => (
          <SponsorLink
            key={sponsor.name}
            sponsor={sponsor}
            className="h-40 w-full text-3xl"
          />
        ))}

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

        <TierLabel>{sponsorTierLabels.partner}</TierLabel>
        <div className="overflow-hidden">
          <ul className="marquee-track flex gap-4">
            {partners.map((sponsor) => (
              <li key={sponsor.name} className="min-w-0 flex-1">
                <SponsorLink sponsor={sponsor} className="h-20 text-sm" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
