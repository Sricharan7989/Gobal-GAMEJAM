import { useMemo } from "react";
import { AdditiveBlending, MathUtils, Vector3 } from "three";
import { useSceneColors } from "@/lib/scene-colors";
import { useTuning } from "@/lib/tuning";
import { MOON_DISC, MOON_LIGHT_POSITION } from "@/lib/world-config";
import { glowTexture } from "../fire/glowTexture";
import { discTexture } from "./discTexture";

const [lightX, , lightZ] = MOON_LIGHT_POSITION;
/** Compass bearing of the moonlight. */
const bearing = Math.atan2(lightX, lightZ);

export default function Moon() {
  const color = useSceneColors((state) => state.moon);
  const size = useTuning((state) => state.moonSize);
  const elevation = useTuning((state) => state.moonElevation);

  const position = useMemo(
    () =>
      new Vector3().setFromSphericalCoords(
        MOON_DISC.distance,
        Math.PI / 2 - MathUtils.degToRad(elevation),
        bearing,
      ),
    [elevation],
  );

  return (
    <group position={position}>
      <sprite scale={size * MOON_DISC.haloScale} raycast={() => null}>
        <spriteMaterial
          map={glowTexture}
          color={color}
          opacity={MOON_DISC.haloOpacity}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
          fog={false}
        />
      </sprite>
      <sprite scale={size} raycast={() => null}>
        {/* Writes depth, so that no star shines through it. */}
        <spriteMaterial
          map={discTexture}
          color={color}
          transparent
          alphaTest={0.5}
          fog={false}
        />
      </sprite>
    </group>
  );
}
