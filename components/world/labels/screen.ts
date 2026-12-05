import { Vector3, type Camera } from "three";
import type { OverlayNode } from "@/lib/overlay";

export interface Size {
  width: number;
  height: number;
}

const point = new Vector3();

/** A world point in canvas pixels, plus where it sits relative to the view. */
export function toScreen(
  camera: Camera,
  size: Size,
  x: number,
  y: number,
  z: number,
) {
  point.set(x, y, z).applyMatrix4(camera.matrixWorldInverse);
  // Camera space: x right, y up, and anything in front has negative z.
  const view = { x: point.x, y: point.y };
  const inFront = point.z < 0;
  point.applyMatrix4(camera.projectionMatrix);
  return {
    x: ((point.x + 1) / 2) * size.width,
    y: ((1 - point.y) / 2) * size.height,
    inFront,
    inWidth: inFront && Math.abs(point.x) <= 1,
    inView: inFront && Math.abs(point.x) <= 1 && Math.abs(point.y) <= 1,
    view,
  };
}

const written = new WeakMap<HTMLElement, Record<string, string>>();

/** Fully faded elements leave the compositor altogether. */
export function setFade(node: OverlayNode, level: number) {
  setStyle(node, "opacity", level.toFixed(2));
  setStyle(node, "visibility", level < 0.01 ? "hidden" : "visible");
}

/** Writes a style only when it changes, so idle labels cost nothing. */
export function setStyle(
  { element }: OverlayNode,
  name: string,
  value: string,
) {
  const last = written.get(element) ?? {};
  if (last[name] === value) return;
  last[name] = value;
  written.set(element, last);
  element.style.setProperty(name, value);
}
