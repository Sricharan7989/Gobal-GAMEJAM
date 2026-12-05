"use client";

import type { ReactNode } from "react";
import { useComingSoon } from "@/lib/coming-soon";

interface TriggerProps {
  className: string;
  children: ReactNode;
}

/** Looks like the register link it stands in for, but goes nowhere. */
export default function ComingSoonTrigger({
  className,
  children,
}: TriggerProps) {
  return (
    <button
      type="button"
      data-registration="coming-soon"
      aria-haspopup="dialog"
      // A clicked button must not keep focus, or Space would press it again.
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => useComingSoon.getState().show()}
      className={`cursor-pointer [text-transform:inherit] ${className}`}
    >
      {children}
    </button>
  );
}
