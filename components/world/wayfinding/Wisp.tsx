import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  type Group,
  type MeshBasicMaterial,
  type PointLight,
  type SpriteMaterial,
} from "three";
import { flicker } from "@/lib/flicker";
import { isReducedMotion } from "@/lib/reduced-motion";
import { useWorldStore } from "@/lib/store";
import { guideWanted, stepGuide } from "@/lib/throne-guide";
import { useTuning } from "@/lib/tuning";
import { LIGHT_COLORS, WISP } from "@/lib/world-config";
import { glowTexture } from "../fire/glowTexture";
import { flyWisp, newFlight } from "./wispFlight";
import WispTrail from "./WispTrail";

/** Leads the way to the throne, until it has been reached. */
export default function Wisp() {
  const body = useRef<Group>(null);
  const core = useRef<MeshBasicMaterial>(null);
  const halo = useRef<SpriteMaterial>(null);
  const light = useRef<PointLight>(null);
  const flight = useRef(newFlight());
  const level = useRef(0);

  useFrame(({ clock }, delta) => {
    if (!body.current || !core.current || !halo.current || !light.current) {
      return;
    }
    const hidden = level.current === 0;
    level.current = stepGuide(level.current, guideWanted(), delta);
    const { wispSize, wispAhead, wispSpeed, wispBob, wispGlow } =
      useTuning.getState();
    const { playerPosition, isMoving } = useWorldStore.getState();
    flyWisp(flight.current, {
      player: playerPosition,
      moving: isMoving,
      delta,
      ahead: wispAhead,
      speed: wispSpeed,
      bob: wispBob,
      snap: hidden,
      still: isReducedMotion(),
    });
    body.current.visible = level.current > 0;
    body.current.position.copy(flight.current.at);
    body.current.scale.setScalar(wispSize);
    // A will-o'-the-wisp is a flame too.
    const flame = flicker(WISP.seed, clock.elapsedTime);
    core.current.opacity = level.current;
    halo.current.opacity = Math.min(
      1,
      level.current * WISP.halo.opacity * wispGlow * flame,
    );
    // Dimmed, never hidden: a change in the light count recompiles shaders.
    light.current.position.copy(flight.current.at);
    light.current.intensity =
      WISP.light.intensity * wispGlow * level.current * flame;
  });

  return (
    <>
      <group ref={body} visible={false}>
        <mesh raycast={() => null}>
          {/* Half a unit, so the group's scale is the width across. */}
          <sphereGeometry args={[0.5, 16, 12]} />
          <meshBasicMaterial
            ref={core}
            color={LIGHT_COLORS.gold}
            transparent
            toneMapped={false}
            fog={false}
          />
        </mesh>
        <sprite scale={WISP.halo.size} raycast={() => null}>
          <spriteMaterial
            ref={halo}
            map={glowTexture}
            color={LIGHT_COLORS.gold}
            transparent
            depthWrite={false}
            blending={AdditiveBlending}
            fog={false}
          />
        </sprite>
      </group>
      <pointLight
        ref={light}
        color={LIGHT_COLORS.gold}
        distance={WISP.light.distance}
        intensity={0}
      />
      <WispTrail flight={flight} level={level} />
    </>
  );
}
