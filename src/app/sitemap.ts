import type { MetadataRoute } from "next";
import { pages } from "@/content/seo";
import { siteUrl } from "./site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return Object.entries(pages).map(([key, page]) => ({
    url: new URL(page.path, siteUrl).toString(),
    lastModified,
    changeFrequency: "monthly",
    priority: key === "home" ? 1 : key === "areas" ? 0.9 : 0.7,
    ...(key === "home" || key === "about"
      ? { images: [new URL("/images/maria-teresa-hero.png", siteUrl).toString()] }
      : {}),
  }));
}
