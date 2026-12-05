import type { Placement } from "@/lib/props";
import { BANNER_ROW } from "@/lib/world-config";

const { count, spacing } = BANNER_ROW;

export const bannerRow: Placement[] = Array.from(
  { length: count },
  (_, index) => ({ x: (index - (count - 1) / 2) * spacing, z: 0, yaw: 0 }),
);
