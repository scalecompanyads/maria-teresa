import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PageCta, WhatsAppCta } from "@/components/CtaLink";
import { hero } from "@/content/site";

export const metadata: Metadata = {
  title: "Página não encontrada",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageHero title="Página não encontrada" />
      <section className="section">
        <div className="container not-found__actions">
          <PageCta label="Início" href="/" variant="outline" />
          <WhatsAppCta label={hero.primaryCta} />
        </div>
      </section>
    </>
  );
}
