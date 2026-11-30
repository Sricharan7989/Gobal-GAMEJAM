import Accordion from "@/components/ui/Accordion";
import { faqs } from "@/lib/content";

export default function FaqPanel() {
  return <Accordion items={faqs} />;
}
