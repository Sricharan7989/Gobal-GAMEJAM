import { useEffect, useMemo, useRef } from "react";
import { useAnimations, useGLTF, useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Mesh, Vector3, type Group } from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { isCinematic } from "@/lib/arrival";
import { useWorldStore } from "@/lib/store";
import { useTuning } from "@/lib/tuning";
import { SPAWN } from "@/lib/world-config";
import { createRollMotion } from "./animation/rollMotion";
import type { Control } from "./controls";
import { moveOnGround } from "./ground";
import { inputDirection, shortestAngle, smoothing } from "./movement";
import { usePlayerAnimation } from "./usePlayerAnimation";

const MODEL = "/models/warrior.glb";
const direction = new Vector3();
const previous = new Vector3();

export default function Player() {
  const body = useRef<Group>(null);
  // The surface stood on. The model's own height trails behind it smoothly.
  const ground = useRef(SPAWN[1]);
  const scale = useTuning((state) => state.playerScale);
  const { scene, animations } = useGLTF(MODEL);
  const model = useMemo(() => {
    const copy = clone(scene);
    copy.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.castShadow = true;
      // Skinned bounds do not follow the animation, so culling can be wrong.
      object.frustumCulled = false;
    });
    return copy;
  }, [scene]);
  const { actions, names, mixer } = useAnimations(animations, body);
  const rollStep = useMemo(() => createRollMotion(), []);
  const [, getKeys] = useKeyboardControls<Control>();

  useEffect(() => console.log("[Player] clips:", names.join(", ")), [names]);
  usePlayerAnimation(actions, mixer);

  useFrame(({ camera }, frameDelta) => {
    const group = body.current;
    if (!group) return;
    // Stops a long stall (tab switch) from teleporting the player.
    const delta = Math.min(frameDelta, 0.1);
    const keys = getKeys();
    const { isInputLocked, openPanelKey, setPlayer } = useWorldStore.getState();
    const tuning = useTuning.getState();
    inputDirection(keys, camera, direction);
    const locked = isInputLocked || Boolean(openPanelKey) || isCinematic();
    // A roll replaces steering: straight ahead, however the keys are held.
    const rolled = rollStep(delta);
    if (rolled !== null) {
      direction.set(Math.sin(group.rotation.y), 0, Math.cos(group.rotation.y));
    }
    if (locked) direction.set(0, 0, 0);

    const speed = keys.run ? tuning.runSpeed : tuning.walkSpeed;
    const stride = rolled ?? speed * delta;
    previous.copy(group.position);
    ground.current = moveOnGround(
      group.position,
      direction.x * stride,
      direction.z * stride,
      ground.current,
      tuning.maxStepHeight,
    );
    // Horizontal only: pushing straight into a wall or the edge is standing still.
    const moved = Math.hypot(
      group.position.x - previous.x,
      group.position.z - previous.z,
    );
    const moving = moved > stride * 0.05;
    group.position.y +=
      (ground.current - group.position.y) *
      smoothing(tuning.groundLerp, delta);

    if (direction.lengthSq() > 0) {
      const heading = Math.atan2(direction.x, direction.z);
      group.rotation.y +=
        shortestAngle(group.rotation.y, heading) *
        smoothing(tuning.turnLerp, delta);
    }

    const { x, y, z } = group.position;
    setPlayer([x, y, z], moving, moving && keys.run && rolled === null);
  });

  return (
    // Starts facing away from the camera.
    <group
      ref={body}
      name="player"
      position={SPAWN}
      rotation={[0, Math.PI, 0]}
      scale={scale}
    >
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload(MODEL);
