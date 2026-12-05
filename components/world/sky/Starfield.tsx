import { useLayoutEffect, useRef } from "react";
import { Stars } from "@react-three/drei";
import type { BufferAttribute, Points } from "three";
import { useTuning } from "@/lib/tuning";
import { STARS } from "@/lib/world-config";

/** drei's stars, which have no brightness setting of their own. */
export default function Starfield() {
  const points = useRef<Points>(null);
  const count = useTuning((state) => state.starCount);
  const brightness = useTuning((state) => state.starBrightness);

  useLayoutEffect(() => {
    // Additive and white, so their vertex colour is their brightness.
    const color = points.current?.geometry.getAttribute("color") as
      BufferAttribute | undefined;
    if (!color) return;
    color.array.fill(brightness);
    color.needsUpdate = true;
  }, [count, brightness]);

  return (
    // speed 0: drei twinkles every star in unison.
    <Stars ref={points} {...STARS} count={count} speed={0} fade />
  );
}
