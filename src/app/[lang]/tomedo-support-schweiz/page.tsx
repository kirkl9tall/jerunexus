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
      ? "tomedo Support & Medical Practice Software Switzerland | Jerumed Nexus"
      : "tomedo Support & Praxissoftware Schweiz | Jerumed Nexus" },
    description: isEn
      ? "Certified tomedo support and integration partner in Switzerland. Mac server architecture, Tarmed/Tardoc billing, lab interfaces (HL7), and seamless data migration."
      : "Zertifizierter tomedo Support & Praxissoftware-Integration in der Schweiz. Apple macOS Server-Infrastruktur, Tarmed & Tardoc Abrechnung, Labor HL7 und Vor-Ort-Betreuung.",
    alternates: {
      canonical: `/${lang}/tomedo-support-schweiz`,
      languages: {
        "x-default": "/de-CH/tomedo-support-schweiz",
        "de-CH": "/de-CH/tomedo-support-schweiz",
        "en": "/en/tomedo-support-schweiz",
      },
    },
  };
}

export default async function TomedoSupportSchweizPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://jerumed-nexus.ch/${lang}` },
      { "@type": "ListItem", position: 2, name: isEn ? "Services" : "Leistungen", item: `https://jerumed-nexus.ch/${lang}/leistungen` },
      { "@type": "ListItem", position: 3, name: isEn ? "tomedo Support Switzerland" : "tomedo Support Schweiz", item: `https://jerumed-nexus.ch/${lang}/tomedo-support-schweiz` },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: isEn ? "tomedo Support & Practice Software Integration Switzerland" : "tomedo Support & Praxissoftware Integration Schweiz",
    serviceType: "Medical Practice Software Support & Systems Integration",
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
      ? "Comprehensive tomedo medical practice software setup, migration, macOS server hosting, and daily IT maintenance in Switzerland."
      : "Ganzheitlicher tomedo Support für Schweizer Arztpraxen: macOS-Infrastruktur, Schweizer Abrechnung, Praxislabor-Anbindung und Vor-Ort-Hilfe.",
    url: `https://jerumed-nexus.ch/${lang}/tomedo-support-schweiz`,
  };

  const faqItems = isEn
    ? [
        {
          q: "What advantages does tomedo offer for Swiss medical practices?",
          a: "tomedo is natively developed for macOS, iPadOS, and iOS, providing unmatched stability, intuitive user experience, and lightning-fast speed. It eliminates typical Windows update crashes and offers doctors full iPad mobility for bedside anamnesis, digital patient signatures, and clinical documentation.",
        },
        {
          q: "Does tomedo fully support Swiss billing workflows (Tarmed, Tardoc, MediData)?",
          a: "Yes. tomedo has a dedicated Swiss localization module supporting official Tarmed tariff catalogs, electronic transmission via MediData and Ärztekasse, e-Mediplan generation, and preparation for future Tardoc billing frameworks.",
        },
        {
          q: "How does Jerumed Nexus connect in-house lab devices to tomedo?",
          a: "We configure certified HL7 and ASTM middleware connecting internal hematology, clinical chemistry, and urine analyzers directly to tomedo. Results are imported automatically with instant reference range alerting.",
        },
        {
          q: "How does a migration from an older PVS to tomedo take place?",
          a: "We execute a structured multi-stage data migration: extracting patient master data, anamnesis histories, medication plans, and billing records from your legacy software (e.g. vitomed, Axenita, Triamed), testing integrity in an isolated sandbox, and launching over a weekend with zero patient appointment disruptions.",
        },
      ]
    : [
        {
          q: "Welche Vorteile bietet tomedo für Schweizer Arztpraxen?",
          a: "tomedo ist die führende, nativ für macOS, iPadOS und iOS entwickelte Praxissoftware. Sie besticht durch aussergewöhnliche Geschwindigkeit, Stabilität und intuitive Bedienung. Ärzte profitieren von voller Mobilität mit dem iPad bei der Visite, digitaler Patientenaufklärung und elektronischer Unterschrift ohne lästige Windows-Neustarts.",
        },
        {
          q: "Unterstützt tomedo die Schweizer Abrechnung nach Tarmed und dem kommenden Tardoc?",
          a: "Ja, tomedo verfügt über eine vollständig integrierte Schweizer Abrechnung. Dazu gehören die offiziellen Tarmed-Tarifkataloge, die elektronische Übermittlung an die Ärztekasse und MediData, der e-Mediplan sowie die lückenlose Vorbereitung auf die Einführung des Tardoc.",
        },
        {
          q: "Wie bindet Jerumed Nexus In-House Laborgeräte an tomedo an?",
          a: "Über unsere spezialisierte Labor-Middleware verbinden wir Analysegeräte (z. B. Sysmex, Roche, Seamaty) via HL7- und ASTM-Schnittstellen direkt mit tomedo. Laborergebnisse werden vollautomatisch im Patientendossier abgelegt und pathologische Werte farblich hervorgehoben.",
        },
        {
          q: "Wie läuft die Datenmigration von einem bestehenden Praxissystem zu tomedo ab?",
          a: "Wir führen eine lückenlose Datenübernahme durch: Stammdaten, Konsultationseinträge, Medikamentenpläne und Scans werden aus Ihrem bisherigen PVS (z. B. vitomed, Axenita, Triamed, AESKULAP) extrahiert, vorab in einer Testumgebung verifiziert und an einem Wochenende ohne Ausfallzeiten produktiv geschaltet.",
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
            <span style={{ fontFamily: "'DM Mono',monospace", color: B, fontSize: 11 }}>tomedo Support Schweiz</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>
              {isEn ? "SWISS TOMEDO SPECIALISTS" : "PRAXISSOFTWARE-EXPERTE SCHWEIZ"}
            </span>
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(36px,5vw,68px)", fontWeight: 700, color: "#fff", lineHeight: 1.05, letterSpacing: "-.03em", marginBottom: 24, maxWidth: 960 }}>
            {isEn
              ? "tomedo Support & Practice Software Integration in Switzerland"
              : "tomedo Support & Praxissoftware-Integration in der Schweiz"}
          </h1>

          <p style={{ fontSize: 18, color: "rgba(255,255,255,.6)", lineHeight: 1.7, maxWidth: 740, marginBottom: 36 }}>
            {isEn
              ? "Your dedicated Swiss partner for tomedo: Apple macOS server infrastructure, seamless Tarmed/Tardoc billing, laboratory interfacing, and dependable on-site support in Zurich and across Switzerland."
              : "Ihr spezialisierter Schweizer Partner für tomedo: Apple macOS Server-Infrastruktur, Tarmed & Tardoc Abrechnung, In-House Praxislabor-Anbindung und persönlicher Vor-Ort-Support im Kanton Zürich und schweizweit."}
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link
              href={`/${lang}/kontakt`}
              style={{ background: B, padding: "14px 28px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none", letterSpacing: ".04em" }}
            >
              {isEn ? "Request tomedo Consultation →" : "tomedo Beratung anfragen →"}
            </Link>
            <a
              href="tel:+41445056207"
              style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", padding: "14px 28px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none" }}
            >
              {isEn ? "Support: +41 44 50 56 207" : "tomedo Hotline: 044 50 56 207"}
            </a>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section style={{ padding: "90px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, marginBottom: 70 }}>
            <div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: INK, marginBottom: 18, letterSpacing: "-.02em" }}>
                {isEn ? "Why tomedo on Apple Hardware is Transforming Practices" : "Moderne Praxisführung mit tomedo auf Apple-Hardware"}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", marginBottom: 16 }}>
                {isEn
                  ? "For decades, medical practice software has been plagued by sluggish Windows server environments, slow database queries, and frequent driver conflicts. tomedo represents a generational leap: running natively on Apple Silicon (M2/M3/M4), it offers unparalleled responsiveness, intuitive touch workflows, and robust security."
                  : "Jahrzehntelang waren Arztpraxen an träge Windows-Server-Umgebungen und fehleranfällige Datenbanken gebunden. tomedo markiert den Generationswechsel: Nativ auf Apple Silicon (Mac Studio, Mac mini, MacBook, iPad) entwickelt, bietet es eine Arbeitsgeschwindigkeit, die den Praxisalltag spürbar entlastet und Behandlungszeiten optimiert."}
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563" }}>
                {isEn
                  ? "Jerumed Nexus provides complete operational backing for tomedo in Switzerland: from architecting redundant local Mac Studio clusters to automated daily off-site encryption in Swiss cloud vaults."
                  : "Jerumed Nexus ist Ihr erfahrener Schweizer Implementierungs- und Betreuungspartner. Wir richten hochverfügbare Mac-Server-Cluster ein, binden Ihre medizinischen Geräte fehlerfrei an und sorgen dafür, dass tomedo Tag für Tag reibungslos läuft."}
              </p>
            </div>

            <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", padding: "36px 32px" }}>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: INK, marginBottom: 20 }}>
                {isEn ? "Key Capabilities of Our tomedo Service" : "Unsere tomedo Spezialgebiete"}
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px 0", display: "grid", gridTemplateColumns: "1fr", gap: "12px 16px" }}>
                {[
                  "Apple Mac Studio & Mac mini Server-Cluster",
                  "Schweizer Tarmed- & Tardoc-Abrechnungsmodule",
                  "MediData, Ärztekasse & TrustCenter Anbindung",
                  "Labor-Middleware: HL7 / ASTM Befundübertragung",
                  "Digitales Röntgen & PACS Bildintegration (DICOM)",
                  "iPad-Workflows für Anamnese & Patientenunterschrift",
                  "HIN-Mail & verschlüsselte Schweizer Praxiskommunikation",
                ].map((cap) => (
                  <li key={cap} style={{ fontSize: 14, color: "#374151", display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ color: B, fontWeight: 700 }}>✓</span> {cap}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pillars of tomedo Service */}
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 700, color: INK, marginBottom: 32, letterSpacing: "-.02em" }}>
            {isEn ? "Full-Spectrum tomedo Practice Engineering" : "Ganzheitlicher tomedo-Service aus einer Hand"}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginBottom: 60 }}>
            {[
              {
                title: isEn ? "Turnkey Server Deployment" : "Server & Apple-Infrastruktur",
                text: isEn
                  ? "Configuring optimized PostgreSQL databases on macOS, local WireGuard VPNs for secure doctor home access, and uninterruptible power supplies (UPS)."
                  : "Installation von Mac Studio Servern mit PostgreSQL-Optimierung, unterbrechungsfreier Stromversorgung (USV) und WireGuard VPN für den sicheren Fernzugriff.",
              },
              {
                title: isEn ? "Seamless PVS Migration" : "Sichere Altsystem-Migration",
                text: isEn
                  ? "Extracting complete historical medical files from vitomed, Axenita, Triamed, or AESKULAP and importing them cleanly into tomedo."
                  : "Lückenlose Datenübernahme von Patientenakten, Abrechnungshistorien und Dokumenten aus vitomed, Axenita, Triamed oder AESKULAP.",
              },
              {
                title: isEn ? "Billing & Tariffs" : "Tarmed & Tardoc Abrechnung",
                text: isEn
                  ? "Full setup of Swiss billing catalogs, validation rules to prevent rejected claims, and automatic transmission to MediData and Ärztekasse."
                  : "Einrichtung der Schweizer Tarifwerke, Validierungsregeln gegen Rechnungsrückweisungen und automatischer Versand an MediData und Ärztekasse.",
              },
              {
                title: isEn ? "24/7 Practice Support SLA" : "Persönlicher Praxis-Support",
                text: isEn
                  ? "Direct phone access to senior medical IT engineers without call center queues. Fast remote troubleshooting and on-site dispatches."
                  : "Direkter Ansprechpartner ohne Callcenter-Warteschleifen. Schnelle Fernwartung bei Bedienungsfragen und Vor-Ort-Service bei Hardwaredefekten.",
              },
            ].map((card) => (
              <div key={card.title} style={{ border: "1px solid #E5E7EB", padding: 28, background: "#FAFAFA" }}>
                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: INK, marginBottom: 12 }}>{card.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "#6B7280" }}>{card.text}</p>
              </div>
            ))}
          </div>

          {/* Visible FAQ Section */}
          <div style={{ marginTop: 80, borderTop: "1px solid #E5E7EB", paddingTop: 60 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>
                FAQ TOMEDO SCHWEIZ
              </span>
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: INK, marginBottom: 32 }}>
              {isEn ? "Questions about tomedo Support in Switzerland" : "Häufige Fragen zu tomedo in der Schweiz"}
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
              {isEn ? "Switch to tomedo with Jerumed Nexus" : "Starten Sie mit tomedo in Ihrer Praxis"}
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,.5)" }}>
              {isEn ? "Schedule a personal live demonstration and migration consultation." : "Vereinbaren Sie eine persönliche Demo und lassen Sie sich zur Migration beraten."}
            </p>
          </div>
          <Link
            href={`/${lang}/kontakt`}
            style={{ background: B, padding: "16px 36px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none", letterSpacing: ".04em" }}
          >
            {isEn ? "Get Started →" : "tomedo Beratung anfragen →"}
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
