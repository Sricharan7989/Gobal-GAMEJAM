import { event, sectionHeadings, sponsorTierLabels, sponsors } from "@/lib/content";
import type { Sponsor } from "@/lib/types";
import Section from "./Section";
import SponsorCard from "./SponsorCard";

const inTiers = (...tiers: Sponsor["tier"][]) =>
  sponsors.filter((sponsor) => tiers.includes(sponsor.tier));

const groups = [
  {
    label: sponsorTierLabels.title,
    members: inTiers("title"),
    list: "grid gap-4",
    card: "h-40 text-3xl",
    logo: { width: 320, height: 96 },
  },
  {
    label: sponsorTierLabels.gold,
    members: inTiers("gold"),
    list: "grid gap-4 sm:grid-cols-2",
    card: "h-28 text-xl",
    logo: { width: 220, height: 72 },
  },
  {
    label: `${sponsorTierLabels.silver} · ${sponsorTierLabels.partner}`,
    members: inTiers("silver", "partner"),
    list: "flex flex-wrap gap-3 *:grow *:basis-32",
    card: "h-20 text-sm",
    logo: { width: 140, height: 48 },
  },
];

export default function Sponsors() {
  return (
    <Section id="sponsors" {...sectionHeadings.sponsors}>
      {!sponsors.length ? <p className="max-w-2xl text-lo">Sponsor and partner details will be announced here. To discuss supporting the event, email <a className="text-accent underline" href={`mailto:${event.contactEmail}`}>{event.contactEmail}</a>.</p> : <div className="space-y-10">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-4 font-mono text-sm tracking-widest text-lo uppercase">
              {group.label}
            </h3>
            <ul className={group.list}>
              {group.members.map((sponsor) => (
                <li key={sponsor.name}>
                  <SponsorCard
                    sponsor={sponsor}
                    className={group.card}
                    logo={group.logo}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>}
    </Section>
  );
}
