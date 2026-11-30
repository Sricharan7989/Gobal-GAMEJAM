import Experience from "@/components/world/Experience";
import { classicPath, event, world } from "@/lib/content";

export default function Home() {
  return (
    <main>
      <h1 className="sr-only">{event.name}</h1>
      {/* A full page load, so the WebGL context is torn down cleanly. */}
      <a
        href={classicPath}
        className="fixed top-4 right-4 z-50 rounded-md border border-base bg-raised px-4 py-3 text-sm font-medium text-lo hover:border-accent hover:text-hi"
      >
        {world.skipToClassic}
      </a>
      <Experience />
    </main>
  );
}
