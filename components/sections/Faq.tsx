"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { useFaqAnimation } from "@/lib/animations/useFaqAnimation";
import { faqs, sectionHeadings } from "@/lib/content";

const INITIAL_OPEN = 0;

export default function Faq() {
  const scope = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(INITIAL_OPEN);
  useFaqAnimation(scope, openIndex);

  return (
    <section ref={scope} id="faq" className="py-section lg:py-section-lg">
      <div className="mx-auto max-w-site px-6">
        <div className="mx-auto max-w-3xl">
          <SectionHeading {...sectionHeadings.faq} align="center" />
          <div className="mt-12 border-t border-base">
            {faqs.map((faq, index) => {
              const open = openIndex === index;
              return (
                <div key={faq.question} className="border-b border-base">
                  <h3>
                    <button
                      type="button"
                      id={`faq-question-${index}`}
                      aria-expanded={open}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-lg font-medium hover:text-accent"
                    >
                      {faq.question}
                      <span data-faq-icon className="shrink-0 text-accent">
                        <Plus aria-hidden="true" className="size-5" />
                      </span>
                    </button>
                  </h3>
                  {/* Classes set only the first paint; GSAP owns it afterwards. */}
                  <div
                    id={`faq-answer-${index}`}
                    data-faq-panel
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    inert={!open}
                    className={`overflow-hidden ${index === INITIAL_OPEN ? "" : "h-0"}`}
                  >
                    <p className="pb-5 leading-relaxed text-lo">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
