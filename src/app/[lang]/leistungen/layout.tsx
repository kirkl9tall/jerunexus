import type { Metadata } from "next";
import { getDictionary } from "@/lib/translations";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";
  const title = isEn
    ? "Medical IT Services & Practice Support Switzerland | Jerumed Nexus"
    : "IT-Dienstleistungen & Support für Schweizer Arztpraxen | Jerumed Nexus";
  const description = isEn
    ? "Comprehensive healthcare IT services for Swiss medical practices: cybersecurity, practice networks, tomedo & Axenita EMR, lab middleware, and Swiss cloud backups."
    : "Ganzheitliche IT-Dienstleistungen für Schweizer Arztpraxen: FMH IT-Grundschutz, Praxisnetzwerke, tomedo & Axenita Integration, Praxislabor und Managed IT Services.";

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/${lang}/leistungen`,
      languages: {
        "x-default": "/de-CH/leistungen",
        "de-CH": "/de-CH/leistungen",
        "en": "/en/leistungen",
      },
    },
    openGraph: {
      title,
      description,
      url: `https://jerumed-nexus.ch/${lang}/leistungen`,
      siteName: "Jerumed Nexus",
      images: [
        {
          url: "https://jerumed-nexus.ch/brand/logo-mark-dark.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}

export default function LeistungenLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
