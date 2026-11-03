import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { About, ContactSection } from "@/components/Sections";
import { about } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre mim",
  description: about.paragraphs[0],
  alternates: { canonical: "/sobre-mim" },
};

export default function Page() {
  return (
    <>
      <PageHero section="Sobre mim" title={about.title} />
      <About showHeader={false} />
      <ContactSection />
    </>
  );
}
