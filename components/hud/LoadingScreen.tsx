import { useEffect, useRef, useState } from "react";
import { useProgress } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { event, world } from "@/lib/content";
import { LOADING } from "@/lib/world-config";

gsap.registerPlugin(useGSAP);

interface LoadingScreenProps {
  /** True once the scene has mounted with everything it needs. */
  ready: boolean;
  onGone: () => void;
}

export default function LoadingScreen({ ready, onGone }: LoadingScreenProps) {
  const screen = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const progress = useProgress((state) => state.progress);
  // New files join the queue mid-load; the bar must never run backwards.
  const [highest, setHighest] = useState(0);
  const [stalled, setStalled] = useState(false);
  if (progress > highest) setHighest(progress);
  const percent = ready ? 100 : Math.round(Math.max(highest, progress));
  const done = ready || stalled;

  useEffect(() => {
    if (percent < 100 || ready) return;
    const timer = setTimeout(() => setStalled(true), LOADING.stall * 1000);
    return () => clearTimeout(timer);
  }, [percent, ready]);

  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: percent / 100,
      duration: LOADING.bar,
      overwrite: true,
    });
  }, [percent]);

  useGSAP(() => {
    if (!done) return;
    gsap.to(screen.current, {
      autoAlpha: 0,
      delay: LOADING.bar,
      duration: LOADING.fade,
      onComplete: onGone,
    });
  }, [done]);

  return (
    <div
      ref={screen}
      role="status"
      aria-label={world.loading}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-base px-6"
    >
      <p className="font-display text-3xl font-bold text-hi">{event.name}</p>
      <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-raised">
        <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
      </div>
      <p className="font-mono text-sm text-lo tabular-nums">
        {world.loadingPercent.replace("{percent}", String(percent))}
      </p>
    </div>
  );
}
