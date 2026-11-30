import { useState } from "react";
import { Html } from "@react-three/drei";
import { LAMPS } from "@/lib/lantern-path";
import { selectActiveLampId, useWorldStore } from "@/lib/store";
import { useTuning } from "@/lib/tuning";
import { LAMP_CARD_LIFT } from "@/lib/world-config";
import { useDeferredMount } from "../stations/useDeferredMount";
import LampCardBody from "./LampCardBody";

/** A single card that fades out, moves to the next lamp and fades back in. */
export default function LampCard({
  lamps,
}: {
  lamps: { x: number; z: number }[];
}) {
  const ready = useDeferredMount();
  const height = useTuning((state) => state.lampHeight);
  const activeId = useWorldStore(selectActiveLampId);
  const target = LAMPS.findIndex(({ id }) => id === activeId);
  const [shown, setShown] = useState(0);
  const lamp = lamps[shown];
  const entry = LAMPS[shown];

  if (!ready || !lamp || !entry) return null;

  return (
    <Html
      position={[lamp.x, height + LAMP_CARD_LIFT, lamp.z]}
      zIndexRange={[10, 0]}
      className="pointer-events-none"
    >
      <LampCardBody
        entry={entry}
        target={target}
        visible={target === shown}
        onHidden={() => {
          if (target >= 0) setShown(target);
        }}
      />
    </Html>
  );
}
