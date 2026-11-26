import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { legalPages } from "@/components/layout/legalPages";

export default function sitemap(): MetadataRoute.Sitemap {
  // Absolute URLs are required; until the production domain is confirmed
  // (NEXT_PUBLIC_SITE_URL) the sitemap falls back to localhost.
  const base = siteConfig.url ?? "http://localhost:3000";
  return [
    {
      url: `${base}/`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...legalPages.map((p) => ({
      url: `${base}${p.href}`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
