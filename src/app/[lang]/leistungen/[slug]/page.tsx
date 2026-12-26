import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/ServiceDetail";
import { getDictionary } from "@/lib/translations";

const SLUGS = [
  "it-sicherheit", "netzwerk", "server-cloud", "praxissoftware", "labor",
  "kommunikation", "backup", "website", "managed-it", "beratung",
  "telemedizin", "schulung",
];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!SLUGS.includes(slug)) {
    notFound();
  }
  const t = getDictionary(lang);
  const page = (t.servicePages as Record<string, { title: string; metaTitle?: string; metaDesc?: string; heroSub: string } | undefined>)[slug];
  const isEn = lang === "en";
  const metaTitle = page?.metaTitle ?? (isEn ? `${page?.title ?? t.services.tag} for Swiss Medical Practices | Jerumed Nexus` : `${page?.title ?? t.services.tag} für Schweizer Arztpraxen | Jerumed Nexus`);
  const metaDesc = page?.metaDesc ?? page?.heroSub ?? t.services.title.replace("\n", " ");

  return {
    title: { absolute: metaTitle },
    description: metaDesc,
    alternates: {
      canonical: `/${lang}/leistungen/${slug}`,
      languages: {
        "de-CH": `/de-CH/leistungen/${slug}`,
        "en": `/en/leistungen/${slug}`,
        "x-default": `/de-CH/leistungen/${slug}`,
      },
    },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: `https://jerumed-nexus.ch/${lang}/leistungen/${slug}`,
      siteName: "Jerumed Nexus",
      images: [
        {
          url: "https://jerumed-nexus.ch/brand/logo-mark-dark.png",
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!SLUGS.includes(slug)) {
    notFound();
  }
  const t = getDictionary(lang);
  const page = (t.servicePages as Record<string, { title: string; heroSub: string } | undefined>)[slug];
  const serviceItem = t.services.items.find((s) => s.slug === slug);

  // Schema.org Service + BreadcrumbList for rich results
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page?.title ?? serviceItem?.t ?? slug,
    description: page?.heroSub ?? serviceItem?.d ?? "",
    provider: {
      "@type": "Organization",
      "@id": "https://jerumed-nexus.ch/#organization",
      name: "Jerumed Nexus",
      url: "https://jerumed-nexus.ch",
    },
    areaServed: { "@type": "Country", name: "Switzerland" },
    url: `https://jerumed-nexus.ch/${lang}/leistungen/${slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://jerumed-nexus.ch/${lang}` },
      { "@type": "ListItem", position: 2, name: t.services.tag, item: `https://jerumed-nexus.ch/${lang}/leistungen` },
      { "@type": "ListItem", position: 3, name: page?.title ?? serviceItem?.t ?? slug, item: `https://jerumed-nexus.ch/${lang}/leistungen/${slug}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: lang === "en" ? "Do you provide support for tomedo and Axenita in Switzerland?" : "Bieten Sie Support für tomedo und Axenita in der Schweiz an?",
        acceptedAnswer: {
          "@type": "Answer",
          text: lang === "en" 
            ? "Yes, we are specialists in integrating and supporting tomedo, Axenita, and other major medical practice software platforms across Switzerland." 
            : "Ja, wir sind spezialisiert auf die Integration und den Support von tomedo, Axenita und anderen führenden Praxissoftware-Plattformen in der ganzen Schweiz."
        }
      },
      {
        "@type": "Question",
        name: lang === "en" ? "Are your IT solutions compliant with nDSG and FMH IT-Grundschutz?" : "Sind Ihre IT-Lösungen nDSG- und FMH IT-Grundschutz-konform?",
        acceptedAnswer: {
          "@type": "Answer",
          text: lang === "en"
            ? "Absolutely. All our healthcare IT solutions are fully compliant with the new Swiss Data Protection Act (nDSG) and follow FMH IT-Grundschutz standards for medical practices."
            : "Absolut. Alle unsere IT-Lösungen für das Gesundheitswesen sind vollständig konform mit dem neuen Schweizer Datenschutzgesetz (nDSG) und richten sich nach den FMH IT-Grundschutz-Standards für Arztpraxen."
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, breadcrumbSchema, faqSchema]) }}
      />
      <ServiceDetail />
    </>
  );
}
