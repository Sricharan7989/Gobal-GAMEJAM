import { useEffect, useMemo } from "react";
import { BackSide, Color, ShaderMaterial } from "three";
import { useSceneColors } from "@/lib/scene-colors";
import { SKY } from "@/lib/world-config";

const vertexShader = /* glsl */ `
  varying vec3 vDirection;
  void main() {
    vDirection = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Lightest at the horizon band, deepening both upwards and downwards.
const fragmentShader = /* glsl */ `
  uniform vec3 zenith;
  uniform vec3 horizon;
  uniform float band;
  uniform float top;
  uniform float bottom;
  uniform float depth;
  varying vec3 vDirection;
  void main() {
    float height = normalize(vDirection).y;
    float up = smoothstep(band, top, height);
    float down = (1.0 - smoothstep(bottom, band, height)) * depth;
    gl_FragColor = vec4(mix(horizon, zenith, max(up, down)), 1.0);
    #include <colorspace_fragment>
  }
`;

export default function SkyDome() {
  const zenith = useSceneColors((state) => state.skyZenith);
  const horizon = useSceneColors((state) => state.skyHorizon);

  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          zenith: { value: new Color(zenith) },
          horizon: { value: new Color(horizon) },
          band: { value: SKY.band },
          top: { value: SKY.top },
          bottom: { value: SKY.bottom },
          depth: { value: SKY.depth },
        },
        side: BackSide,
        depthWrite: false,
      }),
    [zenith, horizon],
  );
  useEffect(() => () => material.dispose(), [material]);

  return (
    // Drawn after the island, so it only shades the pixels left uncovered.
    <mesh material={material} renderOrder={1} raycast={() => null}>
      <sphereGeometry args={[SKY.radius, 32, 24]} />
    </mesh>
  );
}
