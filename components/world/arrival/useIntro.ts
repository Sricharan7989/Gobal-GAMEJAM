import { useEffect } from "react";
import { useArrival } from "@/lib/arrival";
import {
  cancelIntro,
  finishIntro,
  playIntro,
  prepareIntro,
} from "./introSequence";

/** Plays the opening shot once the island is revealed. Any input cuts it. */
export function useIntro(revealed: boolean) {
  const playing = useArrival((state) => state.intro === "playing");

  useEffect(() => {
    prepareIntro();
    return () => {
      cancelIntro();
    };
  }, []);

  useEffect(() => {
    if (revealed) playIntro();
  }, [revealed]);

  useEffect(() => {
    if (!playing) return;
    window.addEventListener("keydown", finishIntro, true);
    window.addEventListener("pointerdown", finishIntro, true);
    return () => {
      window.removeEventListener("keydown", finishIntro, true);
      window.removeEventListener("pointerdown", finishIntro, true);
    };
  }, [playing]);
}
