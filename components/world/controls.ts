import type { KeyboardControlsEntry } from "@react-three/drei";

export type Control =
  | "forward"
  | "back"
  | "left"
  | "right"
  | "run"
  | "yawLeft"
  | "yawRight";

export const KEY_MAP: KeyboardControlsEntry<Control>[] = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "back", keys: ["KeyS", "ArrowDown"] },
  { name: "left", keys: ["KeyA", "ArrowLeft"] },
  { name: "right", keys: ["KeyD", "ArrowRight"] },
  { name: "run", keys: ["ShiftLeft", "ShiftRight"] },
  // E is the interact key, so the camera turns on Z and C.
  { name: "yawLeft", keys: ["KeyZ"] },
  { name: "yawRight", keys: ["KeyC"] },
];
