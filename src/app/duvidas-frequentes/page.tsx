import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/seo";
import { pageSchema } from "@/content/schema";
import { ContactSection, Faq } from "@/components/Sections";
import { faq } from "@/content/site";

export const metadata: Metadata = pageMetadata("faq");

export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema("faq")} />
      <PageHero section="Dúvidas frequentes" title={faq.title} />
      <Faq showHeader={false} />
      <ContactSection />
    </>
  );
}
