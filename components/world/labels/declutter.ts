import { MathUtils } from "three";
import { LABELS } from "@/lib/world-config";

export interface Placed {
  /** Bottom centre of the label's whole layout, in pixels. */
  x: number;
  y: number;
  width: number;
  height: number;
  mid: number;
  near: number;
  distance: number;
}

interface Box {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

const { rune, slide, detail, gap } = LABELS.box;
const { left, right } = LABELS.keepOut;

const hud = (screenWidth: number): Box[] => [
  { left: 0, right: left.width, top: 0, bottom: left.height },
  {
    left: screenWidth - right.width,
    right: screenWidth,
    top: 0,
    bottom: right.height,
  },
];

/** The part of a label that can be seen at its current tier. */
function visibleBox({ x, y, width, height, mid, near }: Placed): Box {
  const half = MathUtils.lerp(rune, width, mid) / 2;
  const top = y - height + (1 - mid) * slide;
  const named = MathUtils.lerp(y - detail, y, near);
  const bottom = MathUtils.lerp(top + rune, named, mid);
  return { left: x - half, right: x + half, top, bottom };
}

const overlaps = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

/**
 * How far to move each label vertically so none cover each other. Nearer ones
 * keep their spot; farther ones go above, or below at the top of the screen.
 */
export function declutter<T extends Placed>(labels: T[], screenWidth: number) {
  const taken = hud(screenWidth);
  return [...labels]
    .sort((a, b) => a.distance - b.distance)
    .map((label) => {
      const own = visibleBox(label);
      let shift = 0;
      for (let tries = 0; tries <= taken.length; tries++) {
        const moved = {
          ...own,
          top: own.top + shift,
          bottom: own.bottom + shift,
        };
        const hit = taken.find((other) => overlaps(moved, other));
        if (!hit) break;
        const above = hit.top - gap - own.bottom;
        shift =
          own.top + above >= LABELS.margin.top && above < shift
            ? above
            : hit.bottom + gap - own.top;
      }
      taken.push({ ...own, top: own.top + shift, bottom: own.bottom + shift });
      return { label, shift };
    });
}
