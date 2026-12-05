import { MathUtils, type Camera, type Object3D } from "three";
import { isCinematic, useArrival } from "@/lib/arrival";
import type { Avenue } from "@/lib/avenue";
import { overlayKey, overlayNodes, type OverlayNode } from "@/lib/overlay";
import {
  selectActiveMemberId,
  useWorldStore,
} from "@/lib/store";
import { LABELS, STATION_IDS, type StationId } from "@/lib/world-config";
import { declutter, type Placed } from "./declutter";
import { locateStation } from "./locateStation";
import { setFade, setStyle, toScreen, type Size } from "./screen";

export interface Level {
  shown: number;
  mid: number;
  near: number;
  /** Eased vertical offset that keeps labels apart. */
  shift: number;
  x: number;
  y: number;
}

interface Frame {
  camera: Camera;
  size: Size;
  scene: Object3D;
  avenue: Avenue;
  levels: Map<StationId, Level>;
  /** How far to ease this frame: 1 snaps. */
  amount: number;
}

type Label = Placed & { node: OverlayNode; level: Level };

export function projectStations(frame: Frame) {
  const state = useWorldStore.getState();
  const { isSummitView } = useArrival.getState();
  const hidden = isCinematic();
  const { margin } = LABELS;
  // A banner of its own is up, so that label draws back to its rune.
  const covered = selectActiveMemberId(state) ? "avenue" : null;
  const visible: Label[] = [];

  for (const id of STATION_IDS) {
    const node = overlayNodes.get(overlayKey.station(id));
    const spot = locateStation(id, frame, state.playerPosition);
    if (!node || !spot) continue;
    const at = toScreen(frame.camera, frame.size, spot.x, spot.y, spot.z);
    // From the throne view, its own label would sit right over the crown.
    const off = hidden || (id === "throne" && isSummitView) || !at.inWidth;
    const active = state.activeStationId === id;
    const dim = state.visitedStationIds.includes(id) && !active;
    const detail = covered !== id;
    const level = frame.levels.get(id) ?? {
      shown: 0,
      mid: 0,
      near: 0,
      shift: 0,
      x: 0,
      y: 0,
    };
    const ease = (from: number, to: number) =>
      MathUtils.lerp(from, to, frame.amount);
    const shown = off ? 0 : dim ? LABELS.visitedOpacity : 1;
    level.shown = ease(level.shown, shown);
    level.mid = ease(level.mid, detail && spot.distance < LABELS.mid ? 1 : 0);
    level.near = ease(level.near, detail && spot.distance < LABELS.near ? 1 : 0);
    frame.levels.set(id, level);

    setFade(node, level.shown);
    setStyle(node, "--mid", level.mid.toFixed(2));
    setStyle(node, "--near", level.near.toFixed(2));
    // Behind or beside the camera it fades out where it last was.
    if (!at.inWidth) continue;
    const half = node.width / 2;
    level.x = MathUtils.clamp(
      at.x,
      half + margin.side,
      frame.size.width - half - margin.side,
    );
    // Tall things near the camera would push their label off the top.
    level.y = Math.max(at.y, node.height + margin.top);
    const { width, height } = node;
    const { distance } = spot;
    const { x, y, mid, near } = level;
    visible.push({ node, level, x, y, width, height, mid, near, distance });
  }

  for (const { label, shift } of declutter(visible, frame.size.width)) {
    const { node, level, x, y, distance } = label;
    level.shift = MathUtils.lerp(level.shift, shift, frame.amount);
    setStyle(
      node,
      "transform",
      `translate3d(${x.toFixed(1)}px, ${(y + level.shift).toFixed(1)}px, 0) translate(-50%, -100%)`,
    );
    // Nearer labels stack over farther ones.
    setStyle(node, "z-index", String(1000 - Math.round(distance * 10)));
  }
}
