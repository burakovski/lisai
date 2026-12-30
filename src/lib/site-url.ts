import { site } from "@/data/site";

/** Canonical origin for OG/Twitter (must be crawlable, not a gated *.vercel.app deployment URL). */
export function getSiteOrigin(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL === "1") {
    return site.previewOrigin;
  }
  return site.url;
}

export function absoluteUrl(path: string): string {
  return new URL(path, `${getSiteOrigin()}/`).toString();
}