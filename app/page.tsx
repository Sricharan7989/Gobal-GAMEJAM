import Link from "next/link";
import { Users } from "lucide-react";
import RegisterButton from "@/components/ui/RegisterButton";
import Experience from "@/components/world/Experience";
import { classicPath, event, hud, world } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <h1 className="sr-only">{event.name}</h1>
      <Link
        href={classicPath}
        className="fixed top-4 right-4 z-50 rounded-md border border-base bg-raised px-4 py-3 text-sm font-medium text-lo hover:border-accent hover:text-hi"
      >
        {world.skipToClassic}
      </Link>
      {/* Outside the 3D tree: signing up never waits for the island. */}
      <div className="fixed right-4 bottom-4 z-50">
        <RegisterButton>{hud.register}</RegisterButton>
      </div>
      <Link
        href="/teams"
        aria-label="Browse registered teams"
        className="fixed bottom-4 left-4 z-50 inline-flex min-h-11 items-center gap-2 rounded-md border border-accent bg-raised/95 px-4 py-3 text-sm font-semibold text-hi shadow-lg backdrop-blur transition-colors hover:bg-raised hover:text-accent"
      >
        <Users aria-hidden="true" className="size-4 text-accent" />
        {hud.teams}
      </Link>
      <Experience />
    </main>
  );
}
