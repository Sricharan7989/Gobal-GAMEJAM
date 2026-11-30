import { useEffect, useState } from "react";
import { Html } from "@react-three/drei";
import { world } from "@/lib/content";
import type { Vec3 } from "@/lib/world-config";

interface StationLabelProps {
  position: Vec3;
  text: string;
  active: boolean;
}

export default function StationLabel({
  position,
  text,
  active,
}: StationLabelProps) {
  // drei's Html creates its own React root in an effect. Mounted straight away,
  // dev mode's double effect run races that root and can leave a label empty.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!ready) return null;

  return (
    <Html
      position={position}
      center
      // Keeps labels under page UI, and out of the way of orbit dragging.
      zIndexRange={[10, 0]}
      className="pointer-events-none"
    >
      <div
        aria-hidden={!active}
        className={`flex items-center gap-2 rounded-md border border-base bg-raised px-3 py-2 font-display text-sm font-semibold whitespace-nowrap text-hi transition duration-300 ${active ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
      >
        {text}
        <kbd className="rounded-sm border border-accent px-2 font-mono text-xs text-accent">
          {world.interactKey}
        </kbd>
      </div>
    </Html>
  );
}
