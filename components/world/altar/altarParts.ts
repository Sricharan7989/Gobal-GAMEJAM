import {
  BufferAttribute,
  MeshBasicMaterial,
  MeshLambertMaterial,
  type BufferGeometry,
  type Material,
  type Object3D,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ALTAR_MODEL } from "@/lib/world-config";
import type { ModelPart } from "../modelParts";
import { stoneParts } from "../stone/stoneParts";

export interface AltarPart {
  geometry: BufferGeometry;
  material: Material;
  flame: boolean;
}

/** One geometry for many plain materials, each kept as a vertex colour. */
function painted(parts: ModelPart[]) {
  return mergeGeometries(
    parts.map(({ geometry, material }) => {
      const copy = geometry.clone();
      const { r, g, b } =
        material instanceof MeshLambertMaterial
          ? material.color
          : { r: 1, g: 1, b: 1 };
      const count = copy.getAttribute("position").count;
      const colors = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) colors.set([r, g, b], i * 3);
      copy.setAttribute("color", new BufferAttribute(colors, 3));
      return copy;
    }),
  );
}

/**
 * The altar in three draws: its carved stone, everything else on it, and the
 * flames, which are unlit so an instance colour alone says how bright they burn.
 */
export function altarParts(scene: Object3D): AltarPart[] {
  const parts = stoneParts(scene);
  const isFlame = ({ material }: ModelPart) =>
    ALTAR_MODEL.flameMaterials.includes(material.name);
  const isStone = ({ material }: ModelPart) =>
    material.name === ALTAR_MODEL.stoneMaterial;

  const result: AltarPart[] = parts
    .filter(isStone)
    .map(({ geometry, material }) => ({ geometry, material, flame: false }));
  const trim = painted(parts.filter((p) => !isStone(p) && !isFlame(p)));
  const flames = painted(parts.filter(isFlame));
  if (trim) {
    const material = new MeshLambertMaterial({ vertexColors: true });
    result.push({ geometry: trim, material, flame: false });
  }
  if (flames) {
    const material = new MeshBasicMaterial({
      vertexColors: true,
      toneMapped: false,
    });
    result.push({ geometry: flames, material, flame: true });
  }
  return result;
}
