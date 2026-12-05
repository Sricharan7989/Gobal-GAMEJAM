import { Fog, MathUtils, Vector3, type Scene } from "three";
import { cameraRig } from "@/lib/arrival";
import type { Tuning } from "@/lib/tuning";
import {
  CINEMA_FOG,
  INTRO_LOOK,
  SUMMIT_LOOK_BIAS,
} from "@/lib/world-config";

const UP = new Vector3(0, 1, 0);
const CENTRE = new Vector3();
const introLook = new Vector3(...INTRO_LOOK);
const introStart = new Vector3();
const lift = new Vector3();

/** Lays the throne view and the opening shot over the follow camera's pose. */
export function applyCinematics(
  position: Vector3,
  look: Vector3,
  yaw: number,
  tuning: Tuning,
) {
  const { summit, intro } = cameraRig;
  if (summit > 0) {
    lift
      .set(0, tuning.summitRise, tuning.summitPull)
      .applyAxisAngle(UP, yaw)
      .multiplyScalar(summit);
    position.add(lift);
    look.lerp(CENTRE, SUMMIT_LOOK_BIAS * summit);
  }
  if (intro < 1) {
    introStart.set(tuning.introStartX, tuning.introStartY, tuning.introStartZ);
    position.lerpVectors(introStart, position, intro);
    look.lerpVectors(introLook, look, intro);
  }
}

/** Pushes the fog back as far as the shot is wide. */
export function applyFog(fog: Scene["fog"], tuning: Tuning) {
  if (!(fog instanceof Fog)) return;
  const wide = Math.max(1 - cameraRig.intro, cameraRig.summit);
  fog.near = MathUtils.lerp(tuning.fogNear, CINEMA_FOG.near, wide);
  fog.far = MathUtils.lerp(tuning.fogFar, CINEMA_FOG.far, wide);
}
