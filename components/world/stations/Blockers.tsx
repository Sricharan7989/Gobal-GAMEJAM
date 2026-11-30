import type { BlockerSpec } from "@/lib/world-config";
import { blockerRef } from "../blockers";

/** Only the footprint matters, so the height is arbitrary. */
const HEIGHT = 2;

export default function Blockers({ specs }: { specs: BlockerSpec[] }) {
  return specs.map((spec, index) => (
    <mesh
      key={index}
      ref={blockerRef}
      position={[spec.x, HEIGHT / 2, spec.z]}
      rotation={[0, "yaw" in spec ? (spec.yaw ?? 0) : 0, 0]}
      userData={{ blocker: true, round: "radius" in spec }}
      visible={false}
    >
      {"radius" in spec ? (
        <cylinderGeometry args={[spec.radius, spec.radius, HEIGHT, 12]} />
      ) : (
        <boxGeometry args={[spec.width, HEIGHT, spec.depth]} />
      )}
    </mesh>
  ));
}
