import TeamCard from "@/components/ui/TeamCard";
import { team } from "@/lib/content";

const groups = [
  { label: "Faculty mentor", members: team.slice(0, 1), layout: "max-w-sm grid-cols-1" },
  { label: "Core club leads", members: team.slice(1, 3), layout: "max-w-3xl grid-cols-2" },
  { label: "Event leads", members: team.slice(3), layout: "max-w-6xl grid-cols-2 sm:grid-cols-2 xl:grid-cols-4" },
];

export default function TeamRoster() {
  return (
    <div className="space-y-8">
      {groups.map(({ label, members, layout }) => members.length > 0 && (
        <div key={label}>
          <h3 className="mb-3 text-center font-mono text-xs font-semibold tracking-[0.18em] text-accent uppercase">
            {label}
          </h3>
          <ul className={`mx-auto grid w-full gap-4 ${layout}`}>
            {members.map((member) => (
              <li key={member.id} className="flex">
                <TeamCard member={member} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
