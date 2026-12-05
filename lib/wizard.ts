import { playClip, useEmotes } from "@/lib/emotes";
import { WIZARD_REACTIONS } from "@/lib/world-config";

/** A reaction already under way is left to finish. */
export function wizardReact(to: keyof typeof WIZARD_REACTIONS) {
  const clip = WIZARD_REACTIONS[to];
  if (useEmotes.getState().wizard?.clip !== clip) playClip("wizard", clip);
}
