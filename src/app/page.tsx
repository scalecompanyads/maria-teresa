import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { About, Areas, ContactSection, Faq, Intro, Process } from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Areas />
      <About />
      <Process />
      <Reviews />
      <Faq />
      <ContactSection />
    </>
  );
}
