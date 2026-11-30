import { ImageIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { about } from "@/lib/content";
import { AboutSection } from "./AnimatedSections";

export default function About() {
  return (
    <AboutSection id="about" className="py-section lg:py-section-lg">
      <div className="mx-auto grid max-w-site items-center gap-12 px-6 md:grid-cols-2 lg:gap-20">
        <div
          data-about-image
          className="mx-auto flex aspect-[4/5] w-full max-w-md flex-col items-center justify-center gap-3 rounded-lg border border-base bg-raised text-lo md:max-w-none"
        >
          <ImageIcon aria-hidden="true" className="size-8" />
          <p className="text-sm">{about.imageLabel}</p>
        </div>

        <div>
          <SectionHeading eyebrow={about.eyebrow} title={about.heading} />
          {about.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              data-about-text
              className="mt-6 leading-relaxed text-lo"
            >
              {paragraph}
            </p>
          ))}
          <ul data-about-list className="mt-8 space-y-4">
            {about.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span
                  aria-hidden="true"
                  data-bullet-marker
                  className="mt-2 size-2 shrink-0 bg-accent"
                />
                <span data-bullet-text>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AboutSection>
  );
}
