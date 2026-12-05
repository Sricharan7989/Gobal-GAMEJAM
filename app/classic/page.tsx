import type { Metadata } from "next";
import About from "@/components/classic/About";
import Cta from "@/components/classic/Cta";
import Faq from "@/components/classic/Faq";
import Footer from "@/components/classic/Footer";
import Hero from "@/components/classic/Hero";
import Prizes from "@/components/classic/Prizes";
import Sponsors from "@/components/classic/Sponsors";
import Team from "@/components/classic/Team";
import Timeline from "@/components/classic/Timeline";
import Tracks from "@/components/classic/Tracks";
import { classicPath, event, hero } from "@/lib/content";

const title = `${event.name} · ${hero.eyebrow}`;
const description = `${hero.subheadline} ${event.dates}, ${event.venue}, ${event.city}.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: event.name,
    type: "website",
    url: classicPath,
  },
  twitter: { card: "summary", title, description },
};

export default function ClassicSite() {
  return (
    <>
      <main id="content" tabIndex={-1}>
        <Hero />
        <About />
        <Tracks />
        <Timeline />
        <Prizes />
        <Team />
        <Sponsors />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
