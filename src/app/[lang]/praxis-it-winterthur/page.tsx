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
      ? "Medical Practice IT Support Winterthur | Jerumed Nexus"
      : "Praxis-IT & IT-Support für Arztpraxen in Winterthur | Jerumed Nexus" },
    description: isEn
      ? "Specialized healthcare IT support for medical practices in Winterthur. On-site assistance, practice software (tomedo, Axenita), in-house lab integration, and FMH IT compliance."
      : "IT-Support & Praxis-IT für Arztpraxen in Winterthur. Schneller Vor-Ort-Service, Praxissoftware (tomedo, Axenita), Praxislabor-Anbindung und FMH IT-Grundschutz in Winterthur.",
    alternates: {
      canonical: `/${lang}/praxis-it-winterthur`,
      languages: {
        "x-default": "/de-CH/praxis-it-winterthur",
        "de-CH": "/de-CH/praxis-it-winterthur",
        "en": "/en/praxis-it-winterthur",
      },
    },
  };
}

export default async function PraxisItWinterthurPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://jerumed-nexus.ch/${lang}` },
      { "@type": "ListItem", position: 2, name: isEn ? "Services" : "Leistungen", item: `https://jerumed-nexus.ch/${lang}/leistungen` },
      { "@type": "ListItem", position: 3, name: isEn ? "Practice IT Winterthur" : "Praxis-IT Winterthur", item: `https://jerumed-nexus.ch/${lang}/praxis-it-winterthur` },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: isEn ? "Medical Practice IT Support Winterthur" : "Praxis-IT & IT-Support Arztpraxis Winterthur",
    serviceType: "Healthcare IT Support",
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
    areaServed: [
      { "@type": "City", name: "Winterthur" },
      { "@type": "AdministrativeArea", name: "Kanton Zürich" },
    ],
    description: isEn
      ? "Comprehensive medical IT support for practices and clinics in Winterthur, from on-site emergency troubleshooting to laboratory hardware interfacing."
      : "Ganzheitliche IT-Betreuung für Arzt- und Spezialarztpraxen in Winterthur: Vor-Ort-Support, Laborschnittstellen, tomedo/Axenita und FMH-Datenschutz.",
    url: `https://jerumed-nexus.ch/${lang}/praxis-it-winterthur`,
  };

  const faqItems = isEn
    ? [
        {
          q: "Do you offer on-site medical IT support in Winterthur?",
          a: "Yes. We provide direct on-site technician dispatches across all districts of Winterthur, including Altstadt, Oberwinterthur, Seen, Hegi, and Wülflingen, with emergency response times under 90 minutes.",
        },
        {
          q: "How do you integrate in-house laboratory devices into the practice software?",
          a: "We deploy medical lab middleware supporting HL7 and ASTM protocols. Test results from Sysmex, Roche, or Seamaty analyzers appear directly in the electronic medical record within minutes.",
        },
        {
          q: "Can you assist with digital X-ray and ultrasound PACS integration in Winterthur?",
          a: "Yes. We configure DICOM-compliant PACS storage on encrypted Swiss servers, ensuring high-speed access to digital X-ray and ultrasound images from any consulting room.",
        },
        {
          q: "What measures do you take to fulfill FMH IT-Grundschutz in Winterthur?",
          a: "We conduct a complete on-site inspection of your practice network, configure strict VLAN separation, deploy hardware firewalls, and establish automated off-site backups in Swiss data centers.",
        },
      ]
    : [
        {
          q: "Bieten Sie persönlichen Vor-Ort-Support für Arztpraxen in Winterthur an?",
          a: "Ja. Unsere Techniker sind regelmässig in Winterthur im Einsatz und betreuen Praxen in der Altstadt, rund um den Hauptbahnhof, in Oberwinterthur, Seen, Hegi, Wülflingen und Töss. Bei Notfällen garantieren wir eine Vor-Ort-Reaktionszeit unter 90 Minuten.",
        },
        {
          q: "Wie binden Sie In-House-Praxislabore und Diagnostikgeräte an die Praxissoftware an?",
          a: "Über standardisierte medizinische Middleware via HL7- und ASTM-Protokolle. Laborergebnisse von Geräten wie Sysmex, Roche oder Seamaty werden automatisch und fehlerfrei direkt dem entsprechenden Patientendossier zugeordnet.",
        },
        {
          q: "Unterstützen Sie digitales Röntgen, EKG und Ultraschall (PACS) in Winterthur?",
          a: "Ja. Wir binden digitale Röntgensysteme, Langzeit-EKGs und Sonographie-Geräte DICOM-konform an Ihr Praxissystem an. Bilddaten werden blitzschnell an jedem Behandlungsplatz verfügbar gemacht und nDSG-konform archiviert.",
        },
        {
          q: "Wie unterstützen Sie Winterthurer Praxen bei der Erfüllung des FMH IT-Grundschutzes?",
          a: "Wir führen ein vollumfängliches Sicherheitsaudit nach den FMH-Schutzstufen D1 bis D3 durch. Dies beinhaltet eine lückenlose Netzwerk-Segmentierung, Hardware-Firewalls, Endgeräteschutz und ein tägliches, verschlüsseltes Backup in der Schweiz.",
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

      {/* Hero Section */}
      <section className="navy-hero" style={{ padding: "140px 40px 80px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
            <Link href={`/${lang}`} style={{ fontFamily: "'DM Mono',monospace", color: "rgba(255,255,255,.4)", fontSize: 11, textDecoration: "none" }}>Home</Link>
            <span style={{ color: "rgba(255,255,255,.2)", fontSize: 11 }}>/</span>
            <Link href={`/${lang}/leistungen`} style={{ fontFamily: "'DM Mono',monospace", color: "rgba(255,255,255,.4)", fontSize: 11, textDecoration: "none" }}>{isEn ? "Services" : "Leistungen"}</Link>
            <span style={{ color: "rgba(255,255,255,.2)", fontSize: 11 }}>/</span>
            <span style={{ fontFamily: "'DM Mono',monospace", color: B, fontSize: 11 }}>{isEn ? "Practice IT Winterthur" : "Praxis-IT Winterthur"}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>
              {isEn ? "WINTERTHUR MEDICAL IT PARTNER" : "PRAXIS-IT PARTNER WINTERTHUR"}
            </span>
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(36px,5vw,68px)", fontWeight: 700, color: "#fff", lineHeight: 1.05, letterSpacing: "-.03em", marginBottom: 24, maxWidth: 960 }}>
            {isEn
              ? "Medical Practice IT & On-Site Support in Winterthur"
              : "Praxis-IT & IT-Support für Arztpraxen in Winterthur"}
          </h1>

          <p style={{ fontSize: 18, color: "rgba(255,255,255,.6)", lineHeight: 1.7, maxWidth: 740, marginBottom: 36 }}>
            {isEn
              ? "Specialized IT services, rapid on-site troubleshooting, and medical software integration for doctors and group clinics throughout Winterthur. Fully compliant with FMH IT-Grundschutz and nDSG."
              : "Spezialisierte IT-Betreuung, schneller Vor-Ort-Support und medizintechnische Systemintegration für Hausärzte, Spezialisten und Notfallpraxen in Winterthur und Umgebung. 100% nDSG- und FMH-konform."}
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link
              href={`/${lang}/kontakt`}
              style={{ background: B, padding: "14px 28px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none", letterSpacing: ".04em" }}
            >
              {isEn ? "Contact Our Winterthur Team →" : "Beratung für Winterthur anfragen →"}
            </Link>
            <a
              href="tel:+41445056207"
              style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", padding: "14px 28px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none" }}
            >
              {isEn ? "Hotline: +41 44 50 56 207" : "Support-Hotline: 044 50 56 207"}
            </a>
          </div>
        </div>
      </section>

      {/* Main Narrative */}
      <section style={{ padding: "90px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, marginBottom: 70 }}>
            <div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: INK, marginBottom: 18, letterSpacing: "-.02em" }}>
                {isEn ? "Local Medical IT Expertise in Winterthur" : "Lokale Medizin-IT Betreuung für Winterthurer Praxen"}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", marginBottom: 16 }}>
                {isEn
                  ? "Winterthur is home to a dynamic network of healthcare providers, from modern walk-in emergency practices near the main train station (Bahnhof Winterthur) to established general practitioners and specialists in Oberwinterthur, Seen, and Wülflingen. High patient volume demands dependable IT systems that never slow down clinical staff."
                  : "Winterthur verfügt über eine dichte medizinische Versorgungslandschaft: Von frequenzstarken Walk-In Notfallpraxen nahe dem Hauptbahnhof Winterthur bis hin zu gewachsenen Hausarzt- und Facharztpraxen in Seen, Oberwinterthur, Wülflingen und Töss. Hohe Patientenzahlen und straffe Sprechstunden erfordern eine IT-Infrastruktur, die absolut zuverlässig und performant funktioniert."}
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563" }}>
                {isEn
                  ? "Jerumed Nexus manages the entire digital lifecycle of medical practices in Winterthur: network design, PVS software support, hardware lifecycle management, and immediate on-site problem resolution."
                  : "Jerumed Nexus übernimmt die vollständige technische Betreuung: Wir kümmern uns um die laufende Wartung Ihrer Praxissoftware (tomedo, Axenita u.a.), sichern Ihre Patientendaten auf Schweizer Servern und stehen bei Störungen sofort vor Ort in Winterthur bereit."}
              </p>
            </div>

            <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", padding: "36px 32px" }}>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: INK, marginBottom: 20 }}>
                {isEn ? "Winterthur Districts & Vicinity Served" : "Betreute Stadtteile in Winterthur"}
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 16px" }}>
                {[
                  "Winterthur Altstadt (8400)",
                  "Winterthur Hauptbahnhof",
                  "Oberwinterthur (8404)",
                  "Winterthur Seen (8405)",
                  "Winterthur Hegi (8409)",
                  "Wülflingen (8408)",
                  "Töss (8406)",
                  "Veltheim (8400)",
                  "Mattenbach (8400)",
                  "Neftenbach & Seuzach",
                  "Wiesendangen & Rickenbach",
                  "Zürcher Unterland",
                ].map((zone) => (
                  <li key={zone} style={{ fontSize: 13, color: "#374151", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ color: B, fontWeight: 700 }}>✓</span> {zone}
                  </li>
                ))}
              </ul>
              <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: 18, fontSize: 13, color: "#6B7280" }}>
                ⏱ {isEn ? "On-site dispatch in Winterthur within 60 to 90 minutes." : "Vor-Ort-Einsatz in Winterthur innerhalb von 60 bis 90 Minuten."}
              </div>
            </div>
          </div>

          {/* Key Services for Winterthur */}
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 700, color: INK, marginBottom: 32, letterSpacing: "-.02em" }}>
            {isEn ? "Specialized Solutions for Winterthur Clinics" : "Spezifische Lösungen für Winterthurer Praxen"}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginBottom: 60 }}>
            {[
              {
                title: isEn ? "Emergency Practice & Walk-In Support" : "Notfallpraxen & Walk-In Betreuung",
                text: isEn
                  ? "High-availability IT setups for walk-in medical practices with rapid patient registration and real-time waiting room displays."
                  : "Hochverfügbare IT-Systeme für Walk-In Praxen und Notfallzentren mit schneller Patientenaufnahme und digitalem Praxismanagement.",
              },
              {
                title: isEn ? "In-House Lab & Rapid Diagnostics" : "Praxislabor & Sofortanalytik (15 Min)",
                text: isEn
                  ? "Direct integration of laboratory analyzers into the patient chart, eliminating manual transcription errors."
                  : "Nahtlose HL7-Integration von Sofortlabor-Geräten direkt ins Dossier für sekundenschnelle Laborbefunde ohne Medienbrüche.",
              },
              {
                title: isEn ? "HIN-Mail & Secure Telephony" : "HIN-Mail & Sichere Praxis-Telefonie",
                text: isEn
                  ? "Configuring HIN-protected email exchanges, automated SMS appointment reminders, and scalable medical VoIP phone systems."
                  : "Einrichtung von HIN-Mail, automatisierten SMS-Terminerinnerungen und modernen 3CX VoIP-Telefonanlagen für Praxisteams.",
              },
              {
                title: isEn ? "Swiss Cloud Backup & Disaster Recovery" : "Swiss Cloud & nDSG Backup",
                text: isEn
                  ? "Triple-redundant encrypted backup strategy in Swiss data centers with regularly tested emergency recovery drills."
                  : "3-2-1 Backup-Strategie mit georedundanter Speicherung in Schweizer Hochsicherheits-Rechenzentren gemäss revidiertem nDSG.",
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
                FAQ WINTERTHUR
              </span>
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: INK, marginBottom: 32 }}>
              {isEn ? "Questions about Medical IT Support in Winterthur" : "Häufige Fragen zu Praxis-IT in Winterthur"}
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

      {/* CTA Footer Banner */}
      <section style={{ background: INK, padding: "80px 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32 }}>
          <div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(24px,3vw,36px)", fontWeight: 700, color: "#fff", letterSpacing: "-.02em", marginBottom: 10 }}>
              {isEn ? "Get Reliable IT Support for Your Winterthur Practice" : "Zuverlässige IT für Ihre Praxis in Winterthur"}
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,.5)" }}>
              {isEn ? "Schedule a consultation with our local healthcare IT team today." : "Sprechen Sie mit unseren Medizin-IT Spezialisten für ein persönliches Angebot."}
            </p>
          </div>
          <Link
            href={`/${lang}/kontakt`}
            style={{ background: B, padding: "16px 36px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none", letterSpacing: ".04em" }}
          >
            {isEn ? "Contact Us →" : "Jetzt Kontakt aufnehmen →"}
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
