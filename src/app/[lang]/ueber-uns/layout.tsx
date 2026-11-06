import type { Metadata } from "next";
import { getDictionary } from "@/lib/translations";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang);
  const isEn = lang === "en";

  return {
    title: { absolute: isEn ? "About Jerumed Nexus | Healthcare IT Partner Switzerland" : "Über Jerumed Nexus | Spezialisierter IT-Partner für Schweizer Praxen" },
    description: isEn
      ? "Learn more about Jerumed Nexus: our healthcare IT team, our experience with Swiss medical practices, and our mission."
      : "Erfahren Sie mehr über Jerumed Nexus: Unser Team für Medizin-IT, Praxiserfahrung in der Schweiz, FMH IT-Grundschutz und nDSG.",
    alternates: {
      canonical: `/${lang}/ueber-uns`,
      languages: {
        "x-default": "/de-CH/ueber-uns",
        "de-CH": "/de-CH/ueber-uns",
        "en": "/en/ueber-uns",
      },
    },
  };
}

export default function UeberUnsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
