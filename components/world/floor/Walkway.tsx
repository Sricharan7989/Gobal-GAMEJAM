import { useAvenue } from "@/lib/avenue";
import { STONE_MODELS } from "@/lib/world-config";
import InstancedStone from "../stone/InstancedStone";

/** Scenery only: not walkable and not blocking, so it cannot jolt the player. */
export default function Walkway() {
  const { tiles } = useAvenue();

  return (
    <InstancedStone url={STONE_MODELS.tile} pieces={tiles} shadows={false} />
  );
}
