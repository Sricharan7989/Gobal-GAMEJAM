import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  MeshLambertMaterial,
  MeshStandardMaterial,
  type Object3D,
} from "three";
import type { SceneColors } from "@/lib/scene-colors";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SCATTER_MODELS, STONE_SHADE } from "@/lib/world-config";
import { modelParts, nightParts, type Tints } from "../modelParts";

/** The triangles of `geometry` inside the cut circle, in one flat colour. */
function cutOut(geometry: BufferGeometry, material: MeshStandardMaterial) {
  const { x, z, radius } = SCATTER_MODELS.tree.cut;
  const source = geometry.index ? geometry.toNonIndexed() : geometry;
  const { position, normal } = source.attributes;
  const points: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];

  for (let i = 0; i < position.count; i += 3) {
    const corners = [i, i + 1, i + 2];
    const cx = corners.reduce((sum, v) => sum + position.getX(v), 0) / 3;
    const cz = corners.reduce((sum, v) => sum + position.getZ(v), 0) / 3;
    if (Math.hypot(cx - x, cz - z) > radius) continue;
    for (const v of corners) {
      points.push(position.getX(v) - x, position.getY(v), position.getZ(v) - z);
      normals.push(normal.getX(v), normal.getY(v), normal.getZ(v));
      colors.push(material.color.r, material.color.g, material.color.b);
    }
  }

  const result = new BufferGeometry();
  result.setAttribute("position", new Float32BufferAttribute(points, 3));
  result.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  result.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return result;
}

/** One pine, trunk and needles together, so all trees are one draw call. */
export function pineParts(scene: Object3D, tints: Tints) {
  const pieces = nightParts(modelParts(scene), 0, tints).flatMap(
    ({ geometry, material }) =>
      material instanceof MeshStandardMaterial
        ? [cutOut(geometry, material)]
        : [],
  );
  return {
    geometry: mergeGeometries(pieces),
    material: new MeshLambertMaterial({ vertexColors: true }),
  };
}

/**
 * The rock model without its texture: that is bright sandstone orange, which no
 * tint turns into night-time stone.
 */
export function rockParts(scene: Object3D, stone: SceneColors["stone"]) {
  const [part] = modelParts(scene);
  return {
    geometry: part.geometry,
    material: new MeshLambertMaterial({
      color: new Color(stone).multiplyScalar(STONE_SHADE.rock),
      flatShading: true,
    }),
  };
}
