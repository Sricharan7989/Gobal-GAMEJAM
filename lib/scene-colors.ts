import { create } from "zustand";
import { SCENE_COLORS } from "./world-config";

export type SceneColorKey = keyof typeof SCENE_COLORS;
export type SceneColors = Record<SceneColorKey, string>;

/** One line here adds a picker: the dev panel and the log button read this. */
export const SCENE_COLOR_LABELS: SceneColors = {
  ground: "ground",
  groundPatch: "ground patches",
  stone: "stone",
  wood: "wood",
  foliage: "foliage",
  shadow: "shadow (ambient)",
  moonlight: "moonlight",
  rimLight: "rim light",
  skyZenith: "sky zenith",
  skyHorizon: "sky horizon",
  moon: "moon disc",
  platform: "throne platform",
};

/** Live scene colours. world-config.ts holds the defaults. */
export const useSceneColors = create<SceneColors>()(() => ({
  ...SCENE_COLORS,
}));
