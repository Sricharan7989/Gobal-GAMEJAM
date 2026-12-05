import { Crown, Lock } from "lucide-react";
import { registerPanel as copy, registrationSoon } from "@/lib/content";
import { useLiveStats } from "@/lib/useLiveStats";
import RegisterCta from "./RegisterCta";
import SlotMeter from "./SlotMeter";

/** The reward for reaching the throne. */
export default function RegisterPanel() {
  const stats = useLiveStats();

  return (
    <div className="flex flex-col items-center gap-5 py-2 text-center">
      <span className="accent-glow flex size-16 items-center justify-center rounded-full border border-accent">
        <Crown aria-hidden="true" className="size-8 text-accent" />
      </span>
      <div>
        <p className="font-mono text-sm tracking-widest text-accent uppercase">
          {copy.eyebrow}
        </p>
        <p className="mt-2 font-display text-3xl font-bold text-balance">
          {copy.headline}
        </p>
        <p className="mx-auto mt-2 max-w-md text-lo">{copy.pitch}</p>
      </div>

      {stats?.status === "closed" ? (
        <div className="w-full max-w-md rounded-md border border-base p-5">
          <Lock aria-hidden="true" className="mx-auto size-6 text-lo" />
          <p className="mt-2 font-display text-xl font-bold">
            {copy.closedTitle}
          </p>
          <p className="mt-1 text-sm text-lo">{copy.closedBody}</p>
        </div>
      ) : (
        <>
          {/* Nothing numeric until the status is known to be open. */}
          {stats?.status === "open" && <SlotMeter figures={stats.figures} />}
          {stats?.status === "coming_soon" && (
            <p className="text-lo">{registrationSoon.line}</p>
          )}
          {/* Shown even if the numbers fail: /register has the final say. */}
          <RegisterCta status={stats?.status ?? null} />
        </>
      )}
    </div>
  );
}
