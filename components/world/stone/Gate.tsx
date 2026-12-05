import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { MathUtils, Mesh, type Group } from "three";
import { gateX } from "@/lib/gate";
import { useWorldStore } from "@/lib/store";
import { useTuning } from "@/lib/tuning";
import {
  CAMERA_LOOK_HEIGHT,
  GATE,
  STONE_MODELS,
  STONE_SIZES,
} from "@/lib/world-config";
import { stoneParts } from "./stoneParts";
import { swingLeaf } from "./swingLeaf";

export default function Gate() {
  const group = useRef<Group>(null);
  const scale = useTuning((state) => state.gateScale);
  const { scene } = useGLTF(STONE_MODELS.gate);
  const parts = useMemo(
    () =>
      stoneParts(scene, { gains: GATE.stoneMatch }).map((part) => {
        // Set up front, so fading never recompiles a shader mid-walk.
        part.material.transparent = true;
        return part.material.name === "Iron"
          ? { ...part, geometry: swingLeaf(part.geometry) }
          : part;
      }),
    [scene],
  );
  useEffect(
    () => () => parts.forEach(({ material }) => material.dispose()),
    [parts],
  );

  // Fades when the camera is under it, or it stands between camera and player.
  useFrame(({ camera }, delta) => {
    const { distance, clearance, opacity, rate } = GATE.fade;
    const [, y, z] = useWorldStore.getState().playerPosition;
    const eye = camera.position;
    const along = (eye.z - GATE.z) / (eye.z - z || 1);
    const sight = MathUtils.lerp(eye.y, y + CAMERA_LOOK_HEIGHT, along);
    const top = STONE_SIZES.gate.height * scale + clearance;
    const between = eye.z > GATE.z && z < GATE.z && sight < top;
    const under = Math.abs(eye.z - GATE.z) < distance && eye.y < top;
    const target = between || under ? opacity : 1;
    for (const mesh of group.current?.children ?? []) {
      if (!(mesh instanceof Mesh)) continue;
      const { material } = mesh;
      material.opacity = MathUtils.damp(material.opacity, target, rate, delta);
      material.depthWrite = material.opacity > 0.99;
    }
  });

  return (
    <group ref={group} position={[gateX(scale), 0, GATE.z]} scale={scale}>
      {parts.map((part) => (
        <mesh
          key={part.geometry.uuid}
          geometry={part.geometry}
          material={part.material}
          castShadow={part.material.name === "Stone_Ashlar"}
          receiveShadow
        />
      ))}
    </group>
  );
}
