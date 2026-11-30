import {
  Mesh,
  MeshStandardMaterial,
  SkinnedMesh,
  type BufferGeometry,
  type Material,
  type Object3D,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";

export interface ModelPart {
  /** Name of the first mesh in the part. */
  name: string;
  geometry: BufferGeometry;
  material: Material;
}

export const isSkinned = (scene: Object3D) => {
  let skinned = false;
  scene.traverse((object) => {
    if (object instanceof SkinnedMesh) skinned = true;
  });
  return skinned;
};

/** A private copy of a loaded scene, set up for shadows. */
export function cloneModel(scene: Object3D) {
  const skinned = isSkinned(scene);
  const copy = skinned ? clone(scene) : scene.clone();
  copy.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    object.castShadow = true;
    object.receiveShadow = true;
    // Skinned bounds do not follow the animation, so culling can be wrong.
    if (skinned) object.frustumCulled = false;
  });
  return copy;
}

interface MaterialGroup {
  name: string;
  material: Material;
  geometries: BufferGeometry[];
}

const cache = new WeakMap<Object3D, ModelPart[]>();

/**
 * A static model as one geometry per material, with node transforms baked in.
 * The throne arrives as 1,119 meshes; this makes it 3 draw calls.
 */
export function modelParts(scene: Object3D): ModelPart[] {
  const cached = cache.get(scene);
  if (cached) return cached;

  const groups = new Map<string, MaterialGroup>();
  const copy = scene.clone();
  copy.updateMatrixWorld(true);
  copy.traverse((object) => {
    if (!(object instanceof Mesh) || Array.isArray(object.material)) return;
    // Meshes that light up differently must not be merged together.
    const key = `${object.material.uuid} ${object.name.startsWith("post_lantern") ? object.name : ""}`;
    const group: MaterialGroup = groups.get(key) ?? {
      name: object.name,
      material: object.material,
      geometries: [],
    };
    group.geometries.push(
      object.geometry.clone().applyMatrix4(object.matrixWorld),
    );
    groups.set(key, group);
  });

  const parts = [...groups.values()].flatMap(
    ({ name, material, geometries }): ModelPart[] => {
      const geometry =
        geometries.length > 1 ? mergeGeometries(geometries) : geometries[0];
      // Merging fails if the meshes disagree on attributes; draw them singly.
      return geometry
        ? [{ name, material, geometry }]
        : geometries.map((single) => ({ name, material, geometry: single }));
    },
  );
  cache.set(scene, parts);
  return parts;
}

/**
 * These exports are slightly metallic, which with nothing to reflect only
 * darkens them. This also lets each glow faintly in its own colours.
 */
export function nightParts(parts: ModelPart[], selfLight: number) {
  return parts.map((part) => {
    if (!(part.material instanceof MeshStandardMaterial)) return part;
    const material = part.material.clone();
    material.metalness = 0;
    if (selfLight > 0) {
      material.emissive.copy(material.color);
      material.emissiveMap = material.map;
      material.emissiveIntensity = selfLight;
    }
    return { ...part, material };
  });
}
