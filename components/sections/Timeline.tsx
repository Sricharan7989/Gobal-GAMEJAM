import SectionHeading from "@/components/ui/SectionHeading";
import { dayLabels, sectionHeadings, timeline } from "@/lib/content";
import { TimelineSection } from "./AnimatedSections";

const days = dayLabels.map((label, index) => ({
  label,
  items: timeline.filter((item) => item.day === index + 1),
}));

export default function Timeline() {
  return (
    <TimelineSection id="timeline" className="py-section lg:py-section-lg">
      <div className="mx-auto max-w-site px-6">
        <SectionHeading {...sectionHeadings.timeline} />
        <div className="relative mt-12 max-w-3xl">
          {/* Static track under the line that grows with scroll. */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1.5 w-0 border-l-2 border-base"
          />
          <div
            aria-hidden="true"
            className="timeline-line absolute inset-y-0 left-1.5 w-0.5 bg-accent"
          />
          {days.map((day) => (
            <div key={day.label} className="not-first:mt-12">
              <h3 className="pl-10 font-mono text-sm uppercase tracking-widest text-accent">
                {day.label}
              </h3>
              <span
                aria-hidden="true"
                data-day-divider
                className="mt-2 ml-10 block h-px w-24 origin-left bg-accent"
              />
              <ol className="mt-6 space-y-8">
                {day.items.map((item) => (
                  <li key={item.time} className="timeline-item relative pl-10">
                    <span
                      aria-hidden="true"
                      data-timeline-dot
                      className="absolute top-0.5 left-0 size-3.5 rounded-full border-2 border-accent bg-base"
                    />
                    <div data-timeline-text>
                      <time className="block font-mono text-sm text-lo">
                        {item.time}
                      </time>
                      <h4 className="mt-1 text-xl font-bold">{item.title}</h4>
                      <p className="mt-1 text-lo">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </TimelineSection>
  );
}
