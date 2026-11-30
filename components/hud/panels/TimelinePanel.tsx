import { timeline } from "@/lib/content";
import { formatDay } from "@/lib/format";

const days = [...new Set(timeline.map((item) => item.day))].map((day) => ({
  label: formatDay(day),
  items: timeline.filter((item) => item.day === day),
}));

export default function TimelinePanel() {
  return days.map((day) => (
    <section key={day.label} className="not-first:mt-8">
      <h3 className="font-mono text-sm tracking-widest text-accent uppercase">
        {day.label}
      </h3>
      <ol className="mt-4 ml-1.5 space-y-5 border-l-2 border-base pl-6">
        {day.items.map((item) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1 -left-8 size-3.5 rounded-full border-2 border-accent bg-base"
            />
            <time className="block font-mono text-sm text-lo">{item.time}</time>
            <h4 className="font-bold">{item.title}</h4>
            <p className="text-sm text-lo">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  ));
}
