"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { useComingSoon } from "@/lib/coming-soon";

// Fetched on first use, so /classic does not load its animation up front.
const ComingSoonCard = dynamic(() => import("./ComingSoonCard"));

/** Kept mounted until the card has faded out. */
export default function ComingSoonHost() {
  const open = useComingSoon((state) => state.open);
  const [shown, setShown] = useState(false);
  const onExited = useCallback(() => setShown(false), []);

  if (open && !shown) setShown(true);

  return shown ? <ComingSoonCard open={open} onExited={onExited} /> : null;
}
