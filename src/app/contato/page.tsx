import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/Sections";
import { contactSection } from "@/content/site";

export const metadata: Metadata = {
  title: "Contato",
  description: contactSection.text,
  alternates: { canonical: "/contato" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Contato" />
      <ContactSection />
    </>
  );
}
