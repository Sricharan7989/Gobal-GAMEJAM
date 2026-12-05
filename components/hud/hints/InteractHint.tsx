import { world } from "@/lib/content";
import Key from "./Key";

export default function InteractHint() {
  const [before, after] = world.interactHint.split("{key}");

  return (
    <p className="flex items-center gap-3 font-display text-lg font-semibold text-hi">
      {before}
      <Key label={world.interactKey} />
      {after}
    </p>
  );
}
