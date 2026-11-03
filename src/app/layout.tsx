import type { Metadata, Viewport } from "next";
import "./globals.css";
import { bodoni, manrope } from "./fonts";
import { siteUrl } from "./site-url";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { RevealObserver } from "@/components/RevealObserver";
import { brand, contact, seo } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s | ${brand.name}` },
  description: seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: brand.name,
    title: seo.title,
    description: seo.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#660B36",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: brand.name,
  description: seo.description,
  url: siteUrl,
  telephone: "+55 12 99769-2224",
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenida Coronel Alcântara, 32, Centro",
    addressLocality: "Caçapava",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: "Caçapava/SP",
  knowsAbout: ["Direito de Família", "Direito das Sucessões"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${bodoni.variable}`}>
      <body>
        {/* Sem JavaScript, nada fica escondido à espera da animação */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}[data-reveal] > *{transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <RevealObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
