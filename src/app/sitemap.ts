import type { MetadataRoute } from "next";

const BASE = "https://jerumed-nexus.ch";

// Only de-CH and en — de-DE was removed to eliminate duplicate content.
const LOCALES = ["de-CH", "en"] as const;

// Public marketing routes (portal + api are excluded — see robots.ts).
const PAGES = [
  "",
  "leistungen",
  "ueber-uns",
  "fallstudien",
  "technologie",
  "preise",
  "kontakt",
  "datenschutz",
  "impressum",
];

// High-leverage Regional & Specialty pages
const REGIONAL_PAGES = [
  "praxis-it-zuerich",
  "praxis-it-winterthur",
  "fmh-it-grundschutz-schweiz",
  "tomedo-support-schweiz",
];

// Service-detail slugs under /leistungen/[slug].
const SERVICE_SLUGS = [
  "it-sicherheit", "netzwerk", "server-cloud", "praxissoftware", "labor", "kommunikation",
  "backup", "website", "managed-it", "beratung", "telemedizin", "schulung",
];

// Case study slugs under /fallstudien/[slug].
const CASE_STUDY_SLUGS = [
  "tomedo-integration-zurich",
  "ndsg-compliance-medical-center",
];

const NOW = new Date().toISOString();

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const lang of LOCALES) {
    // Core pages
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
        priority: page === "" ? 1.0 : 0.8,
        alternates: { languages: alternates },
      });
    }

    // Regional & Specialty landing pages (high priority for organic ranking)
    for (const reg of REGIONAL_PAGES) {
      const url = `${BASE}/${lang}/${reg}`;
      const alternates: Record<string, string> = {};
      for (const altLang of LOCALES) {
        alternates[altLang] = `${BASE}/${altLang}/${reg}`;
      }
      alternates["x-default"] = `${BASE}/de-CH/${reg}`;

      entries.push({
        url,
        lastModified: NOW,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates: { languages: alternates },
      });
    }

    // Service detail pages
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

    // Case studies
    for (const slug of CASE_STUDY_SLUGS) {
      const url = `${BASE}/${lang}/fallstudien/${slug}`;
      const alternates: Record<string, string> = {};
      for (const altLang of LOCALES) {
        alternates[altLang] = `${BASE}/${altLang}/fallstudien/${slug}`;
      }
      alternates["x-default"] = `${BASE}/de-CH/fallstudien/${slug}`;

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
