"use client";

import { world } from "@/lib/content";
import { useLampLayout } from "@/lib/lantern-path";
import { useWorldStore } from "@/lib/store";
import { ISLAND_RADIUS, STATIONS } from "@/lib/world-config";

const edge = ISLAND_RADIUS + 2;

/** Top-down and fixed: world x runs right, world z runs down. */
export default function Minimap() {
  // Strings, so it re-renders only when the dot visibly moves.
  const x = useWorldStore((state) => state.playerPosition[0].toFixed(1));
  const z = useWorldStore((state) => state.playerPosition[2].toFixed(1));

  const lamps = useLampLayout();
  // The path has no single position, so its dot sits on the middle lamp.
  const middle = lamps[Math.floor(lamps.length / 2)];

  return (
    <svg
      role="img"
      aria-label={world.minimapLabel}
      viewBox={`${-edge} ${-edge} ${edge * 2} ${edge * 2}`}
      className="pointer-events-none fixed top-4 left-4 z-40 size-32"
    >
      <circle
        r={ISLAND_RADIUS}
        strokeWidth={0.8}
        className="fill-(--background-color-raised) stroke-(--border-color-base)"
      />
      {STATIONS.map(({ id, position }) => (
        <circle
          key={id}
          cx={position[0]}
          cy={position[2]}
          r={id === "throne" ? 2.4 : 1.4}
          className={id === "throne" ? "fill-accent" : "fill-(--text-color-lo)"}
        />
      ))}
      {middle && (
        <circle
          cx={middle.x}
          cy={middle.z}
          r={1.4}
          className="fill-(--text-color-lo)"
        />
      )}
      <circle
        cx={x}
        cy={z}
        r={1.7}
        strokeWidth={0.7}
        className="fill-(--text-color-hi) stroke-accent-alt"
      />
    </svg>
  );
}
