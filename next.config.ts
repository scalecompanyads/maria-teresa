import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // WebP: arquivos leves e conversão rápida na Vercel (AVIF demora mais no 1º acesso)
    formats: ["image/webp"],
    // Larguras geradas — sem as variantes gigantes (3840 px) que o site não usa
    deviceSizes: [640, 828, 1080, 1200, 1600, 2048],
    imageSizes: [32, 64, 128, 256, 384],
    // Imagens otimizadas ficam em cache por 31 dias
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
