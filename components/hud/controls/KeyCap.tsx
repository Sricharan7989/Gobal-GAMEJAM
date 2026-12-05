import { Mouse } from "lucide-react";

/** A small key shape; "click" is drawn as a mouse. */
export default function KeyCap({ label }: { label: string }) {
  return (
    <kbd className="flex h-6 min-w-6 items-center justify-center rounded-sm border border-b-2 border-accent/60 bg-base px-1.5 font-mono text-xs text-accent">
      {label === "click" ? (
        <Mouse aria-label={label} className="size-3.5" />
      ) : (
        label
      )}
    </kbd>
  );
}
