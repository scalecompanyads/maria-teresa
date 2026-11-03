import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Areas, ContactSection } from "@/components/Sections";
import { areas } from "@/content/site";

export const metadata: Metadata = {
  title: "Áreas de atuação",
  description: areas.lead,
  alternates: { canonical: "/areas-de-atuacao" },
};

export default function Page() {
  return (
    <>
      <PageHero section="Áreas de atuação" title={areas.title} lead={areas.lead} />
      <Areas showHeader={false} />
      <ContactSection />
    </>
  );
}

