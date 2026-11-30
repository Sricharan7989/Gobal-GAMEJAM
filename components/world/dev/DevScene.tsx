import { useEffect, useRef, type ComponentRef } from "react";
import { TransformControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useWorldStore } from "@/lib/store";
import { COLORS, ISLAND_RADIUS } from "@/lib/world-config";
import DevBlockers from "./DevBlockers";
import DevOrbit from "./DevOrbit";
import { useDevStore } from "./devStore";
import { formatTransform } from "./formatTransform";
import { usePicking } from "./usePicking";

export default function DevScene() {
  const gizmo = useRef<ComponentRef<typeof TransformControls>>(null);
  const scene = useThree((state) => state.scene);
  const enabled = useDevStore((state) => state.enabled);
  const selectedId = useDevStore((state) => state.selectedId);
  const mode = useDevStore((state) => state.mode);
  const showGrid = useDevStore((state) => state.showGrid);
  const orbit = useDevStore((state) => state.orbit);
  const setLine = useDevStore((state) => state.setLine);

  usePicking(enabled, gizmo);

  // S means "scale" while an object is selected, so the player stays put.
  useEffect(() => {
    useWorldStore.getState().setInputLocked(selectedId !== null);
  }, [selectedId]);

  const selected = selectedId ? scene.getObjectByName(selectedId) : undefined;

  return (
    <>
      {enabled && orbit && <DevOrbit />}
      <DevBlockers />
      {enabled && showGrid && (
        // Rings every 2 units, for reading off coordinates.
        <polarGridHelper
          args={[
            ISLAND_RADIUS,
            16,
            ISLAND_RADIUS / 2,
            96,
            COLORS.textLo,
            COLORS.textLo,
          ]}
          position={[0, 0.01, 0]}
          material-transparent
          material-opacity={0.18}
        />
      )}
      {selected && (
        <TransformControls
          ref={gizmo}
          object={selected}
          mode={mode}
          onObjectChange={() => setLine(formatTransform(selected))}
        />
      )}
    </>
  );
}
