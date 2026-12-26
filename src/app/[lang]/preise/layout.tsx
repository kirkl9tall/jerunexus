import type { Metadata } from "next";
import { getDictionary } from "@/lib/translations";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";

  return {
    title: { absolute: isEn ? "Pricing & IT Service Packages | Jerumed Nexus" : "Preise & IT-Service-Pakete für Arztpraxen | Jerumed Nexus" },
    description: isEn
      ? "Transparent pricing for medical practice IT in Switzerland. Essential, Professional, and Enterprise packages for doctors and clinics."
      : "Transparente Preise für Praxis-IT in der Schweiz: Essential, Professional und Enterprise Pakete mit garantierten Reaktionszeiten und nDSG-Konformität.",
    alternates: {
      canonical: `/${lang}/preise`,
      languages: {
        "x-default": "/de-CH/preise",
        "de-CH": "/de-CH/preise",
        "en": "/en/preise",
      },
    },
  };
}

export default function PreiseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
