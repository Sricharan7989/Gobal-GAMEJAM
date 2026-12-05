import { Plus } from "lucide-react";
import { faqs, sectionHeadings } from "@/lib/content";
import Section from "./Section";

export default function Faq() {
  return (
    <Section id="faq" {...sectionHeadings.faq}>
      <div className="max-w-3xl border-t border-base">
        {faqs.map((item) => (
          <details key={item.id} className="group border-b border-base">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus
                aria-hidden="true"
                className="size-5 shrink-0 text-accent group-open:rotate-45"
              />
            </summary>
            <p className="pb-5 leading-relaxed text-lo">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
