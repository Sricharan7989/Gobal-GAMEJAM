import {
  ArrowRight,
  Blocks,
  Bot,
  Gamepad2,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import { sectionHeadings, trackCardCta, tracks } from "@/lib/content";
import { TracksSection } from "./AnimatedSections";

const icons: Record<string, LucideIcon> = {
  Gamepad2,
  Bot,
  Blocks,
  Lightbulb,
};

const accents: Record<string, string> = {
  accent: "text-accent",
};

export default function Tracks() {
  return (
    <TracksSection id="tracks" className="py-section lg:py-section-lg">
      <div className="mx-auto max-w-site px-6">
        <SectionHeading {...sectionHeadings.tracks} />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {tracks.map((track) => {
            const Icon = icons[track.icon] ?? Gamepad2;
            return (
              // Reveal moves the li, tilt rotates the child: no shared transform.
              <li key={track.id} data-track className="group">
                <div data-tilt className="relative h-full">
                  <span
                    aria-hidden="true"
                    className="accent-glow pointer-events-none absolute inset-0 rounded-lg border border-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                  <Card className="flex h-full flex-col">
                    <Icon
                      aria-hidden="true"
                      className={`size-8 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-112 ${accents[track.accent] ?? "text-accent"}`}
                    />
                    <h3 className="mt-6 text-2xl font-bold">{track.title}</h3>
                    <p className="mt-2 text-sm font-medium">{track.tagline}</p>
                    <p className="mt-3 mb-6 text-sm leading-relaxed text-lo">
                      {track.description}
                    </p>
                    {/* Not a link yet: there is no track detail page to point to. */}
                    <p className="mt-auto flex items-center justify-between border-t border-base pt-4 text-sm text-lo">
                      {trackCardCta}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </p>
                  </Card>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </TracksSection>
  );
}
