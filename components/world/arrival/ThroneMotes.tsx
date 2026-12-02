import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, type Points } from "three";
import { useArrival, type MoteStart } from "@/lib/arrival";
import { useTuning } from "@/lib/tuning";
import { MOTES } from "@/lib/world-config";
import { glowTexture } from "../lantern-path/glowTexture";
import { createMoteCloud } from "./moteCloud";

function Cloud({ count, start }: { count: number; start: MoteStart }) {
  const points = useRef<Points>(null);
  const cloud = useMemo(() => createMoteCloud(count, start), [count, start]);

  useFrame((_, delta) => {
    if (!points.current) return;
    cloud.step(Math.min(delta, 0.1));
    const { position, color } = points.current.geometry.attributes;
    position.needsUpdate = true;
    color.needsUpdate = true;
  });

  return (
    <points ref={points} frustumCulled={false} raycast={() => null}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[cloud.positions, 3]}
        />
        <bufferAttribute attach="attributes-color" args={[cloud.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={glowTexture}
        size={MOTES.size}
        vertexColors
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        fog={false}
      />
    </points>
  );
}

/** Gold motes over the throne platform, in a single draw call. */
export default function ThroneMotes() {
  const start = useArrival((state) => state.motes);
  const count = useTuning((state) => state.moteCount);
  if (!start || count === 0) return null;
  return <Cloud key={`${start} ${count}`} count={count} start={start} />;
}
