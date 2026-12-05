import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { punch, roll, swing } from "./warriorMoves";

const KEYS: Record<string, () => void> = {
  Space: roll,
  KeyF: swing,
  KeyQ: punch,
};

/** Space and Enter belong to whatever control has the focus. */
const CONTROLS = "a, button, input, select, textarea";

/** Space rolls, F or a left click swings, Q punches. */
export function useMoveInput() {
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const move = KEYS[event.code];
      if (!move || event.repeat) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const { target } = event;
      if (target instanceof Element && target.closest(CONTROLS)) return;
      event.preventDefault();
      move();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.button === 0) swing();
    };

    window.addEventListener("keydown", onKeyDown);
    canvas.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, [canvas]);
}
