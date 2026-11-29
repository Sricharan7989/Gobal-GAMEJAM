import { Suspense } from "react";
import RegisterButton from "@/components/ui/RegisterButton";
import { cta } from "@/lib/content";
import { CtaFooterMotion } from "./AnimatedSections";
import CtaAvailability, { CtaDescription } from "./CtaAvailability";
import Footer from "./Footer";

export default function CtaFooter() {
  return (
    <CtaFooterMotion>
      <section id="cta" className="py-section lg:py-section-lg">
        <div className="mx-auto flex max-w-site flex-col items-center px-6 text-center">
          <h2
            data-cta-title
            className="max-w-4xl text-[clamp(2.25rem,1rem+5vw,4.5rem)] leading-[1.05] font-bold tracking-tight text-balance"
          >
            {cta.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg text-lo">
            <Suspense fallback={cta.description}>
              <CtaDescription />
            </Suspense>
          </p>
          <div className="mt-10">
            <RegisterButton size="lg">{cta.button}</RegisterButton>
          </div>
          {/* Height reserved so the streamed line cannot push the footer. */}
          <div
            data-availability
            className="mt-6 min-h-10 text-sm text-lo sm:min-h-5"
          >
            <Suspense fallback={<p>{cta.statsLoading}</p>}>
              <CtaAvailability />
            </Suspense>
          </div>
        </div>
      </section>
      <Footer />
    </CtaFooterMotion>
  );
}
