import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/content/seo";
import { pageSchema } from "@/content/schema";
import { About, ContactSection } from "@/components/Sections";
import { about } from "@/content/site";

export const metadata: Metadata = pageMetadata("about");

export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema("about")} />
      <PageHero section="Sobre mim" title={about.title} />
      <About showHeader={false} />
      <ContactSection />
    </>
  );
}
