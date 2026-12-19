import TeamCard from "@/components/ui/TeamCard";
import { team, teamSection } from "@/lib/content";
import Section from "./Section";

export default function Team() {
  const { eyebrow, title, subtitle } = teamSection;

  return (
    <Section id="team" eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member) => (
          <li key={member.id} className="flex">
            <TeamCard member={member} />
          </li>
        ))}
      </ul>
      {!team.length && <p className="max-w-2xl text-lo">IOTA is the student-driven projects club at IIIT Sri City, bringing this Global Game Jam gathering to campus.</p>}
    </Section>
  );
}
