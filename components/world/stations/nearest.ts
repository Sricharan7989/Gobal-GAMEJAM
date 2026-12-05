/** The closest ground point no further than `radius`, or index -1. */
export function nearestWithin(
  points: { x: number; z: number }[],
  x: number,
  z: number,
  radius: number,
) {
  let index = -1;
  let distance = radius;
  points.forEach((point, at) => {
    const next = Math.hypot(point.x - x, point.z - z);
    if (next <= distance) {
      index = at;
      distance = next;
    }
  });
  return { index, distance };
}
