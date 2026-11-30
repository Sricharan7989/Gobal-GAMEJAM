"use client";

import { useEffect, useRef } from "react";
import { sectionHeadings, world } from "@/lib/content";
import { useWorldStore } from "@/lib/store";
import TimelineList from "./TimelineList";

/** Only the timeline has content so far; the rest arrives in the next phase. */
export default function StationPanel() {
  const panelKey = useWorldStore((state) => state.openPanelKey);
  const setOpenPanelKey = useWorldStore((state) => state.setOpenPanelKey);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!panelKey) return;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Escape") setOpenPanelKey(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [panelKey, setOpenPanelKey]);

  if (!panelKey) return null;
  const isTimeline = panelKey === "timeline";

  return (
    <div className="pointer-events-none fixed inset-0 z-45 flex items-center justify-center px-6">
      <div
        role="dialog"
        aria-labelledby="station-panel-title"
        className={`pointer-events-auto flex max-h-[80vh] w-full flex-col items-center gap-4 rounded-lg border border-base bg-raised p-8 ${isTimeline ? "max-w-md" : "max-w-sm"}`}
      >
        <h2
          id="station-panel-title"
          className="font-display text-2xl font-semibold text-accent"
        >
          {isTimeline ? sectionHeadings.timeline.title : panelKey}
        </h2>
        {isTimeline ? (
          <TimelineList />
        ) : (
          <p className="text-sm text-lo">{world.panelPlaceholder}</p>
        )}
        <button
          ref={closeButton}
          type="button"
          onClick={() => setOpenPanelKey(null)}
          className="rounded-md border border-base px-4 py-2 text-sm font-medium text-hi hover:border-accent"
        >
          {world.closePanel}
        </button>
      </div>
    </div>
  );
}
