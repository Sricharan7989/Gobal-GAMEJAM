import { useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { useWorldStore } from "@/lib/store";
import { CAMERA_LOOK_HEIGHT, type Vec3 } from "@/lib/world-config";

/** Takes the camera over from FollowCamera for inspecting the island. */
export default function DevOrbit() {
  // Read once: a changing target would drag the view around while orbiting.
  const [target] = useState<Vec3>(() => {
    const [x, y, z] = useWorldStore.getState().playerPosition;
    return [x, y + CAMERA_LOOK_HEIGHT, z];
  });

  return (
    <OrbitControls
      makeDefault
      target={target}
      minDistance={8}
      maxDistance={38}
      maxPolarAngle={Math.PI / 2.1}
    />
  );
}
