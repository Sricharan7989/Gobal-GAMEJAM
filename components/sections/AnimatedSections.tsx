"use client";

import { useRef, type ComponentProps, type RefObject } from "react";
import { useAboutAnimation } from "@/lib/animations/useAboutAnimation";
import { useCtaFooterAnimation } from "@/lib/animations/useCtaFooterAnimation";
import { usePrizesAnimation } from "@/lib/animations/usePrizesAnimation";
import { useSponsorsAnimation } from "@/lib/animations/useSponsorsAnimation";
import { useTimelineAnimation } from "@/lib/animations/useTimelineAnimation";
import { useTracksAnimation } from "@/lib/animations/useTracksAnimation";

// Thin client shells, so each section's markup stays a Server Component.
function animatedSection(
  useAnimation: (scope: RefObject<HTMLElement | null>) => void,
) {
  return function AnimatedSection(props: ComponentProps<"section">) {
    const scope = useRef<HTMLElement>(null);
    useAnimation(scope);
    return <section ref={scope} {...props} />;
  };
}

export const AboutSection = animatedSection(useAboutAnimation);
export const TracksSection = animatedSection(useTracksAnimation);
export const TimelineSection = animatedSection(useTimelineAnimation);
export const PrizesSection = animatedSection(usePrizesAnimation);
export const SponsorsSection = animatedSection(useSponsorsAnimation);

// Wraps both the CTA section and the footer.
export function CtaFooterMotion(props: ComponentProps<"div">) {
  const scope = useRef<HTMLDivElement>(null);
  useCtaFooterAnimation(scope);
  return <div ref={scope} {...props} />;
}
