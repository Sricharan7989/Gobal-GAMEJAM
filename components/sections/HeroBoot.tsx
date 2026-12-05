"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { BOOT_KEY } from "@/lib/animations/heroIntroScript";
import { isMobileScreen, motionTime } from "@/lib/animations/media";
import { boot, prizePool, tracks } from "@/lib/content";
import { formatCount } from "@/lib/format";

gsap.registerPlugin(useGSAP);

const row = (label: string, value: string) => `${label.padEnd(24)}[${value}]`;

export default function HeroBoot({ onDone }: { onDone: () => void }) {
  const scope = useRef<HTMLDivElement>(null);
  const slots = useRef<HTMLParagraphElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const root = document.documentElement;
      window.clearTimeout(window.heroFailsafe);
      // Set by the pre-paint script on a first visit only.
      if (root.dataset.boot !== "pending") {
        onDone();
        return;
      }
      try {
        sessionStorage.setItem(BOOT_KEY, "1");
      } catch {
        // Storage can be blocked; the boot simply plays again next time.
      }

      const sequence = gsap.timeline({
        onComplete: () => {
          delete root.dataset.boot;
          onDone();
        },
      });
      timeline.current = sequence;
      sequence.timeScale(1 / (motionTime(1) || 1));

      const skipOnEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape") sequence.progress(1);
      };
      window.addEventListener("keydown", skipOnEscape);

      gsap.utils.toArray<HTMLElement>("[data-boot-line]").forEach((line, i) => {
        sequence.fromTo(
          line,
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 0.25, ease: "steps(24)" },
          i * 0.25,
        );
      });

      sequence
        .call(
          () => {
            // The live count has streamed into the hero underneath by now.
            const stat = document.querySelector<HTMLElement>(
              '[data-stat="spots"]',
            );
            const value = stat?.dataset.value;
            if (value && slots.current) {
              slots.current.textContent = row(boot.slots, value);
            }
          },
          [],
          0.7,
        )
        .to(
          "[data-boot-block]",
          { scale: 1.1, opacity: 0, duration: 0.5, ease: "power2.in" },
          1.5,
        )
        .to(scope.current, { opacity: 0, duration: 0.3 }, 1.7);

      // No looping cursor on small screens.
      if (!isMobileScreen()) {
        gsap.to("[data-boot-cursor]", {
          opacity: 0,
          duration: 0.35,
          ease: "steps(1)",
          yoyo: true,
          repeat: -1,
        });
      }

      return () => window.removeEventListener("keydown", skipOnEscape);
    },
    { scope },
  );

  return (
    <div
      ref={scope}
      className="boot-overlay fixed inset-0 z-70 flex-col items-center justify-center bg-base px-6"
    >
      <div
        data-boot-block
        role="status"
        aria-label={boot.label}
        className="font-mono text-xs whitespace-pre text-accent sm:text-base"
      >
        <p data-boot-line>{boot.init}</p>
        <p data-boot-line>{row(boot.tracks, String(tracks.length))}</p>
        <p data-boot-line>
          {row(boot.prizePool, formatCount(prizePool, boot.currency))}
        </p>
        <p data-boot-line ref={slots}>
          {row(boot.slots, boot.pending)}
        </p>
        <span
          data-boot-cursor
          aria-hidden="true"
          className="mt-1 inline-block h-4 w-2 bg-accent"
        />
      </div>
      <button
        type="button"
        onClick={() => timeline.current?.progress(1)}
        className="absolute right-6 bottom-8 cursor-pointer rounded-md border border-base px-5 py-3 font-mono text-sm text-lo hover:text-hi"
      >
        {boot.skip}
      </button>
    </div>
  );
}
