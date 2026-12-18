import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";

export default function TeamsPanel() {
  return (
    <div>
      <p className="max-w-xl leading-relaxed text-lo">
        See who is joining Global Game Jam 2027. The public directory shares team names and team sizes while keeping participant details private.
      </p>
      <Link
        href="/teams"
        className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 font-semibold text-on-accent transition-opacity hover:opacity-90"
      >
        <Users aria-hidden="true" className="size-4" />
        View all teams
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}
