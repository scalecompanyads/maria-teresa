import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { bodoni, manrope } from "./fonts";
import { siteUrl } from "./site-url";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { RevealObserver } from "@/components/RevealObserver";
import { JsonLd } from "@/components/JsonLd";
import { brand, seo } from "@/content/site";
import { pageMetadata } from "@/content/seo";
import { siteGraph } from "@/content/schema";

const home = pageMetadata("home");

export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s | ${brand.name}` },
  applicationName: brand.name,
  authors: [{ name: brand.name, url: "/sobre-mim" }],
  creator: brand.name,
  publisher: brand.name,
  category: "legal",
  keywords: [
    "advogada de família em Caçapava",
    "advogada Caçapava",
    "Direito de Família",
    "Direito das Sucessões",
    "guarda",
    "pensão alimentícia",
    "divórcio",
    "inventário",
    "herança",
    "Maria Teresa Costa Veit",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Cole o código do Google Search Console na variável NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  formatDetection: { email: false, address: false, telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#660B36",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${bodoni.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-loader"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MFQNL4PB"
          strategy="afterInteractive"
          async
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </head>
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
        <JsonLd data={siteGraph} />
      </body>
    </html>
  );
}
