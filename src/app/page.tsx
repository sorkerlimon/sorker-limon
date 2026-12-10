import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { Skills } from "@/components/skills";
import { Work } from "@/components/work";
import { Writing } from "@/components/writing";

export default function Home() {
  return (
    <>
      <JsonLd />
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <About />
        <Experience />
        <Skills />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
