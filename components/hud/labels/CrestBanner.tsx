import { Shield } from "lucide-react";
import { teamSection, world } from "@/lib/content";
import { overlayKey, overlayRef } from "@/lib/overlay";
import type { TeamMember } from "@/lib/types";

/** The banner that rises over whichever seat is being read. */
export default function CrestBanner({ member }: { member: TeamMember }) {
  return (
    <div
      ref={overlayRef(overlayKey.member(member.id))}
      data-crest={member.id}
      className="invisible absolute top-0 left-0 flex w-max flex-col items-center opacity-0 will-change-transform"
    >
      <div className="flex flex-col items-center rounded-t-sm rounded-b-lg border border-accent bg-raised/90 px-5 pt-2 pb-3 shadow-[inset_0_0_16px_var(--background-color-base)]">
        <Shield aria-hidden="true" className="size-4 text-accent" />
        <p className="mt-1 font-display text-base font-semibold tracking-wide whitespace-nowrap text-hi">
          {member.name}
        </p>
        <p className="text-xs tracking-[0.18em] whitespace-nowrap text-accent uppercase">
          {member.role}
        </p>
        <p className="mt-2 flex items-center gap-2 text-xs whitespace-nowrap text-lo">
          <kbd className="rounded-sm border border-accent px-1.5 font-mono text-accent">
            {world.interactKey}
          </kbd>
          {teamSection.fullCouncil}
        </p>
      </div>
    </div>
  );
}
