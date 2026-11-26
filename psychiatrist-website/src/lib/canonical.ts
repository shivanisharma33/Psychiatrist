import { siteConfig } from "@/config/site";

/** Canonical alternates only once the production domain is configured. */
export function canonical(path: string) {
  return siteConfig.url ? { alternates: { canonical: path } } : {};
}
