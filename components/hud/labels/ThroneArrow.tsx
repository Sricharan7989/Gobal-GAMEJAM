import { Navigation2 } from "lucide-react";
import { overlayKey, overlayRef } from "@/lib/overlay";

/** Pinned to the screen edge nearest the throne while it is out of view. */
export default function ThroneArrow() {
  return (
    <div
      ref={overlayRef(overlayKey.throneArrow)}
      data-throne-arrow
      aria-hidden="true"
      className="invisible absolute top-0 left-0 text-accent opacity-0 will-change-transform"
    >
      {/* Points up until the projector rotates the whole wrapper. */}
      <Navigation2 className="size-4 fill-current opacity-60" />
    </div>
  );
}
