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
    </Section>
  );
}
