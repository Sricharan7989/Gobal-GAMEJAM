import { button, Leva, useControls } from "leva";
import { useTuning, type Tuning } from "@/lib/tuning";
import { useDevStore } from "./devStore";
import { formatTuning } from "./formatTuning";

const defaults = useTuning.getInitialState();

function slider(
  key: keyof Tuning,
  label: string,
  [min, max, step]: [number, number, number],
  onPanelChange?: () => void,
) {
  return {
    value: defaults[key],
    min,
    max,
    step,
    label,
    onChange: (
      value: number,
      _path: string,
      { fromPanel }: { fromPanel: boolean },
    ) => {
      useTuning.setState({ [key]: value });
      if (fromPanel) onPanelChange?.();
    },
  };
}

// Orbit controls own the camera in dev mode, so hand it back to show the change.
const showFollowCamera = () => useDevStore.getState().setOrbit(false);

export default function DevPanel() {
  const enabled = useDevStore((state) => state.enabled);

  useControls("player", {
    scale: slider("playerScale", "scale", [0.2, 1.5, 0.05]),
    walk: slider("walkSpeed", "walk speed", [1, 12, 0.5]),
    run: slider("runSpeed", "run speed", [2, 20, 0.5]),
    turn: slider("turnLerp", "turn lerp", [0.02, 0.5, 0.01]),
  });
  useControls("camera", {
    fov: slider("fov", "fov", [35, 80, 1], showFollowCamera),
    offsetY: slider("cameraOffsetY", "offset Y", [4, 25, 0.5], showFollowCamera),
    offsetZ: slider("cameraOffsetZ", "offset Z", [4, 30, 0.5], showFollowCamera),
    lerp: slider("cameraLerp", "lerp", [0.01, 0.4, 0.01], showFollowCamera),
  });
  useControls("world", {
    maxStep: slider("maxStepHeight", "max step", [0.1, 2, 0.05]),
    ground: slider("groundLerp", "ground lerp", [0.05, 1, 0.01]),
  });
  useControls({
    "log current values": button(() =>
      console.log(formatTuning(useTuning.getState())),
    ),
  });

  return (
    <Leva
      hidden={!enabled}
      // Below the "skip to classic" link.
      titleBar={{ title: "tuning", position: { x: 0, y: 64 } }}
    />
  );
}
