import { MathUtils, type Camera } from "three";
import { team } from "@/lib/content";
import { overlayKey, overlayNodes } from "@/lib/overlay";
import type { Placement } from "@/lib/props";
import { selectActiveMemberId, useWorldStore } from "@/lib/store";
import { GUARD, LABELS } from "@/lib/world-config";
import { setFade, setStyle, toScreen, type Size } from "./screen";

export function projectCrests(
  camera: Camera,
  size: Size,
  soldiers: Placement[],
  levels: number[],
  amount: number,
) {
  const activeId = selectActiveMemberId(useWorldStore.getState());
  const { margin } = LABELS;

  team.forEach(({ id }, index) => {
    const node = overlayNodes.get(overlayKey.member(id));
    const soldier = soldiers[index];
    if (!node || !soldier) return;
    const target = id === activeId ? 1 : 0;
    const level = MathUtils.lerp(levels[index] ?? 0, target, amount);
    levels[index] = level;
    setFade(node, level);
    if (level < 0.01) return;
    const { x: sx, z: sz } = soldier;
    const at = toScreen(camera, size, sx, GUARD.crestHeight, sz);
    const half = node.width / 2;
    const x = MathUtils.clamp(
      at.x,
      half + margin.side,
      size.width - half - margin.side,
    );
    const y = Math.max(at.y, node.height + margin.top);
    setStyle(
      node,
      "transform",
      `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`,
    );
  });
}
