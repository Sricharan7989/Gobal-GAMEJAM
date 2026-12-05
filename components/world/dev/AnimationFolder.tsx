import { button, useControls } from "leva";
import { playClip, type Actor } from "@/lib/emotes";
import { WARRIOR_CLIPS, WIZARD_CLIPS, type ClipName } from "@/lib/world-config";

/** One button per clip; Roll also carries the player, as in the game. */
function buttons(actor: Actor, clips: readonly ClipName[]) {
  return Object.fromEntries(
    clips.map((clip) => [
      `${actor} ${clip}`,
      button(() => playClip(actor, clip)),
    ]),
  );
}

export default function AnimationFolder() {
  useControls("warrior clips", buttons("warrior", WARRIOR_CLIPS), {
    collapsed: true,
  });
  useControls("wizard clips", buttons("wizard", WIZARD_CLIPS), {
    collapsed: true,
  });
  return null;
}
