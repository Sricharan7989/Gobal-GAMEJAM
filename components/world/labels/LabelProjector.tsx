import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useAvenue } from "@/lib/avenue";
import { isReducedMotion } from "@/lib/reduced-motion";
import { GUARD, LABELS, type StationId } from "@/lib/world-config";
import { smoothing } from "../movement";
import { projectArrow } from "./projectArrow";
import { projectCrests } from "./projectCrests";
import { projectStations, type Level } from "./projectStations";

/** Moves the HUD labels to match the camera. Mount it after the camera. */
export default function LabelProjector() {
  const avenue = useAvenue();
  const stations = useRef(new Map<StationId, Level>());
  const crests = useRef<number[]>([]);
  const arrow = useRef({ level: 0 });

  useFrame(({ camera, size, scene }, delta) => {
    camera.updateMatrixWorld();
    const still = isReducedMotion();
    const ease = (factor: number) => (still ? 1 : smoothing(factor, delta));
    const amount = ease(LABELS.fade);
    projectStations({
      camera,
      size,
      scene,
      avenue,
      levels: stations.current,
      amount,
    });
    const quick = ease(GUARD.crestFade);
    projectCrests(camera, size, avenue.soldiers, crests.current, quick);
    projectArrow(camera, size, arrow.current, delta);
  });

  return null;
}
