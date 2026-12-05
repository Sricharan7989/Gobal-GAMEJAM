import { useEffect } from "react";
import { useArrival } from "@/lib/arrival";
import { playClip, useEmotes } from "@/lib/emotes";
import { useWorldStore } from "@/lib/store";
import { IDLE_VARIATION } from "@/lib/world-config";

/** After a while standing still the warrior fidgets, never to a fixed beat. */
export function useIdleVariation() {
  const ready = useArrival((state) => state.intro === "done");
  const isMoving = useWorldStore((state) => state.isMoving);
  const panelOpen = useWorldStore((state) => state.openPanelKey !== null);
  const emote = useEmotes((state) => state.warrior);
  const resting = ready && !isMoving && !panelOpen && !emote;

  useEffect(() => {
    if (!resting) return;
    const { min, max, clips } = IDLE_VARIATION;
    const wait = min + Math.random() * (max - min);
    const timer = setTimeout(() => {
      const clip = clips[Math.floor(Math.random() * clips.length)];
      if (clip) playClip("warrior", clip, true);
    }, wait * 1000);
    return () => clearTimeout(timer);
  }, [resting]);

  useEffect(() => {
    if (isMoving && emote?.idleOnly) useEmotes.setState({ warrior: null });
  }, [isMoving, emote]);
}
