import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";

  return {
    title: { absolute: isEn ? "Technology Stack & Medical Integrations | Jerumed Nexus" : "Technologie & Medizintechnik-Integration | Jerumed Nexus" },
    description: isEn
      ? "Our technology stack for healthcare: HL7, ASTM, tomedo, Swiss Cloud, WireGuard, and OPNsense firewall security."
      : "Unser Technologiestack für Arztpraxen: HL7, ASTM, tomedo, Swiss Cloud, WireGuard VPN und OPNsense für höchste Ausfallsicherheit.",
    alternates: {
      canonical: `/${lang}/technologie`,
      languages: {
        "x-default": "/de-CH/technologie",
        "de-CH": "/de-CH/technologie",
        "en": "/en/technologie",
      },
    },
  };
}

export default function TechnologieLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
