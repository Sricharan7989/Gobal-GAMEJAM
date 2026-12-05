import { useEffect } from "react";
import {
  LoopOnce,
  LoopRepeat,
  type AnimationAction,
  type AnimationMixer,
} from "three";
import { endClip, useEmotes, type Actor } from "@/lib/emotes";
import { ANIMATION_FADE, CLIP_SPEED, type ClipName } from "@/lib/world-config";

interface Player {
  actor: Actor;
  actions: Record<string, AnimationAction | null>;
  mixer: AnimationMixer;
  /** Loops whenever no one-shot clip is playing. */
  base: ClipName;
}

function start(action: AnimationAction, clip: ClipName, once: boolean) {
  action.reset();
  action.setLoop(once ? LoopOnce : LoopRepeat, once ? 1 : Infinity);
  // A finished one-shot holds its last pose while the next clip fades in.
  action.clampWhenFinished = once;
  action.timeScale = CLIP_SPEED[clip] ?? 1;
  action.fadeIn(ANIMATION_FADE).play();
}

/** Plays the base clip, or the actor's one-shot over it, always crossfaded. */
export function useClipPlayer({ actor, actions, mixer, base }: Player) {
  const emote = useEmotes((state) => state[actor]);
  const clip = emote?.clip ?? base;
  const seq = emote?.seq ?? 0;

  useEffect(() => {
    const action = actions[clip];
    if (!action) {
      console.warn(`[${actor}] no clip named ${clip}`);
      endClip(actor, seq);
      return;
    }
    const once = seq > 0;
    start(action, clip, once);
    const finished = (event: { action: AnimationAction }) => {
      if (once && event.action === action) endClip(actor, seq);
    };
    mixer.addEventListener("finished", finished);
    return () => {
      mixer.removeEventListener("finished", finished);
      action.fadeOut(ANIMATION_FADE);
    };
  }, [actor, actions, mixer, clip, seq]);
}
