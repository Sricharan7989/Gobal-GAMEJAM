import { useEffect, useMemo } from "react";
import { Instance, Instances, useGLTF } from "@react-three/drei";
import type { BufferGeometry, Material } from "three";
import { useScatter, type Scattered } from "@/lib/scatter";
import { SCATTER_MAX, SCATTER_MODELS } from "@/lib/world-config";
import Blockers from "../stations/Blockers";
import { useTints } from "../useTints";
import { pineParts, rockParts } from "./natureParts";

const { tree, rock } = SCATTER_MODELS;

function Kind({
  geometry,
  material,
  items,
  castShadow = false,
}: {
  geometry: BufferGeometry;
  material: Material;
  items: Scattered[];
  castShadow?: boolean;
}) {
  // Culling is off: bounds are computed before instances register.
  return (
    <Instances
      limit={SCATTER_MAX}
      geometry={geometry}
      material={material}
      castShadow={castShadow}
      receiveShadow
      frustumCulled={false}
    >
      {items.map(({ x, z, yaw, scale }, index) => (
        <Instance
          key={index}
          position={[x, 0, z]}
          rotation={[0, yaw, 0]}
          scale={scale}
        />
      ))}
    </Instances>
  );
}

export default function Scatter() {
  const { trees, rocks } = useScatter();
  const pineScene = useGLTF(tree.url).scene;
  const rockScene = useGLTF(rock.url).scene;
  const tints = useTints();
  const pine = useMemo(() => pineParts(pineScene, tints), [pineScene, tints]);
  const stone = useMemo(
    () => rockParts(rockScene, tints.stone),
    [rockScene, tints.stone],
  );
  // Recolouring in dev mode builds new ones; free the old.
  useEffect(
    () => () => {
      pine.geometry.dispose();
      pine.material.dispose();
    },
    [pine],
  );
  useEffect(() => () => stone.material.dispose(), [stone]);
  // Trunks only. Walking through a rock beats hitting an unseen wall.
  const trunks = useMemo(
    () =>
      trees.map(({ x, z, scale }) => ({
        x,
        z,
        radius: tree.blockerRadius * scale,
      })),
    [trees],
  );

  return (
    <>
      <Kind {...pine} items={trees} castShadow />
      <Kind {...stone} items={rocks} />
      <Blockers specs={trunks} />
    </>
  );
}

useGLTF.preload(tree.url);
useGLTF.preload(rock.url);
