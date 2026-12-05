import { useEffect } from "react";
import { createTrigger } from "@/lib/rearm";
import { useWorldStore } from "@/lib/store";
import { wizardReact } from "@/lib/wizard";
import { GATE, GATE_TRIGGER, REACTION_COOLDOWN } from "@/lib/world-config";

/** The wizard greets the warrior every time they walk through the gate. */
export function useGateGreeting() {
  useEffect(() => {
    const trigger = createTrigger(REACTION_COOLDOWN);
    let [, , before] = useWorldStore.getState().playerPosition;
    return useWorldStore.subscribe(({ playerPosition: [x, , z] }) => {
      const crossed =
        before > GATE.z !== z > GATE.z && Math.abs(x) < GATE_TRIGGER.halfWidth;
      before = z;
      if (crossed) {
        if (trigger.enter()) wizardReact("gate");
      } else if (Math.hypot(x, z - GATE.z) > GATE_TRIGGER.clear) {
        trigger.leave();
      }
    });
  }, []);
}
