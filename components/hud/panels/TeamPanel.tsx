import TeamRoster from "@/components/ui/TeamRoster";
import { team, teamSection } from "@/lib/content";

export default function TeamPanel() {
  return (
    <>
      <p className="text-center text-lo">{teamSection.subtitle}</p>
      <div className="mt-6"><TeamRoster /></div>
      {!team.length && <p className="mt-6 text-center text-lo">IOTA is the student-driven projects club at IIIT Sri City, bringing this Global Game Jam gathering to campus.</p>}
    </>
  );
}
