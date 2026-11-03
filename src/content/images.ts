/**
 * Imagens do site.
 *
 * Para trocar um placeholder por uma foto: coloque o arquivo em /public/images
 * e preencha o `src` correspondente (ex.: "/images/hero-desktop.webp").
 * Padrão: WebP, nome em minúsculas-com-hífen, no máximo ~1200 px de largura
 * (faixa panorâmica: ~2000 px).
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
  // Hero desktop (≥ 960 px): retrato recortado (WebP transparente), à direita, colado embaixo.
  heroPortrait: {
    src: "/images/hero-retrato.webp",
    alt: "Maria Teresa Costa Veit",
    hint: "Retrato recortado · WebP transparente · 1170 × 1716",
  },
  // Hero mobile/tablet (< 960 px): imagem de fundo.
  heroMobile: { src: "/images/hero-mobile.webp", alt: "", hint: "Hero mobile · 1080 × 1920 · retrato", position: "center" },

  intro: { src: "/images/introducao.webp", alt: "", hint: "Retrato ou ambiente · 1200 × 1500" },
  family: { src: "/images/direito-de-familia.webp", alt: "", hint: "Direito de Família · 1400 × 1750" },
  band: { src: "/images/faixa.webp", alt: "", hint: "Faixa panorâmica · 2400 × 1000" },
  succession: { src: "/images/direito-das-sucessoes.webp", alt: "", hint: "Direito das Sucessões · 1400 × 1750" },
  about: { src: "/images/sobre-mim.webp", alt: "Maria Teresa Costa Veit", hint: "Retrato da advogada · 1200 × 1600" },
  contact: { src: "/images/contato.webp", alt: "", hint: "Escritório ou detalhe · 1400 × 1750" },
} satisfies Record<string, ImageSlotConfig>;

export type ImageKey = keyof typeof images;
