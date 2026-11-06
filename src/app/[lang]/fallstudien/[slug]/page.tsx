import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudy, getCaseStudies } from "@/lib/case-studies";

export function generateStaticParams() {
  const studies = [...getCaseStudies("de-CH"), ...getCaseStudies("en")];
  return studies.map((cs) => ({ slug: cs.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const cs = getCaseStudy(slug, lang);
  if (!cs) return {};
  
  return {
    title: { absolute: `${cs.title} | Jerumed Nexus` },
    description: cs.summary,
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

        {/* Executive Summary */}
        {cs.summary && (
          <div style={{ background: "#EFF6FF", borderLeft: `4px solid ${B}`, padding: "24px 28px", borderRadius: 4, marginBottom: 48 }}>
            <div style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, fontWeight: 600, color: B, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 8 }}>
              {lang === "en" ? "Executive Summary" : "Zusammenfassung"}
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: "#1E3A8A", margin: 0, fontWeight: 500 }}>
              {cs.summary}
            </p>
          </div>
        )}

        <div style={{ display: "grid", gap: 48 }}>
          {/* Client Profile & Initial Situation */}
          {(cs.clientProfile || cs.initialSituation) && (
            <section style={{ borderBottom: "1px solid #E5E7EB", paddingBottom: 40 }}>
              <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 16 }}>
                {lang === "en" ? "Client Profile & Baseline" : "Profil der Praxis & Ausgangslage"}
              </h2>
              {cs.clientProfile && (
                <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", marginBottom: 16 }}>
                  {cs.clientProfile}
                </p>
              )}
              {cs.initialSituation && (
                <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", whiteSpace: "pre-line" }}>
                  {cs.initialSituation}
                </p>
              )}
            </section>
          )}

          {/* Challenge */}
          <section style={{ borderBottom: "1px solid #E5E7EB", paddingBottom: 40 }}>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 16 }}>
              {lang === "en" ? "The Core Challenge" : "Die Herausforderung"}
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", whiteSpace: "pre-line" }}>{cs.challenge}</p>
          </section>

          {/* Concept */}
          {cs.concept && (
            <section style={{ borderBottom: "1px solid #E5E7EB", paddingBottom: 40 }}>
              <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 16 }}>
                {lang === "en" ? "Technical Concept & Architecture" : "Technisches Konzept & Architektur"}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", whiteSpace: "pre-line" }}>{cs.concept}</p>
            </section>
          )}

          {/* Solution */}
          <section style={{ borderBottom: "1px solid #E5E7EB", paddingBottom: 40 }}>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 16 }}>
              {lang === "en" ? "Implementation & Migration Solution" : "Umsetzung & Implementierung"}
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", whiteSpace: "pre-line" }}>{cs.solution}</p>
          </section>

          {/* Security & Compliance */}
          {cs.securityCompliance && (
            <section style={{ borderBottom: "1px solid #E5E7EB", paddingBottom: 40 }}>
              <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 16 }}>
                {lang === "en" ? "nDSG Compliance & FMH Security" : "Datenschutz (nDSG) & FMH-Sicherheit"}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", whiteSpace: "pre-line" }}>{cs.securityCompliance}</p>
            </section>
          )}

          {/* Key Results */}
          <section style={{ background: "#F9FAFB", padding: 40, borderRadius: 8 }}>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 20 }}>
              {lang === "en" ? "Measurable Results" : "Messbare Ergebnisse im Praxisbetrieb"}
            </h2>
            {cs.resultsDetailed && (
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", marginBottom: 24, whiteSpace: "pre-line" }}>
                {cs.resultsDetailed}
              </p>
            )}
            <ul style={{ paddingLeft: 20, margin: 0, color: "#1F2937" }}>
              {cs.results.map((result, i) => (
                <li key={i} style={{ fontSize: 15, lineHeight: 1.8, marginBottom: 10, fontWeight: 500 }}>
                  {result}
                </li>
              ))}
            </ul>
          </section>

          {/* Testimonial */}
          {cs.testimonial && (
            <section style={{ borderLeft: `3px solid ${INK}`, padding: "28px 32px", background: "#FAF5F0", borderRadius: 4 }}>
              <blockquote style={{ margin: "0 0 16px 0", fontSize: 17, lineHeight: 1.7, color: INK, fontStyle: "italic" }}>
                &ldquo;{cs.testimonial.quote}&rdquo;
              </blockquote>
              <div style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontWeight: 700, color: INK, fontSize: 15 }}>
                {cs.testimonial.author}
              </div>
              <div style={{ fontSize: 13, color: "#6B7280" }}>
                {cs.testimonial.role}
              </div>
            </section>
          )}

          {/* Key Takeaways */}
          {cs.keyTakeaways && cs.keyTakeaways.length > 0 && (
            <section style={{ borderTop: "1px solid #E5E7EB", paddingTop: 40 }}>
              <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 16 }}>
                {lang === "en" ? "Key Takeaways for Practice Leaders" : "Wichtigste Erkenntnisse für die Praxisleitung"}
              </h2>
              <ul style={{ paddingLeft: 20, margin: 0, color: "#4B5563" }}>
                {cs.keyTakeaways.map((point, i) => (
                  <li key={i} style={{ fontSize: 15, lineHeight: 1.8, marginBottom: 10 }}>
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* CTA Box */}
          <div style={{ background: "#0F172A", color: "#fff", padding: "48px 40px", borderRadius: 8, marginTop: 24, textAlign: "center" }}>
            <h3 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 26, fontWeight: 700, marginBottom: 14 }}>
              {lang === "en" ? "Planning an IT Upgrade or tomedo Migration?" : "Planen Sie eine Modernisierung oder tomedo-Migration für Ihre Praxis?"}
            </h3>
            <p style={{ color: "#94A3B8", fontSize: 16, maxWidth: 600, margin: "0 auto 28px auto", lineHeight: 1.6 }}>
              {lang === "en"
                ? "Speak directly with our healthcare IT engineers. We assess your setup, ensure nDSG compliance, and provide zero-downtime solutions."
                : "Sprechen Sie direkt mit unseren Healthcare-IT Ingenieuren. Wir analysieren Ihre Ausgangslage, garantieren 100 % nDSG-Konformität und sorgen für ausfallsicheren Praxisbetrieb."}
            </p>
            <Link
              href={`/${lang}/kontakt`}
              style={{ display: "inline-block", background: B, color: "#fff", padding: "14px 32px", borderRadius: 4, fontWeight: 600, textDecoration: "none", fontSize: 15 }}
            >
              {lang === "en" ? "Contact Our Specialists →" : "Unverbindliche Beratung anfragen →"}
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}
