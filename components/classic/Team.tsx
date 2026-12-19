import TeamRoster from "@/components/ui/TeamRoster";
import { team, teamSection } from "@/lib/content";
import Section from "./Section";

export default function Team() {
  const { eyebrow, title, subtitle } = teamSection;

  return (
    <Section id="team" eyebrow={eyebrow} title={title} subtitle={subtitle}>
      {team.length > 0 && <TeamRoster />}
      {!team.length && <p className="max-w-2xl text-lo">IOTA is the student-driven projects club at IIIT Sri City, bringing this Global Game Jam gathering to campus.</p>}
    </Section>
  );
}
