import { useState } from "react";
import { useDevStore } from "./devStore";
import { useDevKeys } from "./useDevKeys";

export default function DevHud() {
  useDevKeys();
  const enabled = useDevStore((state) => state.enabled);
  const selectedId = useDevStore((state) => state.selectedId);
  const mode = useDevStore((state) => state.mode);
  const line = useDevStore((state) => state.line);
  const [result, setResult] = useState({ line: "", label: "copy" });

  if (!enabled) return null;

  const copy = () => {
    navigator.clipboard.writeText(line).then(
      () => setResult({ line, label: "copied" }),
      () => setResult({ line, label: "copy failed" }),
    );
  };

  return (
    <aside
      aria-label="Dev placement mode"
      className="fixed right-4 bottom-4 z-50 w-80 rounded-md border border-base bg-raised p-3 font-mono text-xs text-lo"
    >
      <p className="text-accent">DEV MODE: {mode}</p>
      <p className="mt-1">T move, R rotate, S scale, G grid, ` exit</p>
      {selectedId ? (
        <>
          <p className="mt-2 break-words text-hi select-all">{line}</p>
          <button
            type="button"
            onClick={copy}
            className="mt-2 rounded-sm border border-base px-3 py-1 text-hi hover:text-accent"
          >
            {result.line === line ? result.label : "copy"}
          </button>
        </>
      ) : (
        <p className="mt-2 text-hi">Click an object to select it.</p>
      )}
    </aside>
  );
}
