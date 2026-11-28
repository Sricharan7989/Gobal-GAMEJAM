"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs, sectionHeadings } from "@/lib/content";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-section lg:py-section-lg">
      <div className="mx-auto max-w-site px-6">
        <div className="mx-auto max-w-3xl">
          <SectionHeading {...sectionHeadings.faq} align="center" />
          <div className="mt-12 border-t border-base">
            {faqs.map((faq, index) => {
              const open = openIndex === index;
              const Icon = open ? X : Plus;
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
                      <Icon
                        aria-hidden="true"
                        className="size-5 shrink-0 text-accent"
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    hidden={!open}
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
