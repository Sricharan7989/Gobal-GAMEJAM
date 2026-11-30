import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RingGeometry, type Mesh, type MeshStandardMaterial } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import {
  COLORS,
  RING_SPIN_SPEED,
  STATION_FADE_LERP,
} from "@/lib/world-config";
import { smoothing } from "../movement";

const DASHES = 8;
const slice = (Math.PI * 2) / DASHES;
// Dashes rather than a full circle, so that the rotation can be seen.
const dashes = mergeGeometries(
  Array.from(
    { length: DASHES },
    (_, i) => new RingGeometry(0.9, 1, 8, 1, i * slice, slice * 0.65),
  ),
).rotateX(-Math.PI / 2);

interface StationRingProps {
  active: boolean;
  radius: number;
  y: number;
}

export default function StationRing({ active, radius, y }: StationRingProps) {
  const ring = useRef<Mesh<typeof dashes, MeshStandardMaterial>>(null);

  useFrame((_, delta) => {
    const mesh = ring.current;
    if (!mesh) return;
    const { material } = mesh;
    material.opacity +=
      ((active ? 0.9 : 0) - material.opacity) *
      smoothing(STATION_FADE_LERP, delta);
    mesh.visible = material.opacity > 0.01;
    mesh.rotation.y += RING_SPIN_SPEED * delta;
  });

  return (
    <mesh
      ref={ring}
      geometry={dashes}
      position={[0, y, 0]}
      scale={[radius, 1, radius]}
      visible={false}
      // Not part of the prop, so dev-mode clicks pass through it.
      raycast={() => null}
    >
      <meshStandardMaterial
        color={COLORS.accent}
        emissive={COLORS.accent}
        emissiveIntensity={1.5}
        transparent
        opacity={0}
        depthWrite={false}
      />
    </mesh>
  );
}
