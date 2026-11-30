"use client";

import { useCallback, useState } from "react";
import { useWorldStore } from "@/lib/store";
import PanelDialog from "./PanelDialog";

/** Whichever panel the store asks for, kept mounted until it has faded out. */
export default function Panel() {
  const openKey = useWorldStore((state) => state.openPanelKey);
  const [shownKey, setShownKey] = useState(openKey);
  const onExited = useCallback(() => setShownKey(null), []);

  if (openKey && openKey !== shownKey) setShownKey(openKey);
  if (!shownKey) return null;

  return (
    <PanelDialog
      key={shownKey}
      panelKey={shownKey}
      open={openKey === shownKey}
      onExited={onExited}
    />
  );
}
