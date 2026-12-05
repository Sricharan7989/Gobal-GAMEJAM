import type { BufferGeometry } from "three";
import { GATE, STONE_SIZES } from "@/lib/world-config";

const { leaf } = STONE_SIZES.gate;
const [hingeX, hingeZ] = leaf.hinge;

/** A copy of the iron with the open leaf swung clear of the way through. */
export function swingLeaf(source: BufferGeometry) {
  const geometry = source.clone();
  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const cos = Math.cos(GATE.leafSwing);
  const sin = Math.sin(GATE.leafSwing);

  for (let index = 0; index < position.count; index++) {
    const x = position.getX(index);
    const z = position.getZ(index);
    const inLeaf =
      x >= leaf.minX &&
      x <= leaf.maxX &&
      z >= leaf.minZ &&
      position.getY(index) <= leaf.maxY;
    if (!inLeaf) continue;
    const dx = x - hingeX;
    const dz = z - hingeZ;
    position.setX(index, hingeX + dx * cos - dz * sin);
    position.setZ(index, hingeZ + dx * sin + dz * cos);
    const nx = normal.getX(index);
    const nz = normal.getZ(index);
    normal.setX(index, nx * cos - nz * sin);
    normal.setZ(index, nx * sin + nz * cos);
  }
  geometry.computeBoundingSphere();
  return geometry;
}
