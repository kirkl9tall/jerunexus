import type { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";

const B = "#2563EB";
const INK = "#0A0A0A";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";

  return {
    title: { absolute: isEn
      ? "FMH IT-Grundschutz Audit & nDSG Compliance Switzerland | Jerumed Nexus"
      : "FMH IT-Grundschutz & nDSG Audit für Arztpraxen | Jerumed Nexus" },
    description: isEn
      ? "Specialized FMH IT-Grundschutz security audits (D1/D2/D3) and nDSG data protection compliance for medical practices and clinics in Switzerland."
      : "Strukturiertes FMH IT-Grundschutz Audit (Stufen D1–D3) und nDSG-Konformitätsprüfung für Schweizer Arztpraxen. Haftungssicher, EQUAM-konform, Schweizer Hosting.",
    alternates: {
      canonical: `/${lang}/fmh-it-grundschutz-schweiz`,
      languages: {
        "x-default": "/de-CH/fmh-it-grundschutz-schweiz",
        "de-CH": "/de-CH/fmh-it-grundschutz-schweiz",
        "en": "/en/fmh-it-grundschutz-schweiz",
      },
    },
  };
}

export default async function FmhItGrundschutzPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://jerumed-nexus.ch/${lang}` },
      { "@type": "ListItem", position: 2, name: isEn ? "Services" : "Leistungen", item: `https://jerumed-nexus.ch/${lang}/leistungen` },
      { "@type": "ListItem", position: 3, name: isEn ? "FMH IT-Grundschutz" : "FMH IT-Grundschutz Schweiz", item: `https://jerumed-nexus.ch/${lang}/fmh-it-grundschutz-schweiz` },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: isEn ? "FMH IT-Grundschutz Security Audit Switzerland" : "FMH IT-Grundschutz & nDSG Sicherheitsaudit Schweiz",
    serviceType: "Healthcare Cybersecurity & Compliance Audit",
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://jerumed-nexus.ch/#organization",
      name: "Jerumed Nexus",
      telephone: "+41 44 50 56 207",
      email: "support@jerumed-nexus.ch",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Zürich",
        addressRegion: "ZH",
        addressCountry: "CH",
      },
    },
    areaServed: { "@type": "Country", name: "Switzerland" },
    description: isEn
      ? "Structured IT security and data protection audits for Swiss doctors according to FMH security levels D1, D2, and D3."
      : "Strukturiertes IT-Sicherheits- und Datenschutz-Audit für Schweizer Arztpraxen nach den offiziellen FMH-Schutzstufen D1 bis D3.",
    url: `https://jerumed-nexus.ch/${lang}/fmh-it-grundschutz-schweiz`,
  };

  const faqItems = isEn
    ? [
        {
          q: "What is FMH IT-Grundschutz and why is it essential for Swiss medical practices?",
          a: "The FMH IT-Grundschutz is the official cybersecurity framework established by the Swiss Medical Association (FMH) to safeguard patient confidentiality and digital integrity. It defines technical and organizational measures across security tiers D1, D2, and D3, ensuring adherence to the Swiss Federal Act on Data Protection (nDSG).",
        },
        {
          q: "What changes did the revised Swiss Data Protection Act (nDSG) introduce for physicians?",
          a: "Since September 2023, practice owners face strict personal liability for data breaches. The nDSG mandates rigorous technical access controls, strict data processing agreements with IT providers, transparent privacy declarations, and rapid notification of security incidents to the Federal Data Protection and Information Commissioner (FDPIC).",
        },
        {
          q: "What documentation do practices receive following a Jerumed Nexus audit?",
          a: "You receive a comprehensive audit report detailing tested controls, identified vulnerabilities, implemented hardening measures, and an official Compliance Certificate suitable for EQUAM quality audits, cantonal health authorities, and liability insurers.",
        },
        {
          q: "How frequently should an IT security audit be performed in a medical practice?",
          a: "The FMH recommends an annual review of security controls, complemented by continuous monitoring, monthly patch verification, and quarterly backup restoration drills.",
        },
      ]
    : [
        {
          q: "Was ist der FMH IT-Grundschutz und wer muss ihn in der Schweiz einhalten?",
          a: "Der FMH IT-Grundschutz ist der verbindliche IT-Sicherheitsstandard der Verbindung der Schweizer Ärztinnen und Ärzte (FMH). Er definiert konkrete technische und organisatorische Massnahmen in den Schutzstufen D1 (Basis), D2 (erweitert) und D3 (hoch), um Patientendaten vor Cyberangriffen, Ransomware und unbefugtem Zugriff zu schützen.",
        },
        {
          q: "Was hat sich mit dem revidierten Schweizer Datenschutzgesetz (nDSG) für Praxisärzte geändert?",
          a: "Seit dem 1. September 2023 haften Praxisinhaber bei vorsätzlichen Datenschutzverletzungen persönlich mit Bussen bis zu CHF 250'000. Das nDSG verlangt 'Privacy by Design', lückenlose Dokumentation der technischen Massnahmen (TOM), Auftragsverarbeitungsverträge mit IT-Dienstleistern und eine unverzügliche Meldepflicht bei Sicherheitsvorfällen an den EDÖB.",
        },
        {
          q: "Welche Nachweise erhält unsere Praxis nach dem Audit durch Jerumed Nexus?",
          a: "Sie erhalten einen detaillierten Prüfbericht mit allen überprüften Kriterien, einen Massnahmenkatalog zur Behebung von Schwachstellen sowie das offizielle Jerumed Nexus Sicherheitszertifikat. Dieses dient als Nachweis für EQUAM-Zertifizierungen, kantonale Gesundheitsdirektionen und Berufshaftpflichtversicherungen.",
        },
        {
          q: "Wie oft sollte ein IT-Grundschutz-Audit in der Praxis durchgeführt werden?",
          a: "Die FMH empfiehlt eine jährliche Überprüfung des Sicherheitsstatus. Zusätzlich sollten Backups vierteljährlich einem Wiederherstellungstest unterzogen und Systeme kontinuierlich überwacht werden.",
        },
      ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <PageLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, serviceSchema, faqSchema]) }} />

      {/* Hero */}
      <section className="navy-hero" style={{ padding: "140px 40px 80px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
            <Link href={`/${lang}`} style={{ fontFamily: "'DM Mono',monospace", color: "rgba(255,255,255,.4)", fontSize: 11, textDecoration: "none" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.2)", fontSize: 11 }}>/</span>
            <Link href={`/${lang}/leistungen`} style={{ fontFamily: "'DM Mono',monospace", color: "rgba(255,255,255,.4)", fontSize: 11, textDecoration: "none" }}>{isEn ? "Services" : "Leistungen"}</Link>
            <span style={{ color: "rgba(255,255,255,.2)", fontSize: 11 }}>/</span>
            <span style={{ fontFamily: "'DM Mono',monospace", color: B, fontSize: 11 }}>FMH IT-Grundschutz</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>
              {isEn ? "SWISS MEDICAL CYBERSECURITY & COMPLIANCE" : "FMH-RICHTLINIEN & NDSG-KONFORMITÄT"}
            </span>
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(36px,5vw,68px)", fontWeight: 700, color: "#fff", lineHeight: 1.05, letterSpacing: "-.03em", marginBottom: 24, maxWidth: 960 }}>
            {isEn
              ? "FMH IT-Grundschutz Audit & nDSG Compliance for Swiss Clinics"
              : "FMH IT-Grundschutz & nDSG-Audit für Schweizer Arztpraxen"}
          </h1>

          <p style={{ fontSize: 18, color: "rgba(255,255,255,.6)", lineHeight: 1.7, maxWidth: 740, marginBottom: 36 }}>
            {isEn
              ? "Structured cybersecurity inspection according to FMH security tiers D1, D2, and D3. Protect patient data, achieve EQUAM compliance, and eliminate personal liability risks under the Swiss nDSG."
              : "Schützen Sie Ihre Praxis vor Cyberangriffen und Datenverlust. Strukturiertes Sicherheitsaudit nach FMH-Stufen D1–D3 mit lückenlosem Prüfbericht und Konformitätsnachweis für Schweizer Ärzte."}
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link
              href={`/${lang}/kontakt`}
              style={{ background: B, padding: "14px 28px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none", letterSpacing: ".04em" }}
            >
              {isEn ? "Schedule FMH Security Audit →" : "FMH-Audit jetzt anfragen →"}
            </Link>
            <a
              href="tel:+41445056207"
              style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", padding: "14px 28px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none" }}
            >
              {isEn ? "Hotline: +41 44 50 56 207" : "Experten-Hotline: 044 50 56 207"}
            </a>
          </div>
        </div>
      </section>

      {/* Audit Framework Narrative */}
      <section style={{ padding: "90px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, marginBottom: 70 }}>
            <div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: INK, marginBottom: 18, letterSpacing: "-.02em" }}>
                {isEn ? "Why Medical Practices Require Dedicated FMH Audits" : "Sicherheit im Praxisalltag: Pflicht und Verantwortung"}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", marginBottom: 16 }}>
                {isEn
                  ? "Health records are the most sensitive personal data under Swiss law. Medical practices have become prime targets for automated ransomware attacks, phishing schemes, and network espionage. A security breach not only causes severe operational halt but also carries heavy reputational and legal consequences."
                  : "Gesundheitsdaten gehören zu den besonders schützenswerten Personendaten nach Schweizer Recht. Schweizer Arztpraxen stehen zunehmend im Fokus professioneller Cyberkrimineller: Verschlüsselungstrojaner (Ransomware), gezielte Phishing-Angriffe auf MPAs und manipulierte E-Mail-Anhänge können den Praxisbetrieb tagelang lahmlegen."}
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563" }}>
                {isEn
                  ? "The FMH IT-Grundschutz framework provides a clear benchmark. Jerumed Nexus translates these guidelines into actionable security measures: from firewall configurations to staff training, creating a secure shield around your clinical workflows."
                  : "Der FMH IT-Grundschutz bildet den massgeblichen Standard für IT-Sicherheit in Schweizer Arztpraxen. Jerumed Nexus prüft Ihre gesamte Infrastruktur objektiv, schliesst Sicherheitslücken und stellt sicher, dass Ihre Praxis alle gesetzlichen Vorgaben des nDSG und die Empfehlungen der FMH lückenlos erfüllt."}
              </p>
            </div>

            <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", padding: "36px 32px" }}>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: INK, marginBottom: 20 }}>
                {isEn ? "The 3 FMH Security Tiers (D1 - D3)" : "Die drei FMH-Schutzstufen im Überblick"}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ borderLeft: `3px solid ${B}`, paddingLeft: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: INK }}>Stufe D1: Basisschutz</div>
                  <div style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>
                    Automatisches Patch-Management, zentraler Virenschutz, sichere Passwörter & getrenntes Backup.
                  </div>
                </div>
                <div style={{ borderLeft: `3px solid ${B}`, paddingLeft: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: INK }}>Stufe D2: Erweiterter Schutz</div>
                  <div style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>
                    Netzwerk-VLAN-Segmentierung, Hardware-Firewalls, Zwei-Faktor-Authentifizierung (2FA) & Festplatten-Verschlüsselung.
                  </div>
                </div>
                <div style={{ borderLeft: `3px solid ${B}`, paddingLeft: 14 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: INK }}>Stufe D3: Höchster Schutz</div>
                  <div style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>
                    Für Kliniken & ambulante OP-Zentren: Zentrales SIEM-Logging, Notfall-Runbooks, Incident Response & Penetrationstests.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Audit Process */}
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 700, color: INK, marginBottom: 32, letterSpacing: "-.02em" }}>
            {isEn ? "Our 4-Step Audit Process" : "Der 4-Schritte Prüfablauf von Jerumed Nexus"}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24, marginBottom: 60 }}>
            {[
              {
                step: "01",
                title: isEn ? "Inventory & Inspection" : "Bestandsaufnahme vor Ort",
                desc: isEn
                  ? "Comprehensive physical and digital mapping of all computers, servers, routers, and diagnostic devices in your practice."
                  : "Detaillierte Erfassung aller PCs, Server, Netzwerkknoten, WLAN-Access-Points und Medizintechnik-Geräte vor Ort in der Praxis.",
              },
              {
                step: "02",
                title: isEn ? "Vulnerability Analysis" : "Schwachstellen-Analyse",
                desc: isEn
                  ? "Port scanning, permission checks, firewall rule inspection, and evaluation of backup encryption routines."
                  : "Systematische Überprüfung von Zugriffsrechten, Firewall-Regeln, offenen Ports und der Zuverlässigkeit von Backup-Systemen.",
              },
              {
                step: "03",
                title: isEn ? "Hardening & Remediation" : "Härtung & Optimierung",
                desc: isEn
                  ? "Direct remediation of critical gaps: setting up 2FA, network segmentation, and endpoint protection policies."
                  : "Sofortige Behebung von Sicherheitsrisiken: Einrichtung von VLANs, 2-Faktor-Authentifizierung und EDR-Schutzlösungen.",
              },
              {
                step: "04",
                title: isEn ? "Certificate & Report" : "Bericht & Zertifikat",
                desc: isEn
                  ? "Full documentation for EQUAM, cantonal regulators, and practice management with documented proof of compliance."
                  : "Aushändigung des vollständigen Prüfberichts und des offiziellen Compliance-Zertifikats für Ihre Praxisakten und EQUAM.",
              },
            ].map((st) => (
              <div key={st.step} style={{ border: "1px solid #E5E7EB", padding: 28, background: "#FAFAFA" }}>
                <span style={{ fontFamily: "'DM Mono',monospace", color: B, fontSize: 13, fontWeight: 700, display: "block", marginBottom: 12 }}>
                  SCHRITT {st.step}
                </span>
                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: INK, marginBottom: 10 }}>{st.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "#6B7280" }}>{st.desc}</p>
              </div>
            ))}
          </div>

          {/* Visible FAQ Section */}
          <div style={{ marginTop: 80, borderTop: "1px solid #E5E7EB", paddingTop: 60 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>
                FAQ SICHERHEIT & FMH
              </span>
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: INK, marginBottom: 32 }}>
              {isEn ? "Frequently Asked Questions about Healthcare IT Compliance" : "Häufige Fragen zu FMH-Grundschutz & nDSG"}
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {faqItems.map((item, idx) => (
                <details key={item.q} style={{ background: "#fff", border: "1px solid #E5E7EB", padding: "20px 24px" }} open={idx === 0}>
                  <summary style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 17, fontWeight: 700, color: INK, cursor: "pointer", outline: "none" }}>
                    {item.q}
                  </summary>
                  <p style={{ marginTop: 12, fontSize: 15, lineHeight: 1.8, color: "#4B5563" }}>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section style={{ background: INK, padding: "80px 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32 }}>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(24px,3vw,36px)", fontWeight: 700, color: "#fff", letterSpacing: "-.02em", marginBottom: 10 }}>
              {isEn ? "Audit Your Medical Practice Today" : "Sichern Sie Ihre Praxis jetzt haftungssicher ab"}
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,.5)" }}>
              {isEn ? "Book your FMH IT-Grundschutz inspection with our certified engineers." : "Vereinbaren Sie Ihren Termin für das FMH IT-Grundschutz Audit direkt online."}
            </p>
          </div>
          <Link
            href={`/${lang}/kontakt`}
            style={{ background: B, padding: "16px 36px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none", letterSpacing: ".04em" }}
          >
            {isEn ? "Request Audit →" : "Audit anfragen →"}
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
