import { useMemo } from "react";
import { QuadraticBezierCurve, Vector2 } from "three";
import { timeline } from "@/lib/content";
import { formatDay } from "@/lib/format";
import { useTuning } from "@/lib/tuning";
import { ISLAND_RADIUS, PATH_MARGIN } from "@/lib/world-config";

/** One per timeline entry, in content order. */
export const LAMPS = timeline.map((item) => ({
  ...item,
  dayLabel: formatDay(item.day),
}));

interface PathShape {
  start: Vector2;
  end: Vector2;
  bend: number;
  spacing: number;
}

/**
 * Evenly spaced ground points along the curve. The three control points are
 * held inside a circle, so the whole curve stays inside it too.
 */
function layoutLamps(count: number, { start, end, bend, spacing }: PathShape) {
  const reach = ISLAND_RADIUS - PATH_MARGIN;
  start.clampLength(0, reach);
  end.clampLength(0, reach);
  const chord = end.clone().sub(start);
  const control = new Vector2(-chord.y, chord.x)
    .normalize()
    .multiplyScalar(bend)
    .add(start)
    .addScaledVector(chord, 0.5)
    .clampLength(0, reach);
  const curve = new QuadraticBezierCurve(start, control, end);
  const length = curve.getLength();
  const gap = count > 1 ? Math.min(spacing, length / (count - 1)) : 0;

  return Array.from({ length: count }, (_, index) => {
    const along = length ? Math.min((index * gap) / length, 1) : 0;
    const point = curve.getPointAt(along);
    const tangent = curve.getTangentAt(along);
    const normal = new Vector2(-tangent.y, tangent.x);
    // Whichever side of the path faces the island centre.
    if (normal.dot(point) > 0) normal.negate();
    return { x: point.x, z: point.y, yaw: Math.atan2(normal.x, normal.y) };
  });
}

/** Lamp positions, following the live path sliders. */
export function useLampLayout() {
  const startX = useTuning((state) => state.pathStartX);
  const startZ = useTuning((state) => state.pathStartZ);
  const endX = useTuning((state) => state.pathEndX);
  const endZ = useTuning((state) => state.pathEndZ);
  const bend = useTuning((state) => state.pathBend);
  const spacing = useTuning((state) => state.lampSpacing);

  return useMemo(
    () =>
      layoutLamps(LAMPS.length, {
        start: new Vector2(startX, startZ),
        end: new Vector2(endX, endZ),
        bend,
        spacing,
      }),
    [startX, startZ, endX, endZ, bend, spacing],
  );
}
