import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudy, getCaseStudies } from "@/lib/case-studies";

export function generateStaticParams() {
  const studies = [...getCaseStudies("de-CH"), ...getCaseStudies("en")];
  return studies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const cs = getCaseStudy(slug, lang);
  if (!cs) return {};
  
  return {
    title: `${cs.title} | Jerumed Nexus`,
    description: cs.challenge.substring(0, 150) + "...",
    alternates: {
      canonical: `/${lang}/fallstudien/${slug}`,
      languages: {
        "x-default": `/de-CH/fallstudien/${slug}`,
        "de-CH": `/de-CH/fallstudien/${slug}`,
        "en": `/en/fallstudien/${slug}`,
      },
    }
  };
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const cs = getCaseStudy(slug, lang);

  if (!cs) {
    notFound();
  }

  const B = "#1D4ED8";
  const INK = "#0A0A0A";

  // Schema.org Article for Case Studies
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cs.title,
    description: cs.challenge,
    author: {
      "@type": "Organization",
      "@id": "https://jerumed-nexus.ch/#organization",
      name: "Jerumed Nexus"
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://jerumed-nexus.ch/#organization",
      name: "Jerumed Nexus",
      logo: {
        "@type": "ImageObject",
        url: "https://jerumed-nexus.ch/brand/logo-mark-dark.png"
      }
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://jerumed-nexus.ch/${lang}` },
      { "@type": "ListItem", position: 2, name: lang === "en" ? "Case Studies" : "Fallstudien", item: `https://jerumed-nexus.ch/${lang}/fallstudien` },
      { "@type": "ListItem", position: 3, name: cs.title, item: `https://jerumed-nexus.ch/${lang}/fallstudien/${slug}` },
    ],
  };

  return (
    <main role="main" style={{ background: "#fff", minHeight: "100vh", paddingTop: 120, paddingBottom: 100 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 40px" }}>
        
        <Link href={`/${lang}/fallstudien`} style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 12, color: "#6B7280", textDecoration: "none", display: "inline-block", marginBottom: 40, letterSpacing: ".04em", textTransform: "uppercase" }}>
          ← {lang === "en" ? "Back to Case Studies" : "Zurück zu Fallstudien"}
        </Link>

        <div style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 12, color: B, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 16 }}>
          {cs.client}
        </div>

        <h1 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(32px,5vw,56px)", fontWeight: 700, color: INK, letterSpacing: "-.03em", marginBottom: 40, lineHeight: 1.1 }}>
          {cs.title}
        </h1>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 60, paddingBottom: 40, borderBottom: "1px solid #E5E7EB" }}>
          {cs.techStack.map((tech) => (
            <span key={tech} style={{ fontSize: 13, background: "#F3F4F6", padding: "6px 14px", borderRadius: 6, color: "#374151", fontWeight: 500 }}>
              {tech}
            </span>
          ))}
        </div>

        <div style={{ display: "grid", gap: 40 }}>
          <section>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 16 }}>
              {lang === "en" ? "The Challenge" : "Die Herausforderung"}
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563" }}>{cs.challenge}</p>
          </section>

          <section>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 16 }}>
              {lang === "en" ? "Our Solution" : "Unsere Lösung"}
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563" }}>{cs.solution}</p>
          </section>

          <section style={{ background: "#F9FAFB", padding: 40, borderRadius: 8, marginTop: 20 }}>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 24 }}>
              {lang === "en" ? "Key Results" : "Die Ergebnisse"}
            </h2>
            <ul style={{ paddingLeft: 20, margin: 0, color: "#4B5563" }}>
              {cs.results.map((result, i) => (
                <li key={i} style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 12 }}>
                  {result}
                </li>
              ))}
            </ul>
          </section>
        </div>

      </div>
    </main>
  );
}
