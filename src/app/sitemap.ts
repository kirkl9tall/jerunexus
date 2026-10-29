import type { MetadataRoute } from "next";

const BASE = "https://jerumed-nexus.ch";

// Only de-CH and en — de-DE was removed to eliminate duplicate content.
const LOCALES = ["de-CH", "en"] as const;

// Public marketing routes (portal + api are excluded — see robots.ts).
const PAGES = ["", "leistungen", "ueber-uns", "fallstudien", "technologie", "preise", "kontakt", "datenschutz", "impressum"];
// Service-detail slugs under /leistungen/[slug].
const SERVICE_SLUGS = [
  "it-sicherheit", "netzwerk", "server-cloud", "praxissoftware", "labor", "kommunikation",
  "backup", "website", "managed-it", "beratung", "telemedizin", "schulung",
];

const NOW = new Date().toISOString();

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of LOCALES) {
    for (const page of PAGES) {
      const url = `${BASE}/${lang}${page ? `/${page}` : ""}`;
      const alternates: Record<string, string> = {};
      for (const altLang of LOCALES) {
        alternates[altLang] = `${BASE}/${altLang}${page ? `/${page}` : ""}`;
      }
      alternates["x-default"] = `${BASE}/de-CH${page ? `/${page}` : ""}`;

      entries.push({
        url,
        lastModified: NOW,
        changeFrequency: "weekly",
        priority: page === "" ? 1 : 0.8,
        alternates: { languages: alternates },
      });
    }
    for (const slug of SERVICE_SLUGS) {
      const url = `${BASE}/${lang}/leistungen/${slug}`;
      const alternates: Record<string, string> = {};
      for (const altLang of LOCALES) {
        alternates[altLang] = `${BASE}/${altLang}/leistungen/${slug}`;
      }
      alternates["x-default"] = `${BASE}/de-CH/leistungen/${slug}`;

      entries.push({
        url,
        lastModified: NOW,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: alternates },
      });
    }
  }
  return entries;
}
