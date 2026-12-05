import {
  Color,
  MeshLambertMaterial,
  MeshPhongMaterial,
  MeshStandardMaterial,
  type Object3D,
  type Plane,
} from "three";
import { PLATFORM_STONE, STONE_SELF_LIGHT, type Vec3 } from "@/lib/world-config";
import { modelParts, type ModelPart } from "../modelParts";

export interface StoneStyle {
  /** Brightness multiplier on the model's own colour. */
  shade?: number;
  /** Facets, for a model exported smooth. */
  flat?: boolean;
  /** A colour multiplied over the model's own. */
  tint?: string;
  /** Below 1 the stone picks up a shine. */
  roughness?: number;
  clip?: Plane[];
  /** Linear colour multipliers, by material name. */
  gains?: Partial<Record<string, Vec3>>;
}

function shineFor(roughness: number) {
  const { strength, shininess } = PLATFORM_STONE.sheen;
  const [dull, tight] = shininess;
  const gloss = 1 - roughness;
  return {
    specular: new Color().setScalar(gloss * strength),
    shininess: dull + gloss * (tight - dull),
  };
}

/**
 * Lambert copies of a model's materials: far cheaper per pixel under ten lights
 * than the standard ones, and closer to the trees. Normal maps are dropped.
 */
export function stoneParts(
  scene: Object3D,
  { shade = 1, flat = false, tint, roughness, clip, gains }: StoneStyle = {},
): ModelPart[] {
  return modelParts(scene).map((part) => {
    const source = part.material;
    if (!(source instanceof MeshStandardMaterial)) return part;
    const color = source.color.clone().multiplyScalar(shade);
    if (tint) color.multiply(new Color(tint));
    const gain = gains?.[source.name];
    if (gain) color.multiply(new Color(...gain));
    const glows = source.emissive.getHex() !== 0;
    const shared = {
      name: source.name,
      map: source.map,
      color,
      emissive: glows ? source.emissive : color,
      emissiveMap: glows ? source.emissiveMap : source.map,
      emissiveIntensity: glows ? source.emissiveIntensity : STONE_SELF_LIGHT,
      flatShading: flat,
      clippingPlanes: clip ?? null,
    };
    const material =
      roughness === undefined || roughness >= 1
        ? new MeshLambertMaterial(shared)
        : new MeshPhongMaterial({ ...shared, ...shineFor(roughness) });
    return { ...part, material };
  });
}

/** The main mass only; the rest is not worth a second draw for its shadow. */
export const castsShadow = ({ material }: ModelPart) =>
  material.name === "Stone_Dark";
