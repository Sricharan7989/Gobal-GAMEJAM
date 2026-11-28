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
    <section id="tracks" className="py-section lg:py-section-lg">
      <div className="mx-auto max-w-site px-6">
        <SectionHeading {...sectionHeadings.tracks} />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {tracks.map((track) => {
            const Icon = icons[track.icon] ?? Gamepad2;
            return (
              <li key={track.id}>
                <Card className="flex h-full flex-col">
                  <Icon
                    aria-hidden="true"
                    className={`size-8 ${accents[track.accent] ?? "text-accent"}`}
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
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
