import { useEffect, useState } from "react";
import { Html } from "@react-three/drei";
import type { Vec3 } from "@/lib/world-config";

interface WorldLabelProps {
  position: Vec3;
  text: string;
}

export default function WorldLabel({ position, text }: WorldLabelProps) {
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
      <span className="rounded-sm border border-base bg-raised px-2 py-1 font-mono text-xs whitespace-nowrap text-hi">
        {text}
      </span>
    </Html>
  );
}
