import { Gamepad2 } from "lucide-react";
import { trackIcons } from "@/components/ui/trackIcons";
import { tracks } from "@/lib/content";

export default function TracksPanel() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {tracks.map((track) => {
        const Icon = trackIcons[track.icon] ?? Gamepad2;
        return (
          <li key={track.id} className="rounded-md border border-base p-5">
            <Icon aria-hidden="true" className="size-7 text-accent" />
            <h3 className="mt-4 text-xl font-bold">{track.title}</h3>
            <p className="mt-1 text-sm font-medium">{track.tagline}</p>
            <p className="mt-2 text-sm leading-relaxed text-lo">
              {track.description}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
