import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { placeFootprint, usePropTransform } from "@/lib/props";
import { PROPS } from "@/lib/world-config";
import { useClipPlayer } from "../animation/useClipPlayer";
import { useGateGreeting } from "../animation/useGateGreeting";
import Blockers from "../stations/Blockers";
import PlacedProp from "./PlacedProp";

/** Idles beside the throne, reacts to arrivals and cannot be walked through. */
export default function Wizard() {
  const root = useRef<Group>(null);
  const { animations } = useGLTF(PROPS.wizard.url);
  const { actions, names, mixer } = useAnimations(animations, root);
  const transform = usePropTransform("wizard");
  const blockers = useMemo(
    () => placeFootprint("wizard", transform),
    [transform],
  );

  useEffect(() => console.log("[Wizard] clips:", names.join(", ")), [names]);
  useClipPlayer({ actor: "wizard", actions, mixer, base: "Idle" });
  useGateGreeting();

  return (
    <>
      <group ref={root}>
        <PlacedProp id="wizard" />
      </group>
      <Blockers specs={blockers} />
    </>
  );
}
