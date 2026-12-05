import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animations/media";
import { crownMood } from "@/lib/arrival";
import { CROWN_ARRIVAL, CROWN_PULSE } from "@/lib/world-config";

const { rise, settle, peak, rest } = CROWN_ARRIVAL;

/** A flare of speed and light, then the slower spin it keeps. */
export function flareCrown() {
  gsap.killTweensOf(crownMood);
  crownMood.pulse = 0;
  if (prefersReducedMotion()) {
    Object.assign(crownMood, rest);
    return;
  }
  gsap
    .timeline()
    .to(crownMood, { ...peak, duration: rise, ease: "power2.out" })
    .to(crownMood, { ...rest, duration: settle, ease: "power2.inOut" });
}

export function settleCrown() {
  gsap.to(crownMood, { ...rest, duration: settle, overwrite: "auto" });
}

export function pulseCrown() {
  if (prefersReducedMotion()) return;
  gsap.to(crownMood, {
    pulse: 1,
    duration: CROWN_PULSE.seconds,
    ease: "sine.inOut",
    yoyo: true,
    repeat: CROWN_PULSE.beats * 2 - 1,
  });
}

export function restoreCrown() {
  gsap.killTweensOf(crownMood);
  Object.assign(crownMood, { spin: 1, glow: 0, lift: 0, pulse: 0 });
}
