import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { placeFootprint, usePropTransform } from "@/lib/props";
import { PROPS } from "@/lib/world-config";
import Blockers from "../stations/Blockers";
import PlacedProp from "./PlacedProp";

/** Decoration only: he idles beside the throne and cannot be walked through. */
export default function Wizard() {
  const root = useRef<Group>(null);
  const { animations } = useGLTF(PROPS.wizard.url);
  const { actions, names } = useAnimations(animations, root);
  const transform = usePropTransform("wizard");
  const blockers = useMemo(
    () => placeFootprint("wizard", transform),
    [transform],
  );

  useEffect(() => {
    console.log("[Wizard] clips:", names.join(", "));
    // Falls back to the first clip if a future model names it differently.
    const idle = actions.Idle ?? actions[names[0] ?? ""];
    idle?.reset().play();
    return () => {
      idle?.stop();
    };
  }, [actions, names]);

  return (
    <>
      <group ref={root}>
        <PlacedProp id="wizard" />
      </group>
      <Blockers specs={blockers} />
    </>
  );
}
