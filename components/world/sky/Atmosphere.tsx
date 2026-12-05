import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { useSceneColors } from "@/lib/scene-colors";
import { FOG_FAR, FOG_NEAR } from "@/lib/world-config";
import Moon from "./Moon";
import SkyDome from "./SkyDome";
import Starfield from "./Starfield";

/** Fog and sky. The sky travels with the camera, so it never gets closer. */
export default function Atmosphere() {
  const sky = useRef<Group>(null);
  const horizon = useSceneColors((state) => state.skyHorizon);

  useFrame(({ camera }) => sky.current?.position.copy(camera.position));

  return (
    <>
      {/* The horizon colour, so the far rim melts into the sky. */}
      <fog attach="fog" args={[horizon, FOG_NEAR, FOG_FAR]} />
      <group ref={sky}>
        <SkyDome />
        <Starfield />
        <Moon />
      </group>
    </>
  );
}
