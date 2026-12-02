import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations/media";
import { cameraRig, useArrival } from "@/lib/arrival";
import { forgetSeen, hasSeen, markSeen } from "@/lib/session";
import { useTuning } from "@/lib/tuning";

export const cancelIntro = () => gsap.killTweensOf(cameraRig, "intro");

/** Decides, before the loading screen lifts, which view it reveals. */
export function prepareIntro() {
  const skip = hasSeen("intro") || prefersReducedMotion();
  cameraRig.intro = skip ? 1 : 0;
  useArrival.setState({ intro: skip ? "done" : "waiting" });
}

export function finishIntro() {
  cancelIntro();
  cameraRig.intro = 1;
  markSeen("intro");
  useArrival.setState({ intro: "done" });
}

export function playIntro() {
  if (useArrival.getState().intro !== "waiting") return;
  useArrival.setState({ intro: "playing" });
  gsap.to(cameraRig, {
    intro: 1,
    duration: useTuning.getState().introDuration,
    ease: "power2.inOut",
    onComplete: finishIntro,
  });
}

export function replayIntro() {
  cancelIntro();
  forgetSeen("intro");
  cameraRig.intro = 0;
  useArrival.setState({ intro: "waiting" });
  playIntro();
}
