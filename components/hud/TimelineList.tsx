import { LAMPS } from "@/lib/lantern-path";

/** Every entry at once, for visitors who would rather not walk the path. */
export default function TimelineList() {
  return (
    // Focusable, so the keyboard can scroll it.
    <ol tabIndex={0} className="flex w-full flex-col gap-3 overflow-y-auto">
      {LAMPS.map((entry) => (
        <li key={entry.id} className="rounded-md border border-base p-3">
          <p className="font-mono text-xs text-accent">
            {entry.dayLabel} · {entry.time}
          </p>
          <h3 className="mt-1 font-display text-sm font-semibold text-hi">
            {entry.title}
          </h3>
          <p className="mt-1 text-xs text-lo">{entry.description}</p>
        </li>
      ))}
    </ol>
  );
}
