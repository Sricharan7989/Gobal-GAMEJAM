import { useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import { useWorldStore } from "@/lib/store";
import { useTuning } from "@/lib/tuning";
import {
  CAMERA_LOOK_HEIGHT,
  CAMERA_OFFSET,
  CAMERA_YAW_LIMIT,
  CAMERA_YAW_SPEED,
} from "@/lib/world-config";
import type { Control } from "./controls";
import { smoothing } from "./movement";

const UP = new Vector3(0, 1, 0);
const target = new Vector3();
const offset = new Vector3();

export default function FollowCamera() {
  const yaw = useRef(0);
  const [, getKeys] = useKeyboardControls<Control>();

  useFrame(({ camera, controls }, frameDelta) => {
    const tuning = useTuning.getState();
    if (camera instanceof PerspectiveCamera && camera.fov !== tuning.fov) {
      camera.fov = tuning.fov;
      camera.updateProjectionMatrix();
    }
    // Dev mode's orbit controls own the camera while they are mounted.
    if (controls) return;
    const delta = Math.min(frameDelta, 0.1);
    const { yawLeft, yawRight } = getKeys();
    const { playerPosition, isInputLocked, openPanelKey } =
      useWorldStore.getState();

    if (!isInputLocked && !openPanelKey) {
      const turn = Number(yawRight) - Number(yawLeft);
      yaw.current = MathUtils.clamp(
        yaw.current + turn * CAMERA_YAW_SPEED * delta,
        -CAMERA_YAW_LIMIT,
        CAMERA_YAW_LIMIT,
      );
    }

    // Yaw is about the vertical axis only, so camera height never changes.
    offset
      .set(CAMERA_OFFSET[0], tuning.cameraOffsetY, tuning.cameraOffsetZ)
      .applyAxisAngle(UP, yaw.current);
    target.set(...playerPosition).add(offset);
    camera.position.lerp(target, smoothing(tuning.cameraLerp, delta));

    const [x, y, z] = playerPosition;
    camera.lookAt(x, y + CAMERA_LOOK_HEIGHT, z);
  });

  return null;
}
