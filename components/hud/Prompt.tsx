"use client";

import { useEffect, useState } from "react";
import { world } from "@/lib/content";
import { useWorldStore } from "@/lib/store";

const VISIBLE_MS = 8000;

function Key({ label, className }: { label: string; className?: string }) {
  return (
    <kbd
      className={`flex size-10 items-center justify-center rounded-sm border border-base bg-raised font-mono text-sm text-hi ${className ?? ""}`}
    >
      {label}
    </kbd>
  );
}

export default function Prompt() {
  const hasPlayerMoved = useWorldStore((state) => state.hasPlayerMoved);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setExpired(true), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, []);

  const hidden = hasPlayerMoved || expired;

  return (
    <div
      aria-hidden={hidden}
      className={`pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-end gap-3 pb-24 transition-opacity duration-500 ${hidden ? "opacity-0" : "opacity-100"}`}
    >
      <div className="grid grid-cols-3 gap-1">
        <Key label={world.moveKeys.up} className="col-start-2" />
        <Key label={world.moveKeys.left} className="col-start-1" />
        <Key label={world.moveKeys.down} />
        <Key label={world.moveKeys.right} />
      </div>
      <p className="font-display text-lg font-semibold text-hi">
        {world.moveHint}
      </p>
      <p className="text-sm text-lo">{world.runHint}</p>
    </div>
  );
}
