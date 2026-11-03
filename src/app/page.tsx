import { Hero } from "@/components/Hero";
import { About, Areas, ContactSection, Faq, Intro, Process } from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Areas />
      <About />
      <Process />
      <Faq />
      <ContactSection />
    </>
  );
}
