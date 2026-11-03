import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/seo";
import { pageSchema } from "@/content/schema";
import { Areas, ContactSection } from "@/components/Sections";
import { areas } from "@/content/site";

export const metadata: Metadata = pageMetadata("areas");

export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema("areas")} />
      <PageHero section="Áreas de atuação" title={areas.title} lead={areas.lead} />
      <Areas showHeader={false} />
      <ContactSection />
    </>
  );
}

