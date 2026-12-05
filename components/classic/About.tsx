import { about } from "@/lib/content";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow={about.eyebrow} title={about.heading}>
      <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
        <div className="space-y-5 leading-relaxed text-lo">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="space-y-4 self-start rounded-lg border border-base bg-raised p-6">
          {about.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 size-2 shrink-0 bg-accent"
              />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
