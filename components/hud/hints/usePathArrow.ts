import { useEffect, useRef } from "react";
import gsap from "gsap";
import { cameraRig } from "@/lib/arrival";
import { useWorldStore } from "@/lib/store";
import { STONES } from "@/lib/walkway";
import { PATH_ARROW_LOOKAHEAD } from "@/lib/world-config";

/** The stone a little further up the path than the one nearest (x, z). */
function stoneAhead(x: number, z: number) {
  let nearest = 0;
  let best = Infinity;
  STONES.forEach((stone, index) => {
    const distance = Math.hypot(stone.x - x, stone.z - z);
    if (distance < best) {
      nearest = index;
      best = distance;
    }
  });
  return STONES[Math.min(nearest + PATH_ARROW_LOOKAHEAD, STONES.length - 1)];
}

/** Turns an upward arrow to point along the path, as seen by the camera. */
export function usePathArrow() {
  const arrow = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const aim = () => {
      const [x, , z] = useWorldStore.getState().playerPosition;
      const stone = stoneAhead(x, z);
      if (!arrow.current || !stone) return;
      const sin = Math.sin(cameraRig.yaw);
      const cos = Math.cos(cameraRig.yaw);
      const right = (stone.x - x) * cos - (stone.z - z) * sin;
      const ahead = -(stone.x - x) * sin - (stone.z - z) * cos;
      arrow.current.style.transform = `rotate(${Math.atan2(right, ahead)}rad)`;
    };

    aim();
    gsap.ticker.add(aim);
    return () => gsap.ticker.remove(aim);
  }, []);

  return arrow;
}
