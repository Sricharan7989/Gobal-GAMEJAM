import { Gamepad2 } from "lucide-react";
import { trackIcons } from "@/components/ui/trackIcons";
import { sectionHeadings, tracks } from "@/lib/content";
import Section from "./Section";

export default function Tracks() {
  return (
    <Section id="tracks" {...sectionHeadings.tracks}>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tracks.map((track) => {
          const Icon = trackIcons[track.icon] ?? Gamepad2;
          return (
            <li
              key={track.id}
              className="rounded-lg border border-base bg-raised p-6 transition-colors hover:border-accent"
            >
              <Icon aria-hidden="true" className="size-8 text-accent" />
              <h3 className="mt-5 text-2xl font-bold">{track.title}</h3>
              <p className="mt-2 text-sm font-medium">{track.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-lo">
                {track.description}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
