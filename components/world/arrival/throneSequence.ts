import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations/media";
import { cameraRig, useArrival } from "@/lib/arrival";
import { createTrigger } from "@/lib/rearm";
import { useWorldStore } from "@/lib/store";
import { useTuning } from "@/lib/tuning";
import { wizardReact } from "@/lib/wizard";
import {
  REACTION_COOLDOWN,
  STATIONS,
  SUMMIT_DURATION,
} from "@/lib/world-config";
import { flareCrown, restoreCrown, settleCrown } from "./crownReactions";

const throne = STATIONS.find(({ id }) => id === "throne");
let invitation: gsap.core.Tween | null = null;
const trigger = createTrigger(REACTION_COOLDOWN);

function moveCamera(summit: number) {
  useArrival.setState({ isSummitView: summit > 0 });
  gsap.to(cameraRig, {
    summit,
    duration: SUMMIT_DURATION,
    ease: "power2.inOut",
    overwrite: "auto",
  });
}

function openRegisterPanel() {
  const { openPanelKey, setOpenPanelKey } = useWorldStore.getState();
  if (!openPanelKey && throne) setOpenPanelKey(throne.panelKey);
}

export const cancelInvitation = () => invitation?.kill();

/** The wizard casts, then the register panel follows a beat later. */
function invite() {
  wizardReact("throne");
  cancelInvitation();
  const delay = prefersReducedMotion() ? 0 : useTuning.getState().panelDelay;
  invitation = gsap.delayedCall(delay, openRegisterPanel);
}

/**
 * Every arrival moves the camera and invites; the crown's flare and the burst
 * of motes mark only the first of the session.
 */
export function arriveAtThrone() {
  const { hasReachedThrone, reachThrone } = useWorldStore.getState();
  reachThrone();
  const reduce = prefersReducedMotion();
  if (!reduce) moveCamera(1);

  if (hasReachedThrone) {
    settleCrown();
    if (!reduce && !useArrival.getState().motes) {
      useArrival.setState({ motes: "drift" });
    }
  } else {
    flareCrown();
    if (!reduce) useArrival.setState({ motes: "burst" });
  }
  if (trigger.enter()) invite();
}

export function leaveThrone() {
  trigger.leave();
  cancelInvitation();
  moveCamera(0);
}

export function resetThrone({ forget = false } = {}) {
  trigger.reset();
  cancelInvitation();
  gsap.killTweensOf(cameraRig, "summit");
  cameraRig.summit = 0;
  restoreCrown();
  useArrival.setState({ motes: null, isSummitView: false });
  if (forget) useWorldStore.getState().forgetThrone();
}
