import { button, Leva, useControls } from "leva";
import { replayIntro } from "../arrival/introSequence";
import { resetThrone } from "../arrival/throneSequence";
import { TUNABLES, TUNING_KEYS, useTuning, type TuningKey } from "@/lib/tuning";
import { useDevStore } from "./devStore";
import { formatTuning } from "./formatTuning";

const FOLDERS = [...new Set(TUNING_KEYS.map((key) => TUNABLES[key].folder))];
// Closed at first so the whole panel fits on a laptop screen.
const COLLAPSED = ["stations", "path", "beam", "intro", "throne moment"];
const CAMERA_FOLDERS = ["camera", "intro", "throne moment"];

function control(key: TuningKey) {
  const { folder, label, value, range } = TUNABLES[key];
  const [min, max, step] = range;
  return {
    value,
    min,
    max,
    step,
    label,
    onChange: (
      next: number,
      _path: string,
      { fromPanel }: { fromPanel: boolean },
    ) => {
      useTuning.setState({ [key]: next });
      // Orbit owns the camera in dev mode, so hand it back to show the change.
      if (fromPanel && CAMERA_FOLDERS.includes(folder)) {
        useDevStore.getState().setOrbit(false);
      }
    },
  };
}

function Folder({ name }: { name: string }) {
  const keys = TUNING_KEYS.filter((key) => TUNABLES[key].folder === name);
  useControls(
    name,
    Object.fromEntries(keys.map((key) => [key, control(key)])),
    { collapsed: COLLAPSED.includes(name) || name.startsWith("prop:") },
  );
  return null;
}

export default function DevPanel() {
  const enabled = useDevStore((state) => state.enabled);

  useControls({
    "log current values": button(() =>
      console.log(formatTuning(useTuning.getState())),
    ),
    "replay intro": button(() => {
      useDevStore.getState().setOrbit(false);
      replayIntro();
    }),
    "reset throne moment": button(() => resetThrone({ forget: true })),
  });

  return (
    <>
      {FOLDERS.map((name) => (
        <Folder key={name} name={name} />
      ))}
      {/* Leva does not scroll itself, so it fills a box that does. */}
      <div className="fixed top-20 right-4 z-50 max-h-[calc(100vh-10rem)] w-72 overflow-y-auto">
        <Leva fill hidden={!enabled} titleBar={false} />
      </div>
    </>
  );
}
