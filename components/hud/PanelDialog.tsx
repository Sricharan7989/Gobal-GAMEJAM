import { useId, useRef } from "react";
import { X } from "lucide-react";
import { panels } from "@/lib/content";
import { useWorldStore } from "@/lib/store";
import type { PanelKey } from "@/lib/types";
import { PANELS } from "./panels";
import { useDialogFocus } from "./useDialogFocus";
import { usePanelMotion } from "./usePanelMotion";

interface PanelDialogProps {
  panelKey: PanelKey;
  /** False while the closing animation runs. */
  open: boolean;
  onExited: () => void;
}

const close = () => useWorldStore.getState().setOpenPanelKey(null);

export default function PanelDialog({
  panelKey,
  open,
  onExited,
}: PanelDialogProps) {
  const backdrop = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const Content = PANELS[panelKey];

  usePanelMotion(backdrop, card, open, onExited);
  useDialogFocus(card, open, close);

  return (
    <div
      inert={!open}
      className="fixed inset-0 z-45 flex items-center justify-center p-4"
    >
      {/* Dims the scene. Mouse only: keyboards use Escape or the X. */}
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
        tabIndex={-1}
        className="relative flex max-h-[80vh] w-full max-w-180 flex-col overflow-hidden rounded-lg border border-t-4 border-base border-t-accent bg-raised/90 outline-none backdrop-blur-md"
      >
        <header className="flex items-center justify-between gap-4 border-b border-base px-6 py-4">
          <h2 id={titleId} className="font-display text-2xl font-bold">
            {panels.titles[panelKey]}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label={panels.close}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-base text-lo hover:border-accent hover:text-hi"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </header>
        {/* Focusable, so the keyboard can scroll long content. */}
        <div tabIndex={0} className="min-h-0 overflow-y-auto p-6">
          <Content />
        </div>
      </div>
    </div>
  );
}
