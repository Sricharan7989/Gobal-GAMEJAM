import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations/media";
import { cameraRig, useArrival } from "@/lib/arrival";
import { forgetSeen, hasSeen, markSeen } from "@/lib/session";
import { useWorldStore } from "@/lib/store";
import { useTuning } from "@/lib/tuning";
import { STATIONS, SUMMIT_DURATION } from "@/lib/world-config";
import { flareCrown, restoreCrown, settleCrown } from "./crownReactions";

const throne = STATIONS.find(({ id }) => id === "throne");
let invitation: gsap.core.Tween | null = null;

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

/** The camera moves on every arrival; the rest happens once per session. */
export function arriveAtThrone() {
  const reduce = prefersReducedMotion();
  if (!reduce) moveCamera(1);

  if (hasSeen("throne")) {
    settleCrown();
    if (!reduce && !useArrival.getState().motes) {
      useArrival.setState({ motes: "drift" });
    }
    return;
  }

  markSeen("throne");
  flareCrown();
  if (!reduce) useArrival.setState({ motes: "burst" });
  // The view lands before the invitation does.
  const delay = reduce ? 0 : useTuning.getState().panelDelay;
  invitation = gsap.delayedCall(delay, openRegisterPanel);
}

export function leaveThrone() {
  moveCamera(0);
}

export function resetThrone({ forget = false } = {}) {
  invitation?.kill();
  gsap.killTweensOf(cameraRig, "summit");
  cameraRig.summit = 0;
  restoreCrown();
  useArrival.setState({ motes: null, isSummitView: false });
  if (forget) forgetSeen("throne");
}
