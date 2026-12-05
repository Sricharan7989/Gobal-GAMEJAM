import { useRef, type RefObject } from "react";
import { Instance, Instances, type PositionMesh } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Color, Vector3 } from "three";
import { useTuning } from "@/lib/tuning";
import { LIGHT_COLORS, WISP } from "@/lib/world-config";
import type { Flight } from "./wispFlight";

const gold = new Color(LIGHT_COLORS.gold);
const { max, follow, size, taper, swirl, spin } = WISP.trail;
/** Radians between one mote's turn round the swirl and the next's. */
const STEP = 2.4;
const MOTES = Array.from({ length: max }, (_, index) => index);

/** Motes that chase one another after the wisp, shrinking and fading. */
export default function WispTrail({
  flight,
  level,
}: {
  flight: RefObject<Flight>;
  level: RefObject<number>;
}) {
  const motes = useRef<(PositionMesh | null)[]>([]);
  const spots = useRef(MOTES.map(() => new Vector3()));
  const shown = useRef(false);
  const length = useTuning((state) => state.wispTrail);

  useFrame(({ clock }, delta) => {
    const visible = level.current > 0;
    const { wispSize, wispGlow } = useTuning.getState();
    const amount = 1 - Math.exp(-follow * delta);
    spots.current.forEach((spot, index) => {
      const ahead = index ? spots.current[index - 1] : flight.current.at;
      if (visible && !shown.current) spot.copy(ahead);
      else spot.lerp(ahead, amount);
      const mote = motes.current[index];
      if (!mote) return;
      const fade = 1 - (index + 1) / (length + 1);
      const turn = clock.elapsedTime * spin + index * STEP;
      const out = swirl * (1 - fade);
      mote.position.set(
        spot.x + Math.cos(turn) * out,
        spot.y + Math.sin(turn * 0.7) * out,
        spot.z + Math.sin(turn) * out,
      );
      mote.scale.setScalar(
        visible ? (wispSize / 2) * size * (1 - taper * (1 - fade)) : 0,
      );
      mote.color.copy(gold).multiplyScalar(fade * level.current * wispGlow);
    });
    shown.current = visible;
  });

  return (
    <Instances key={length} limit={max} frustumCulled={false}>
      <sphereGeometry args={[1, 8, 6]} />
      <meshBasicMaterial
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
        fog={false}
      />
      {MOTES.slice(0, length).map((index) => (
        <Instance
          key={index}
          ref={(mote: PositionMesh | null) => {
            motes.current[index] = mote;
          }}
          scale={0}
        />
      ))}
    </Instances>
  );
}
