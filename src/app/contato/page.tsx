import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/seo";
import { pageSchema } from "@/content/schema";
import { ContactSection } from "@/components/Sections";

export const metadata: Metadata = pageMetadata("contact");

export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema("contact")} />
      <PageHero title="Contato" />
      <ContactSection />
    </>
  );
}
