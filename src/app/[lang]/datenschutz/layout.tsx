import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";

  return {
    title: { absolute: isEn ? "Privacy Policy (nDSG / GDPR) | Jerumed Nexus" : "Datenschutzerklärung (nDSG) | Jerumed Nexus" },
    description: isEn
      ? "Information on data protection and processing in accordance with the Swiss Data Protection Act (nDSG)."
      : "Informationen zum Datenschutz und zur Datenverarbeitung gemäss dem neuen Schweizer Datenschutzgesetz (nDSG).",
    alternates: {
      canonical: `/${lang}/datenschutz`,
      languages: {
        "x-default": "/de-CH/datenschutz",
        "de-CH": "/de-CH/datenschutz",
        "en": "/en/datenschutz",
      },
    },
  };
}

export default function DatenschutzLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
