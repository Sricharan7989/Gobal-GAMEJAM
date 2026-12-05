import RegisterButton from "@/components/ui/RegisterButton";
import Experience from "@/components/world/Experience";
import { classicPath, event, hud, world } from "@/lib/content";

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
      {/* Outside the 3D tree: signing up never waits for the island. */}
      <div className="fixed right-4 bottom-4 z-50">
        <RegisterButton>{hud.register}</RegisterButton>
      </div>
      <Experience />
    </main>
  );
}
