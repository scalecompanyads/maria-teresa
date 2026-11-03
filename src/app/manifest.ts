import type { MetadataRoute } from "next";
import { brand, seo } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: "Maria Teresa",
    description: seo.description,
    lang: "pt-BR",
    start_url: "/",
    display: "browser",
    background_color: "#F7F5F5",
    theme_color: "#660B36",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
