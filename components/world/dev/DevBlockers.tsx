import { useFrame } from "@react-three/fiber";
import { MeshBasicMaterial } from "three";
import { getBlockers } from "../blockers";
import { useDevStore } from "./devStore";

const wireframe = new MeshBasicMaterial({
  color: "red",
  wireframe: true,
  transparent: true,
  opacity: 0.6,
  depthTest: false,
  fog: false,
});

/** B shows what the player actually collides with. */
export default function DevBlockers() {
  useFrame(() => {
    const show = useDevStore.getState().showBlockers;
    for (const mesh of getBlockers()) {
      mesh.material = wireframe;
      mesh.visible = show;
    }
  });
  return null;
}
