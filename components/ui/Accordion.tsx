"use client";

import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { useFaqAnimation } from "@/lib/animations/useFaqAnimation";
import type { FaqItem } from "@/lib/types";

const INITIAL_OPEN = 0;

/** One answer open at a time. */
export default function Accordion({ items }: { items: FaqItem[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const prefix = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(INITIAL_OPEN);
  useFaqAnimation(scope, openIndex);

  return (
    <div ref={scope} className="border-t border-base">
      {items.map((item, index) => {
        const open = openIndex === index;
        const question = `${prefix}-${item.id}-question`;
        const answer = `${prefix}-${item.id}-answer`;
        return (
          <div key={item.id} className="border-b border-base">
            <h3>
              <button
                type="button"
                id={question}
                aria-expanded={open}
                aria-controls={answer}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-lg font-medium hover:text-accent"
              >
                {item.question}
                <span data-faq-icon className="shrink-0 text-accent">
                  <Plus aria-hidden="true" className="size-5" />
                </span>
              </button>
            </h3>
            {/* Classes set only the first paint; GSAP owns it afterwards. */}
            <div
              id={answer}
              data-faq-panel
              role="region"
              aria-labelledby={question}
              inert={!open}
              className={`overflow-hidden ${index === INITIAL_OPEN ? "" : "h-0"}`}
            >
              <p className="pb-5 leading-relaxed text-lo">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
