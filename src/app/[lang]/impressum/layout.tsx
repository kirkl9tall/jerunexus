import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";

  return {
    title: { absolute: isEn ? "Legal Notice & Impressum | Jerumed Nexus" : "Impressum | Jerumed Nexus" },
    description: isEn
      ? "Legal information and company details for Jerumed Nexus in Switzerland."
      : "Rechtliche Hinweise und Angaben gemäss Schweizer Recht für Jerumed Nexus.",
    alternates: {
      canonical: `/${lang}/impressum`,
      languages: {
        "x-default": "/de-CH/impressum",
        "de-CH": "/de-CH/impressum",
        "en": "/en/impressum",
      },
    },
  };
}

export default function ImpressumLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
