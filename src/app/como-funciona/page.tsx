import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactSection, Faq, Process } from "@/components/Sections";
import { process } from "@/content/site";

export const metadata: Metadata = {
  title: "Como funciona",
  description: process.steps.map((s) => s.title).join(". ") + ".",
  alternates: { canonical: "/como-funciona" },
};

export default function Page() {
  return (
    <>
      <PageHero section="Como funciona" title={process.title} />
      <Process showHeader={false} />
      <Faq />
      <ContactSection />
    </>
  );
}
