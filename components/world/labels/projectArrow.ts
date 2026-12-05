import type { Camera } from "three";
import { overlayKey, overlayNodes } from "@/lib/overlay";
import { guideWanted, stepGuide } from "@/lib/throne-guide";
import { STATIONS, THRONE_ARROW } from "@/lib/world-config";
import { setFade, setStyle, toScreen, type Size } from "./screen";

const throne = STATIONS.find(({ id }) => id === "throne");
const [tx, ty, tz] = throne?.position ?? [0, 0, 0];

export interface ArrowState {
  level: number;
}

export function projectArrow(
  camera: Camera,
  size: Size,
  arrow: ArrowState,
  delta: number,
) {
  const node = overlayNodes.get(overlayKey.throneArrow);
  if (!node) return;
  const spots = THRONE_ARROW.heights.map((height) =>
    toScreen(camera, size, tx, ty + height, tz),
  );
  const seen = spots.some(({ inView }) => inView);
  arrow.level = stepGuide(arrow.level, !seen && guideWanted(), delta);
  setFade(node, arrow.level);
  const [at] = spots;
  // While it fades out in view, it stays where it was.
  if (seen || !at) return;

  // Screen direction from the middle; y grows downwards.
  const dx = at.view.x;
  // Behind the camera there is no "up": send it along the bottom half.
  const dy = at.inFront ? -at.view.y : Math.abs(at.view.y) + 1;
  const reachX = size.width / 2 - THRONE_ARROW.inset;
  const reachY = size.height / 2 - THRONE_ARROW.inset;
  const stretch = Math.min(
    reachX / Math.max(Math.abs(dx), 1e-3),
    reachY / Math.max(Math.abs(dy), 1e-3),
  );
  const x = size.width / 2 + dx * stretch;
  const y = size.height / 2 + dy * stretch;
  const turn = Math.atan2(dx, -dy);
  setStyle(
    node,
    "transform",
    `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${turn.toFixed(3)}rad)`,
  );
}
