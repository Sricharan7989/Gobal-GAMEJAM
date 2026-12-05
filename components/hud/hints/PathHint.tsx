import { world } from "@/lib/content";

/** Words only: the gold arrow in the world already points the way. */
export default function PathHint() {
  return (
    <p className="font-display text-lg font-semibold text-hi">
      {world.pathHint}
    </p>
  );
}
