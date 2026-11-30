import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  type Mesh,
  type MeshBasicMaterial,
  type PointLight,
} from "three";
import { useTuning } from "@/lib/tuning";
import {
  BEAM_LIGHT_DISTANCE,
  BEAM_LIGHT_INTENSITY,
  BEAM_LIGHT_POSITION,
  BEAM_RADIUS,
  BEAM_SPIN_SPEED,
  COLORS,
} from "@/lib/world-config";

// Unit height, base at the origin. Vertex brightness is the beam's shape: with
// additive blending, black is invisible, so it fades upward in soft streaks.
const shaft = new CylinderGeometry(
  BEAM_RADIUS * 0.6,
  BEAM_RADIUS,
  1,
  48,
  8,
  true,
).translate(0, 0.5, 0);
const { position } = shaft.attributes;
shaft.setAttribute(
  "color",
  new Float32BufferAttribute(
    Array.from({ length: position.count }, (_, i) => {
      const angle = Math.atan2(position.getZ(i), position.getX(i));
      const light = (1 - position.getY(i)) * (0.65 + 0.35 * Math.sin(angle * 6));
      return [light, light, light];
    }).flat(),
    3,
  ),
);

export default function ThroneBeam() {
  const beam = useRef<Mesh<CylinderGeometry, MeshBasicMaterial>>(null);
  const light = useRef<PointLight>(null);

  useFrame(({ clock }, delta) => {
    if (!beam.current || !light.current) return;
    const { beamHeight, beamOpacity, beamPulseSpeed } = useTuning.getState();
    const pulse = 0.8 + 0.2 * Math.sin(clock.elapsedTime * beamPulseSpeed);
    beam.current.scale.y = beamHeight;
    beam.current.rotation.y += BEAM_SPIN_SPEED * delta;
    beam.current.material.opacity = beamOpacity * pulse;
    light.current.intensity = BEAM_LIGHT_INTENSITY * pulse;
  });

  return (
    <>
      <mesh ref={beam} geometry={shaft} raycast={() => null}>
        <meshBasicMaterial
          color={COLORS.accent}
          vertexColors
          transparent
          blending={AdditiveBlending}
          side={DoubleSide}
          depthWrite={false}
          // Unfogged, so it reads as the goal from anywhere.
          fog={false}
        />
      </mesh>
      <pointLight
        ref={light}
        position={BEAM_LIGHT_POSITION}
        color={COLORS.accent}
        distance={BEAM_LIGHT_DISTANCE}
      />
    </>
  );
}
