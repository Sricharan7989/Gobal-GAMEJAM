import { useEffect, type RefObject } from "react";
import { useThree } from "@react-three/fiber";
import { Raycaster, Vector2, type Object3D } from "three";
import { STATIONS } from "@/lib/world-config";
import { useDevStore } from "./devStore";
import { formatTransform } from "./formatTransform";

/** Further than this between press and release is an orbit drag, not a click. */
const CLICK_SLOP = 5;

function isWithin(object: Object3D | null, root: Object3D): boolean {
  return object !== null && (object === root || isWithin(object.parent, root));
}

export function usePicking(
  enabled: boolean,
  gizmo: RefObject<object | null>,
) {
  const get = useThree((state) => state.get);

  useEffect(() => {
    if (!enabled) return;
    const canvas = get().gl.domElement;
    const raycaster = new Raycaster();
    let pressed: Vector2 | null = null;

    const onDown = (event: PointerEvent) => {
      // A press on a gizmo handle belongs to the gizmo.
      // `axis` is private in the typings, but is the only hover signal.
      const onGizmo = Boolean(
        gizmo.current && Reflect.get(gizmo.current, "axis"),
      );
      pressed =
        event.button === 0 && !onGizmo
          ? new Vector2(event.clientX, event.clientY)
          : null;
    };

    const onUp = (event: PointerEvent) => {
      const end = new Vector2(event.clientX, event.clientY);
      if (!pressed || pressed.distanceTo(end) > CLICK_SLOP) return;
      const { camera, scene } = get();
      const rect = canvas.getBoundingClientRect();
      const pointer = new Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);

      const targets = STATIONS.flatMap(({ id }) => {
        const object = scene.getObjectByName(id);
        return object ? [{ id, object }] : [];
      });
      const [hit] = raycaster.intersectObjects(
        targets.map((target) => target.object),
      );
      const target = hit
        ? targets.find(({ object }) => isWithin(hit.object, object))
        : undefined;

      const { select, setLine } = useDevStore.getState();
      select(target?.id ?? null);
      if (target) setLine(formatTransform(target.object));
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
    };
  }, [enabled, get, gizmo]);
}
