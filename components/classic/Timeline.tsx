import { sectionHeadings, timeline } from "@/lib/content";
import { formatDay } from "@/lib/format";
import Section from "./Section";

const days = [...new Set(timeline.map((item) => item.day))].map((day) => ({
  day,
  items: timeline.filter((item) => item.day === day),
}));

export default function Timeline() {
  return (
    <Section id="timeline" {...sectionHeadings.timeline}>
      <div className="max-w-3xl space-y-12">
        {days.map(({ day, items }) => (
          <div key={day}>
            <h3 className="font-mono text-sm tracking-widest text-accent uppercase">
              {formatDay(day)}
            </h3>
            <ol className="mt-6 ml-1.5 border-l-2 border-base">
              {items.map((item) => (
                <li key={item.id} className="relative pb-8 pl-6 sm:pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-0.5 -left-2 size-3.5 rounded-full border-2 border-accent bg-base"
                  />
                  <time className="block font-mono text-sm text-lo">
                    {item.time}
                  </time>
                  <h4 className="mt-1 text-lg font-bold sm:text-xl">{item.title}</h4>
                  <p className="mt-1 text-lo">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
