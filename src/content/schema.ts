import { siteUrl } from "@/app/site-url";
import { areas, brand, contact, faq, seo } from "./site";
import { pages, type PageKey } from "./seo";

/**
 * Dados estruturados (schema.org / JSON-LD).
 * Ajuda o Google a entender quem é a advogada, onde atende e o que faz.
 */

const abs = (path: string) => new URL(path, siteUrl).toString();

const ids = {
  website: abs("/#website"),
  attorney: abs("/#escritorio"),
  person: abs("/#maria-teresa"),
};

const sameAs = [contact.instagram.url, contact.facebook.url].filter(Boolean);

const serviceCatalog = (name: string, services: { title: string }[]) => ({
  "@type": "OfferCatalog",
  name,
  itemListElement: services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.title, areaServed: "Caçapava, SP" },
  })),
});

/** Grafo global: site, escritório (Attorney) e a advogada (Person). */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: abs("/"),
      name: brand.name,
      description: seo.description,
      inLanguage: "pt-BR",
      publisher: { "@id": ids.attorney },
    },
    {
      "@type": "Attorney",
      "@id": ids.attorney,
      name: `${brand.name} — Advogada de Família e Sucessões`,
      description: seo.description,
      url: abs("/"),
      image: abs("/og-image.jpg"),
      logo: abs("/icon-512.png"),
      telephone: "+55-12-99769-2224",
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Avenida Coronel Alcântara, 32 - Centro",
        addressLocality: "Caçapava",
        addressRegion: "SP",
        addressCountry: "BR",
      },
      areaServed: { "@type": "City", name: "Caçapava", containedInPlace: { "@type": "State", name: "São Paulo" } },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+55-12-99769-2224",
        contactType: "customer service",
        availableLanguage: "Portuguese",
        url: `https://wa.me/${contact.whatsappNumber}`,
      },
      knowsAbout: ["Direito de Família", "Direito das Sucessões", "Planejamento sucessório"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Áreas de atuação",
        itemListElement: [
          serviceCatalog(areas.family.title, areas.family.services),
          serviceCatalog(areas.succession.title, areas.succession.services),
          serviceCatalog(areas.planning.title, [{ title: areas.planning.title }]),
        ],
      },
      employee: { "@id": ids.person },
      ...(sameAs.length ? { sameAs } : {}),
    },
    {
      "@type": "Person",
      "@id": ids.person,
      name: brand.name,
      jobTitle: "Advogada de Família e Sucessões",
      description: "Advogada inscrita na OAB/SP sob o nº 473.535, com atuação em Direito de Família e Sucessões em Caçapava/SP.",
      url: abs("/sobre-mim"),
      image: abs("/images/maria-teresa-hero.png"),
      identifier: { "@type": "PropertyValue", propertyID: "OAB/SP", value: "473.535" },
      worksFor: { "@id": ids.attorney },
      knowsAbout: ["Direito de Família", "Direito das Sucessões"],
      address: { "@type": "PostalAddress", addressLocality: "Caçapava", addressRegion: "SP", addressCountry: "BR" },
      ...(sameAs.length ? { sameAs } : {}),
    },
  ],
};

const pageTypes: Partial<Record<PageKey, string>> = {
  about: "AboutPage",
  contact: "ContactPage",
  faq: "FAQPage",
};

const breadcrumbLabels: Record<PageKey, string> = {
  home: "Início",
  areas: "Áreas de atuação",
  about: "Sobre mim",
  process: "Como funciona",
  faq: "Dúvidas frequentes",
  contact: "Contato",
};

/** Página interna: WebPage (ou subtipo) + breadcrumb (+ perguntas, no FAQ). */
export function pageSchema(key: PageKey) {
  const page = pages[key];
  const url = abs(page.path);

  const webPage: Record<string, unknown> = {
    "@type": pageTypes[key] ?? "WebPage",
    "@id": `${url}#pagina`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.attorney },
    primaryImageOfPage: abs("/og-image.jpg"),
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  if (key === "faq") {
    webPage.mainEntity = faq.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    }));
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      webPage,
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: breadcrumbLabels.home, item: abs("/") },
          { "@type": "ListItem", position: 2, name: breadcrumbLabels[key], item: url },
        ],
      },
    ],
  };
}
