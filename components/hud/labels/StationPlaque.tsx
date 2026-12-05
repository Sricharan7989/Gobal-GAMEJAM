import { Check } from "lucide-react";
import { stationLabels, stationSubtitles, world } from "@/lib/content";
import { overlayKey, overlayRef } from "@/lib/overlay";
import { useWorldStore } from "@/lib/store";
import type { StationId } from "@/lib/world-config";
import Rune from "./Rune";

/**
 * Rune, name, then detail. The projector sets --mid and --near from 0 to 1,
 * so every change of tier is a crossfade over a fixed layout.
 */
export default function StationPlaque({ id }: { id: StationId }) {
  const isActive = useWorldStore((state) => state.activeStationId === id);
  const visited = useWorldStore((state) =>
    state.visitedStationIds.includes(id),
  );

  return (
    <div
      ref={overlayRef(overlayKey.station(id))}
      data-label={id}
      className="invisible absolute top-0 left-0 flex w-max flex-col items-center opacity-0 will-change-transform"
    >
      {/* With no name showing, the rune settles down towards its object. */}
      <span className="relative flex size-10 translate-y-[calc((1-var(--mid,0))*3.5rem)] items-center justify-center rounded-md text-accent">
        <span className="absolute inset-1 rotate-45 rounded-sm border border-accent/50 bg-base/70 shadow-[0_0_10px_var(--color-accent)]" />
        <span className="relative">
          <Rune id={id} />
        </span>
        {visited && (
          <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-lg bg-accent text-on-accent">
            <Check aria-label={world.visited} className="size-3" />
          </span>
        )}
      </span>
      <div className="relative mt-1 flex flex-col items-center px-4 py-1.5">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-sm border border-base bg-raised/80 opacity-(--mid,0) shadow-[inset_0_1px_0_var(--border-color-base),inset_0_0_14px_var(--background-color-base)] [clip-path:inset(0_0_calc((1-var(--near,0))*55%)_0)]"
        />
        <span className="relative font-display text-sm font-semibold tracking-[0.22em] whitespace-nowrap text-accent opacity-(--mid,0) [text-shadow:0_0_10px_var(--color-accent),0_1px_1px_var(--background-color-base)]">
          {stationLabels[id]}
        </span>
        <span className="relative mt-1 flex items-center gap-2 text-xs whitespace-nowrap text-hi opacity-(--near,0)">
          {stationSubtitles[id]}
          <kbd
            className={`rounded-sm border border-accent px-1.5 font-mono text-accent transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-40"}`}
          >
            {world.interactKey}
          </kbd>
        </span>
      </div>
    </div>
  );
}
