import { useEffect, useMemo } from "react";
import { useLampLayout } from "@/lib/lantern-path";
import { STATIONS } from "@/lib/world-config";
import { lanternPoint } from "../lantern-path/lanternPoint";
import { useLanternTransform } from "../lantern-path/useLanternTransform";
import { groundGeometry } from "./groundGeometry";

/** What is seen. The player walks on a separate, much simpler mesh. */
export default function GroundSurface() {
  const lamps = useLampLayout();
  const transform = useLanternTransform();

  const geometry = useMemo(() => {
    const lanterns = lamps.map((lamp) => {
      const [x, , z] = lanternPoint(lamp, transform);
      return { x, z };
    });
    const throne = STATIONS.filter(({ id }) => id === "throne").map(
      ({ position: [x, , z] }) => ({ x, z: z + 4 }),
    );
    return groundGeometry([...lanterns, ...throne]);
  }, [lamps, transform]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} receiveShadow>
      {/* Lambert: it covers most of the screen, under ten lights. */}
      <meshLambertMaterial vertexColors />
    </mesh>
  );
}
