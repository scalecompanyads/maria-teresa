import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactSection, Faq } from "@/components/Sections";
import { faq } from "@/content/site";

export const metadata: Metadata = {
  title: "Dúvidas frequentes",
  description: faq.items[0].a,
  alternates: { canonical: "/duvidas-frequentes" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
};

export default function Page() {
  return (
    <>
      <PageHero section="Dúvidas frequentes" title={faq.title} />
      <Faq showHeader={false} />
      <ContactSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
