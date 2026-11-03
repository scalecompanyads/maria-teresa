/**
 * URL pública do site (canonical, sitemap, Open Graph, dados estruturados).
 * Aceita NEXT_PUBLIC_SITE_URL com ou sem "https://" e com ou sem barra final.
 */
function normalize(value: string | undefined): string | null {
  const raw = value?.trim();
  if (!raw) return null;
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return null;
  }
}

export const siteUrl =
  normalize(process.env.NEXT_PUBLIC_SITE_URL) ??
  normalize(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
  "http://localhost:3000";
