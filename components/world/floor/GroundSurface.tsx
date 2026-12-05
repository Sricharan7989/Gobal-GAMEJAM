import { useEffect, useMemo } from "react";
import { useAltarBraziers } from "@/lib/altar";
import { useAvenue } from "@/lib/avenue";
import { SITE_BRAZIERS_PLACED } from "@/lib/monument";
import { useSceneColors } from "@/lib/scene-colors";
import { STATIONS } from "@/lib/world-config";
import { groundGeometry } from "./groundGeometry";

/** What is seen. The player walks on a separate, much simpler mesh. */
export default function GroundSurface() {
  const altar = useAltarBraziers();
  const { torches } = useAvenue();
  const ground = useSceneColors((state) => state.ground);
  const patch = useSceneColors((state) => state.groundPatch);

  const geometry = useMemo(() => {
    const throne = STATIONS.filter(({ id }) => id === "throne").map(
      ({ position: [x, , z] }) => ({ x, z: z + 4 }),
    );
    const fires = [...SITE_BRAZIERS_PLACED, ...altar].map(
      ({ position: [x, , z] }) => ({ x, z }),
    );
    const flames = torches.map(({ flame: [x, , z] }) => ({ x, z }));
    return groundGeometry([...fires, ...flames, ...throne], ground, patch);
  }, [altar, torches, ground, patch]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} receiveShadow>
      {/* Lambert: it covers most of the screen, under ten lights. */}
      <meshLambertMaterial vertexColors />
    </mesh>
  );
}
