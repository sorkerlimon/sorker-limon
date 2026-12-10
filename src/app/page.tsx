import { About } from "@/components/about";
import { AiAgents } from "@/components/ai-agents";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Expertise } from "@/components/expertise";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { TechStrip } from "@/components/tech-strip";
import { Work } from "@/components/work";
import { Writing } from "@/components/writing";

export default function Home() {
  return (
    <>
      <JsonLd />
      <ScrollProgress />
      <SiteHeader />
      <main id="content">
        {/* Desktop/tablet: hero + strip share first screen. Mobile: strip sits below without forcing one viewport. */}
        <div className="flex flex-col md:min-h-[100svh]">
          <Hero />
          <TechStrip />
        </div>
        <Work />
        <About />
        <Expertise />
        <AiAgents />
        <Experience />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
