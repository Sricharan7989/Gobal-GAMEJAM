import About from "@/components/sections/About";
import CtaFooter from "@/components/sections/CtaFooter";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import Prizes from "@/components/sections/Prizes";
import Sponsors from "@/components/sections/Sponsors";
import Timeline from "@/components/sections/Timeline";
import Tracks from "@/components/sections/Tracks";

export default function ClassicSite() {
  return (
    <>
      <main>
        <Hero />
        <About />
        <Tracks />
        <Timeline />
        <Prizes />
        <Sponsors />
        <Faq />
      </main>
      <CtaFooter />
    </>
  );
}
