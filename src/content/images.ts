/**
 * Imagens do site.
 *
 * Para trocar um placeholder por uma foto: coloque o arquivo em /public/images
 * e preencha o `src` correspondente (ex.: "/images/hero-desktop.jpg").
 * Enquanto `src` for null, o site mostra um placeholder com o tamanho sugerido.
 */

export type ImageSlotConfig = {
  src: string | null;
  alt: string;
  /** Tamanho recomendado — aparece no placeholder. */
  hint: string;
  /** Ponto focal da foto (CSS object-position). */
  position?: string;
};

export const images = {
  // Hero desktop (≥ 960 px): retrato recortado (PNG transparente), à direita, colado embaixo.
  heroPortrait: {
    src: "/images/maria-teresa-hero.png",
    alt: "Maria Teresa Costa Veit",
    hint: "Retrato recortado · PNG transparente · 1218 × 1786",
  },
  // Hero mobile/tablet (< 960 px): imagem de fundo.
  heroMobile: { src: "/images/dra-maria-3.png", alt: "", hint: "Hero mobile · 1080 × 1920 · retrato", position: "center" },

  intro: { src: "/images/maria-3.png", alt: "", hint: "Retrato ou ambiente · 1200 × 1500" },
  family: { src: "/images/direito-da-familia.jpg", alt: "", hint: "Direito de Família · 1400 × 1750" },
  band: { src: "/images/19814.jpg", alt: "", hint: "Faixa panorâmica · 2400 × 1000" },
  succession: { src: "/images/7919.jpg", alt: "", hint: "Direito das Sucessões · 1400 × 1750" },
  about: { src: "/images/maria-4.png", alt: "Maria Teresa Costa Veit", hint: "Retrato da advogada · 1200 × 1600" },
  contact: { src: "/images/contato.png", alt: "", hint: "Escritório ou detalhe · 1400 × 1750" },
} satisfies Record<string, ImageSlotConfig>;

export type ImageKey = keyof typeof images;
