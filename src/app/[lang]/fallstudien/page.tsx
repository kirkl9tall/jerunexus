import type { Metadata } from "next";
import Link from "next/link";
import { getCaseStudies } from "@/lib/case-studies";
import { getDictionary } from "@/lib/translations";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";
  const title = isEn
    ? "Case Studies & Medical IT Success Stories | Jerumed Nexus"
    : "Fallstudien & Praxis-IT Erfolgsgeschichten Schweiz | Jerumed Nexus";
  const description = isEn
    ? "Explore real-world case studies of Swiss medical practices achieving 100% nDSG compliance, zero-downtime tomedo migration, and secure IT infrastructure."
    : "Praxisnahe Fallstudien: Wie Schweizer Arztpraxen mit Jerumed Nexus 100 % nDSG-Konformität, ausfallsichere tomedo-Migrationen und moderne Praxis-IT erreichten.";

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/${lang}/fallstudien`,
      languages: {
        "x-default": "/de-CH/fallstudien",
        "de-CH": "/de-CH/fallstudien",
        "en": "/en/fallstudien",
      },
    },
    openGraph: {
      title,
      description,
      url: `https://jerumed-nexus.ch/${lang}/fallstudien`,
      siteName: "Jerumed Nexus",
      images: [
        {
          url: "https://jerumed-nexus.ch/brand/logo-mark-dark.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}

export default async function CaseStudiesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const studies = getCaseStudies(lang);
  const t = getDictionary(lang);

  const B = "#1D4ED8";
  const INK = "#0A0A0A";

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh", paddingTop: 120, paddingBottom: 100 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
          <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>
            {lang === "en" ? "CASE STUDIES" : "FALLSTUDIEN"}
          </span>
        </div>
        
        <h1 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(32px,5vw,56px)", fontWeight: 700, color: INK, letterSpacing: "-.03em", marginBottom: 60 }}>
          {lang === "en" ? "Success Stories from Swiss Practices" : "Erfolgsgeschichten aus Schweizer Praxen"}
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: 32 }}>
          {studies.map((cs) => (
            <Link key={cs.slug} href={`/${lang}/fallstudien/${cs.slug}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
              <div style={{ background: "#fff", border: "1px solid #E5E7EB", padding: 40, height: "100%", display: "flex", flexDirection: "column", transition: "transform .2s, box-shadow .2s" }}>
                <div style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: "#6B7280", letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 16 }}>
                  {cs.client}
                </div>
                <h3 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 24, fontWeight: 700, color: INK, marginBottom: 16, lineHeight: 1.2 }}>
                  {cs.title}
                </h3>
                <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.6, flexGrow: 1, marginBottom: 24 }}>
                  {cs.summary || `${cs.challenge.substring(0, 140)}...`}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                  {cs.techStack.map((tech) => (
                    <span key={tech} style={{ fontSize: 11, background: "#F3F4F6", padding: "4px 10px", borderRadius: 4, color: "#374151", fontWeight: 500 }}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: B, letterSpacing: ".04em", textTransform: "uppercase" }}>
                  {lang === "en" ? "Read full study →" : "Ganze Studie lesen →"}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
