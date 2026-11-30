import Link from "next/link";
import { ArrowRight, Crown, Lock } from "lucide-react";
import { registerLink, registerPanel as copy } from "@/lib/content";
import { useLiveStats } from "@/lib/useLiveStats";
import SlotMeter from "./SlotMeter";

/** The reward for reaching the throne. */
export default function RegisterPanel() {
  const stats = useLiveStats();
  const closed = stats?.registrationOpen === false;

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

      {closed ? (
        <div className="w-full max-w-md rounded-md border border-base p-5">
          <Lock aria-hidden="true" className="mx-auto size-6 text-lo" />
          <p className="mt-2 font-display text-xl font-bold">
            {copy.closedTitle}
          </p>
          <p className="mt-1 text-sm text-lo">{copy.closedBody}</p>
        </div>
      ) : (
        <>
          <SlotMeter stats={stats} />
          {/* Shown even if the numbers fail: /register has the final say. */}
          <Link
            href={registerLink.href}
            className="accent-glow inline-flex h-16 w-full max-w-md items-center justify-center gap-3 rounded-md bg-accent font-display text-xl font-bold text-on-accent hover:opacity-90"
          >
            {copy.button}
            <ArrowRight aria-hidden="true" className="size-6" />
          </Link>
        </>
      )}
    </div>
  );
}
