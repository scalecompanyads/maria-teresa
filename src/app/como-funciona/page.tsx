import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/seo";
import { pageSchema } from "@/content/schema";
import { ContactSection, Faq, Process } from "@/components/Sections";
import { process } from "@/content/site";

export const metadata: Metadata = pageMetadata("process");

export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema("process")} />
      <PageHero section="Como funciona" title={process.title} />
      <Process showHeader={false} />
      <Faq />
      <ContactSection />
    </>
  );
}
