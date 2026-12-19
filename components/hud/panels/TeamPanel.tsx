import TeamCard from "@/components/ui/TeamCard";
import { team, teamSection } from "@/lib/content";

export default function TeamPanel() {
  return (
    <>
      <p className="text-center text-lo">{teamSection.subtitle}</p>
      <ul className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-3">
        {team.map((member) => (
          <li key={member.id} className="flex">
            <TeamCard member={member} />
          </li>
        ))}
      </ul>
      {!team.length && <p className="mt-6 text-center text-lo">IOTA is the student-driven projects club at IIIT Sri City, bringing this Global Game Jam gathering to campus.</p>}
    </>
  );
}
