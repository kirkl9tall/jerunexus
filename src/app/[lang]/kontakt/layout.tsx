import type { Metadata } from "next";
import { getDictionary } from "@/lib/translations";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang);
  const isEn = lang === "en";

  return {
    title: { absolute: isEn ? "Contact & Live Support | Jerumed Nexus" : "Kontakt & IT-Support für Arztpraxen | Jerumed Nexus" },
    description: isEn
      ? "Get in touch with Jerumed Nexus. Medical IT support, practice consultation, hotline: +41 44 50 56 207."
      : "Kontaktieren Sie Jerumed Nexus: Persönlicher IT-Support für Arztpraxen in Zürich und der Schweiz. Hotline: +41 44 50 56 207.",
    alternates: {
      canonical: `/${lang}/kontakt`,
      languages: {
        "x-default": "/de-CH/kontakt",
        "de-CH": "/de-CH/kontakt",
        "en": "/en/kontakt",
      },
    },
  };
}

export default function KontaktLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
