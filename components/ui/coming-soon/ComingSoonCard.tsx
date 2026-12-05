import { useId, useRef } from "react";
import { usePanelMotion } from "@/components/hud/usePanelMotion";
import { useComingSoon } from "@/lib/coming-soon";
import { registrationSoon as copy } from "@/lib/content";
import { useModalKeys } from "./useModalKeys";

interface CardProps {
  /** False while the closing animation runs. */
  open: boolean;
  onExited: () => void;
}

const close = () => useComingSoon.getState().hide();

export default function ComingSoonCard({ open, onExited }: CardProps) {
  const backdrop = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const subtitleId = useId();

  usePanelMotion(backdrop, card, open, onExited);
  useModalKeys(card, open, close);

  return (
    <div
      inert={!open}
      className="fixed inset-0 z-60 flex items-center justify-center p-4"
    >
      <div
        ref={backdrop}
        aria-hidden="true"
        onClick={close}
        className="absolute inset-0 bg-base/70"
      />
      <div
        ref={card}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitleId}
        tabIndex={-1}
        className="relative w-full max-w-md rounded-lg border border-t-4 border-base border-t-accent bg-raised/90 p-8 text-center shadow-[inset_0_0_14px_var(--background-color-base)] outline-none backdrop-blur-md"
      >
        <h2
          id={titleId}
          className="font-display text-2xl font-bold tracking-widest text-balance text-accent"
        >
          {copy.title}
        </h2>
        <p id={subtitleId} className="mt-3 text-sm text-lo">
          {copy.subtitle}
        </p>
        <button
          type="button"
          onClick={close}
          className="mt-6 h-11 cursor-pointer rounded-md border border-base px-6 text-sm font-semibold hover:border-accent"
        >
          {copy.close}
        </button>
      </div>
    </div>
  );
}
