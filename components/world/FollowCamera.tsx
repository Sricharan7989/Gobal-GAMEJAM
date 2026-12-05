import { useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import { cameraRig, isCinematic } from "@/lib/arrival";
import { useWorldStore } from "@/lib/store";
import { useTuning } from "@/lib/tuning";
import {
  CAMERA_LOOK_HEIGHT,
  CAMERA_OFFSET,
  CAMERA_YAW_LIMIT,
  CAMERA_YAW_SPEED,
} from "@/lib/world-config";
import { applyCinematics, applyFog } from "./cameraPose";
import type { Control } from "./controls";
import { smoothing } from "./movement";

const UP = new Vector3(0, 1, 0);
const target = new Vector3();
const offset = new Vector3();
const look = new Vector3();

export default function FollowCamera() {
  const yaw = useRef(0);
  // Where the follow camera is, before any cinematic shot is laid over it.
  const follow = useRef<Vector3 | null>(null);
  const [, getKeys] = useKeyboardControls<Control>();

  useFrame(({ camera, controls, scene }, frameDelta) => {
    const tuning = useTuning.getState();
    const fov = tuning.fov + cameraRig.summit * tuning.summitFov;
    if (camera instanceof PerspectiveCamera && camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    applyFog(scene.fog, tuning);
    follow.current ??= camera.position.clone();
    // Dev mode's orbit controls own the camera while they are mounted.
    if (controls) {
      follow.current.copy(camera.position);
      return;
    }
    const delta = Math.min(frameDelta, 0.1);
    const { yawLeft, yawRight } = getKeys();
    const { playerPosition, isInputLocked, openPanelKey } =
      useWorldStore.getState();

    if (!isInputLocked && !openPanelKey && !isCinematic()) {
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
    follow.current.lerp(target, smoothing(tuning.cameraLerp, delta));
    cameraRig.yaw = yaw.current;

    const [x, y, z] = playerPosition;
    camera.position.copy(follow.current);
    look.set(x, y + CAMERA_LOOK_HEIGHT, z);
    applyCinematics(camera.position, look, yaw.current, tuning);
    camera.lookAt(look);
  });

  return null;
}
