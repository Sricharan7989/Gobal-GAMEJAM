import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Color, type PointsMaterial } from "three";
import { flicker } from "@/lib/flicker";
import { modelPoint, type Transform } from "@/lib/props";
import { ALTAR_CANDLES, ALTAR_MODEL, LIGHT_COLORS } from "@/lib/world-config";
import { glowTexture } from "../fire/glowTexture";

const gold = new Color(LIGHT_COLORS.gold);
const origin = { x: 0, z: 0, yaw: 0 };

/** A soft glow round both candles, in one draw call. */
export default function CandleHalos({ transform }: { transform: Transform }) {
  const material = useRef<PointsMaterial>(null);
  const spots = useMemo(
    () =>
      new Float32Array(
        ALTAR_MODEL.candles.flatMap((candle) =>
          modelPoint(origin, transform, candle),
        ),
      ),
    [transform],
  );

  useFrame(({ clock }) => {
    material.current?.color
      .copy(gold)
      .multiplyScalar(
        ALTAR_CANDLES.haloStrength * flicker(0, clock.elapsedTime),
      );
  });

  return (
    <points frustumCulled={false} raycast={() => null}>
      <bufferGeometry key={spots.join()}>
        <bufferAttribute attach="attributes-position" args={[spots, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={material}
        map={glowTexture}
        size={ALTAR_CANDLES.haloSize * transform.scale}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
        fog={false}
      />
    </points>
  );
}
