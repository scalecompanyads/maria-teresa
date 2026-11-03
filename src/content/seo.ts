import type { Metadata } from "next";
import { brand, seo } from "./site";

/**
 * SEO das páginas.
 * Título e descrição da home vêm da copy aprovada (seção 09 do .md).
 * Os das páginas internas foram escritos a partir da copy — revisar com a cliente.
 */
export const pages = {
  home: {
    path: "/",
    title: seo.title,
    description: seo.description,
  },
  areas: {
    path: "/areas-de-atuacao",
    title: "Áreas de atuação: Família e Sucessões",
    description:
      "Guarda, convivência, pensão alimentícia, paternidade, divórcio, inventário, partilha de bens e herança. Conheça minhas áreas de atuação em Caçapava/SP.",
  },
  about: {
    path: "/sobre-mim",
    title: "Sobre mim",
    description:
      "Sou Maria Teresa Costa Veit, advogada inscrita na OAB/SP sob o nº 473.535, e atuo em Direito de Família e Sucessões em Caçapava/SP.",
  },
  process: {
    path: "/como-funciona",
    title: "Como funciona o atendimento",
    description:
      "Entenda como será nosso primeiro contato: você entra em contato, combinamos o atendimento, conversamos sobre sua situação e explico os próximos passos.",
  },
  faq: {
    path: "/duvidas-frequentes",
    title: "Dúvidas sobre Família e Sucessões",
    description:
      "Documentos, guarda, visitas, revisão e atraso de pensão alimentícia, divórcio extrajudicial, inventário em cartório e agendamento de consulta.",
  },
  contact: {
    path: "/contato",
    title: "Contato e agendamento",
    description:
      "Fale comigo pelo WhatsApp (12) 99769-2224 ou por e-mail. Atendimento em Direito de Família e Sucessões em Caçapava/SP, mediante agendamento.",
  },
} as const;

export type PageKey = keyof typeof pages;

/** Imagem de compartilhamento (WhatsApp, Facebook, LinkedIn, X…) — 1200 × 630. */
export const socialImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Maria Teresa Costa Veit, advogada de Família e Sucessões em Caçapava/SP",
  type: "image/jpeg",
};

/** Metadados completos de uma página (canonical, Open Graph e Twitter). */
export function pageMetadata(key: PageKey): Metadata {
  const page = pages[key];
  const isHome = key === "home";
  const fullTitle = isHome ? page.title : `${page.title} | ${brand.name}`;

  return {
    title: isHome ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: brand.name,
      url: page.path,
      title: fullTitle,
      description: page.description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: page.description,
      images: [{ url: socialImage.url, alt: socialImage.alt }],
    },
  };
}
