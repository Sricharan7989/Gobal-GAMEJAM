import { BoxGeometry, ConeGeometry, CylinderGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { TORCH } from "@/lib/world-config";

const { reach, flameHeight } = TORCH;

/*
 * A stand-in built in code: the kit has no wall torch model. The origin is on
 * the wall, and +z points away from it.
 */
export const torchStick = mergeGeometries([
  new BoxGeometry(0.2, 0.28, 0.06).translate(0, 0, 0.03),
  new BoxGeometry(0.08, 0.08, reach).translate(0, 0, reach / 2),
  new CylinderGeometry(0.1, 0.05, 0.34, 6).translate(0, 0.07, reach),
]);

export const torchFlame = new ConeGeometry(0.11, 0.34, 6).translate(
  0,
  flameHeight,
  reach,
);
