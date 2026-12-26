import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales } from "@/lib/translations";
import LocalePersist from "@/components/LocalePersist";

const LOCALES = ['de-CH', 'en'] as const;
type Locale = (typeof LOCALES)[number];

// ne génère QUE les langues valides
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// tout paramètre non généré → 404 au lieu d'un rendu
export const dynamicParams = false;

function getOgLocale(lang: string): string {
  if (lang === "en") return "en_CH";
  if (lang === "de-DE") return "de_DE";
  return "de_CH";
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!LOCALES.includes(lang as Locale)) {
    notFound();
  }
  const isEn = lang === "en";

  return {
    title: {
      default: isEn ? "Jerumed Nexus | IT Solutions for Healthcare" : "IT-Support & Services für Arztpraxen in der Schweiz | Jerumed Nexus",
      template: "%s | Jerumed Nexus",
    },
    description: isEn
      ? "Professional IT services for medical practices in Switzerland. Cybersecurity, network, EMR integration, lab middleware and managed IT."
      : "Premium IT-Support für Schweizer Arztpraxen: FMH IT-Grundschutz, tomedo & Axenita Integration, Praxissoftware & nDSG-konforme IT.",
    keywords: isEn 
      ? ["Medical IT Support Switzerland", "Healthcare IT Services Zurich", "tomedo Support Switzerland", "Practice IT Switzerland", "Medical Practice IT Security", "Swiss Healthcare IT Infrastructure"] 
      : ["IT-Support für Arztpraxen", "Praxis-IT Schweiz", "Praxis IT Zürich", "Praxis IT Winterthur", "tomedo Support Schweiz", "tomedo Migration Zürich", "FMH IT-Grundschutz", "FMH IT-Sicherheitsaudit", "nDSG Arztpraxis", "Praxissoftware Integration", "Arztpraxis Netzwerk einrichten", "Managed IT Services Arztpraxis"],
    metadataBase: new URL("https://jerumed-nexus.ch"),
    alternates: {
      languages: {
        "x-default": "/de-CH",
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`]))
      },
    },
    openGraph: {
      title: isEn ? "Jerumed Nexus | IT Solutions for Healthcare" : "IT-Support & Services für Arztpraxen in der Schweiz | Jerumed Nexus",
      description: isEn
        ? "Professional IT services for medical practices in Switzerland. Cybersecurity, network, EMR integration, lab middleware and managed IT."
        : "Premium IT-Support für Schweizer Arztpraxen: FMH IT-Grundschutz, tomedo & Axenita Integration, Praxissoftware & nDSG-konforme IT.",
      url: `https://jerumed-nexus.ch/${lang}`,
      siteName: "Jerumed Nexus",
      locale: getOgLocale(lang),
      type: "website",
      images: [
        {
          url: "https://jerumed-nexus.ch/brand/logo-mark-dark.png",
          width: 1200,
          height: 630,
          alt: "Jerumed Nexus — IT Solutions for Healthcare",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isEn ? "Jerumed Nexus | IT Solutions for Healthcare" : "IT-Support & Services für Arztpraxen in der Schweiz | Jerumed Nexus",
      description: isEn
        ? "Professional IT services for medical practices in Switzerland."
        : "Premium IT-Support für Schweizer Arztpraxen: FMH IT-Grundschutz, tomedo & Axenita Integration, Praxissoftware & nDSG-konforme IT.",
      images: ["https://jerumed-nexus.ch/brand/logo-mark-dark.png"],
    },
  };
}

export default async function LangLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!LOCALES.includes(lang as Locale)) {
    notFound();
  }
  const isEn = lang === "en";

  // Schema.org structured data — helps search engines understand the business
  // (and backs the "Schema.org medical markup" we offer as a service).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService", "ITService"],
    "@id": "https://jerumed-nexus.ch/#organization",
    name: "Jerumed Nexus",
    url: "https://jerumed-nexus.ch",
    logo: "https://jerumed-nexus.ch/brand/logo-mark-dark.png",
    telephone: "+41 44 50 56 207",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+41 44 50 56 207",
      contactType: "customer service",
      email: "support@jerumed-nexus.ch",
      availableLanguage: ["German", "English"]
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"], opens: "07:00", closes: "22:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "18:00" },
    ],
    priceRange: "$$",
    foundingDate: "2024",
    sameAs: [],
    description: isEn
      ? "Specialised IT partner for Swiss medical practices: secure Swiss-hosted infrastructure, medical software integration, automation and compliance."
      : "Spezialisierter IT-Partner für das Gesundheitswesen in der Schweiz. Premium IT-Support für Arztpraxen, tomedo & Axenita Praxissoftware Integration, FMH IT-Grundschutz und nDSG-Konformität.",
    areaServed: [
      { "@type": "Country", name: "Switzerland" },
      { "@type": "AdministrativeArea", name: "Kanton Zürich" },
      { "@type": "City", name: "Zürich" },
      { "@type": "City", name: "Winterthur" },
    ],
    address: { "@type": "PostalAddress", addressLocality: "Zürich", addressRegion: "ZH", addressCountry: "CH" },
    currenciesAccepted: "CHF",
    paymentAccepted: ["Bank Transfer", "Invoice"],
    email: "support@jerumed-nexus.ch",
    inLanguage: isEn ? "en" : "de-CH",
    availableLanguage: ["de-CH", "en"],
    knowsAbout: [
      "IT-Support für Arztpraxen", "Praxissoftware Integration", "FMH IT-Grundschutz Audit", "Cybersecurity Arztpraxis", 
      "Medizinisches Netzwerk", "tomedo Support Schweiz", "axenita praxissoftware", "Labor-Middleware HL7", 
      "Premium IT Service Schweiz", "Managed IT Services Medizin"
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT Services für Arztpraxen",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "IT-Sicherheit & FMH IT-Grundschutz" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Praxissoftware & tomedo Integration" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Labor-Middleware & HL7/ASTM Anbindung" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Swiss-Hosted Cloud & Backup (nDSG konform)" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Managed IT Services für Arztpraxen" } }
      ]
    }
  };

  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://jerumed-nexus.ch/#website",
    name: "Jerumed Nexus",
    url: "https://jerumed-nexus.ch",
    inLanguage: isEn ? "en" : "de-CH",
    publisher: { "@id": "https://jerumed-nexus.ch/#organization" },
  };

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }} />
      <LocalePersist lang={lang} />
      {children}
    </>
  );
}
