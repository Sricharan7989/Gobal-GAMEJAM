import { useEffect } from "react";
import { Keyboard } from "lucide-react";
import { useArrival } from "@/lib/arrival";
import { controlsCard } from "@/lib/content";
import { useControlsCard } from "@/lib/controls-card";
import ControlsCard from "./ControlsCard";
import { useControlsKeys } from "./useControlsKeys";

/** The controls card, and the button that brings it back at any time. */
export default function ControlsHud() {
  const introDone = useArrival((state) => state.intro === "done");
  const open = useControlsCard((state) => state.mode !== null);
  useControlsKeys();

  useEffect(() => {
    if (!introDone) return;
    // Deferred: the key or click that skipped the intro is still being handled,
    // and must not dismiss the card as it appears.
    const timer = setTimeout(() => useControlsCard.getState().welcome());
    return () => clearTimeout(timer);
  }, [introDone]);

  return (
    <>
      <button
        type="button"
        aria-label={controlsCard.button}
        title={controlsCard.button}
        aria-expanded={open}
        // Keeps focus on the game, so Space still rolls afterwards.
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => useControlsCard.getState().toggle()}
        className="fixed top-54 left-4 z-50 flex size-10 cursor-pointer items-center justify-center rounded-md border border-base bg-raised text-lo hover:border-accent hover:text-hi aria-expanded:border-accent aria-expanded:text-accent"
      >
        <Keyboard aria-hidden="true" className="size-5" />
      </button>
      <ControlsCard />
    </>
  );
}
