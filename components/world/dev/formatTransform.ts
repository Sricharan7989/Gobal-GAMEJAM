import type { Object3D } from "three";

// Adding 0 turns -0 into 0, so the line never reads "-0.00".
const fixed = (value: number) => (Math.round(value * 100) / 100 + 0).toFixed(2);

const triple = (x: number, y: number, z: number) =>
  `[${fixed(x)}, ${fixed(y)}, ${fixed(z)}]`;

export function formatTransform({ name, position, rotation, scale }: Object3D) {
  return [
    `${name}: position: ${triple(position.x, position.y, position.z)}`,
    `rotation: ${triple(rotation.x, rotation.y, rotation.z)}`,
    `scale: ${triple(scale.x, scale.y, scale.z)}`,
  ].join(", ");
}
