import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs, sectionHeadings } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" className="py-section lg:py-section-lg">
      <div className="mx-auto max-w-site px-6">
        <div className="mx-auto max-w-3xl">
          <SectionHeading {...sectionHeadings.faq} align="center" />
          <div className="mt-12">
            <Accordion items={faqs} />
          </div>
        </div>
      </div>
    </section>
  );
}
