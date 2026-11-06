import type { Metadata } from "next";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";

const B = "#2563EB";
const BD = "#1D4ED8";
const INK = "#0A0A0A";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const isEn = lang === "en";

  return {
    title: { absolute: isEn
      ? "Medical Practice IT & Support Zurich | Jerumed Nexus"
      : "Praxis-IT & IT-Support für Arztpraxen in Zürich | Jerumed Nexus" },
    description: isEn
      ? "Dedicated healthcare IT support for medical practices in Zurich. On-site rapid response, EMR integration, FMH IT-Grundschutz compliance and secure Swiss networks."
      : "Spezialisierter IT-Support & Praxis-IT für Zürcher Arztpraxen. Schneller Vor-Ort-Service, tomedo & Axenita Integration, FMH IT-Grundschutz und nDSG-Sicherheit in Zürich.",
    alternates: {
      canonical: `/${lang}/praxis-it-zuerich`,
      languages: {
        "x-default": "/de-CH/praxis-it-zuerich",
        "de-CH": "/de-CH/praxis-it-zuerich",
        "en": "/en/praxis-it-zuerich",
      },
    },
  };
}

export default async function PraxisItZuerichPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `https://jerumed-nexus.ch/${lang}` },
      { "@type": "ListItem", position: 2, name: isEn ? "Services" : "Leistungen", item: `https://jerumed-nexus.ch/${lang}/leistungen` },
      { "@type": "ListItem", position: 3, name: isEn ? "Practice IT Zurich" : "Praxis-IT Zürich", item: `https://jerumed-nexus.ch/${lang}/praxis-it-zuerich` },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: isEn ? "Medical Practice IT Support Zurich" : "Praxis-IT & IT-Support Arztpraxis Zürich",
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
      { "@type": "City", name: "Zürich" },
      { "@type": "AdministrativeArea", name: "Kanton Zürich" },
    ],
    description: isEn
      ? "Comprehensive healthcare IT services for doctors and clinics in Zurich, including on-site emergency support, EMR setups, and FMH compliance."
      : "Ganzheitliche IT-Dienstleistungen für Arztpraxen und Kliniken in Zürich: Schneller Vor-Ort-Support, Praxissoftware, nDSG und FMH IT-Grundschutz.",
    url: `https://jerumed-nexus.ch/${lang}/praxis-it-zuerich`,
  };

  const faqItems = isEn
    ? [
        {
          q: "How fast is your on-site IT support in Zurich?",
          a: "For acute emergencies (e.g., server failure, reception downtime, network failure), we guarantee an on-site technician in Zurich within 60 to 120 minutes. Remote assistance begins within 15 minutes via our direct Zurich medical IT hotline.",
        },
        {
          q: "Do you support medical practice startups and relocations in Zurich?",
          a: "Yes. We manage turnkey IT installations for new medical practices in the canton of Zurich, from structured Cat7 cabling and OPNsense firewall setups to hardware procurement, software installation, and staff training.",
        },
        {
          q: "Which medical software platforms (PVS) do you support in Zurich?",
          a: "We specialize in tomedo, Axenita, vitomed, vitodata, amétiq, and Triamed. We handle complete migrations, database maintenance, updates, and integrations with laboratories and billing intermediaries.",
        },
        {
          q: "How do you ensure nDSG and FMH IT-Grundschutz compliance?",
          a: "We conduct structured security audits according to FMH guidelines (levels D1 to D3). All backups are encrypted and stored in Swiss data centers, ensuring zero patient data leaves Switzerland.",
        },
        {
          q: "How does switching our IT provider to Jerumed Nexus work?",
          a: "We perform a non-disruptive inventory of your systems, coordinate directly with your software vendors, and carry out migrations outside practice hours to ensure zero downtime for your patient appointments.",
        },
      ]
    : [
        {
          q: "Wie schnell ist Ihr IT-Support vor Ort in einer Zürcher Arztpraxis?",
          a: "Bei akuten Notfällen (z. B. Serverausfall, Praxissoftware blockiert, Netzwerkunterbruch an der Réception) garantieren wir eine Vor-Ort-Reaktionszeit von 60 bis 120 Minuten im Grossraum Zürich. Unser Remote-Sofortsupport startet werktags innerhalb von 15 Minuten über unsere direkte Hotline.",
        },
        {
          q: "Begleiten Sie Praxisneueröffnungen und Praxisumzüge im Kanton Zürich?",
          a: "Ja. Wir übernehmen die schlüsselfertige IT-Planung für Praxisgründungen in Zürich: Von der strukturierten Netzwerkverkabelung (Cat7, PoE), Hardware-Beschaffung und Firewalls (OPNsense) bis zur Konfiguration der Praxissoftware und Schulung Ihres Praxis-Teams.",
        },
        {
          q: "Welche Praxissoftware-Systeme betreuen Sie in Zürich?",
          a: "Unsere Spezialisten betreuen führende Schweizer Praxissysteme, insbesondere tomedo (macOS-basiert), Axenita, vitomed, vitodata, amétiq und Triamed. Wir übernehmen die Anbindung an Abrechnungsstellen (Ärztekasse, MediData) sowie In-House-Laborsysteme.",
        },
        {
          q: "Wie stellen Sie die Einhaltung des neuen Datenschutzgesetzes (nDSG) und des FMH IT-Grundschutzes sicher?",
          a: "Wir auditieren Ihre IT nach dem FMH-Kriterienkatalog (Schutzstufen D1 bis D3). Patientendaten werden mit AES-256 verschlüsselt und ausschliesslich in zertifizierten Schweizer Rechenzentren gesichert. So erfüllen Sie alle Vorgaben der FMH und des nDSG rechtssicher.",
        },
        {
          q: "Wie läuft der Wechsel von unserem bestehenden IT-Dienstleister ab?",
          a: "Der Wechsel erfolgt nahtlos: Wir erfassen Ihre IT-Infrastruktur im laufenden Betrieb, fordern die Zugangsdaten strukturiert an und führen Umstellungen abends oder am Wochenende durch, damit kein einziger Patiententermin ausfällt.",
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
            <span style={{ fontFamily: "'DM Mono',monospace", color: B, fontSize: 11 }}>{isEn ? "Practice IT Zurich" : "Praxis-IT Zürich"}</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>
              {isEn ? "ZURICH HEALTHCARE IT SPECIALISTS" : "REGIONALER IT-PARTNER ZÜRICH"}
            </span>
          </div>

          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(36px,5vw,68px)", fontWeight: 700, color: "#fff", lineHeight: 1.05, letterSpacing: "-.03em", marginBottom: 24, maxWidth: 960 }}>
            {isEn
              ? "Medical Practice IT & On-Site Support in Zurich"
              : "Praxis-IT & IT-Support für Arztpraxen in Zürich"}
          </h1>

          <p style={{ fontSize: 18, color: "rgba(255,255,255,.6)", lineHeight: 1.7, maxWidth: 740, marginBottom: 36 }}>
            {isEn
              ? "Reliable IT infrastructure, emergency on-site assistance, and software integration for private practices, group clinics, and medical centers across Zurich. Certified for FMH IT-Grundschutz and nDSG compliance."
              : "Zuverlässige IT-Infrastruktur, schneller Vor-Ort-Notfallsupport und nahtlose Software-Integration für Arztpraxen, Gruppenpraxen und Ärztezentren in der Stadt Zürich und Umgebung. 100% nDSG- und FMH IT-Grundschutz-konform."}
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link
              href={`/${lang}/kontakt`}
              style={{ background: B, padding: "14px 28px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none", letterSpacing: ".04em" }}
            >
              {isEn ? "Request Practice IT Consultation →" : "Unverbindliche Beratung anfragen →"}
            </Link>
            <a
              href="tel:+41445056207"
              style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", padding: "14px 28px", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none" }}
            >
              {isEn ? "Hotline: +41 44 50 56 207" : "Zürich Hotline: 044 50 56 207"}
            </a>
          </div>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section style={{ padding: "90px 40px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 48, marginBottom: 70 }}>
            <div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: INK, marginBottom: 18, letterSpacing: "-.02em" }}>
                {isEn ? "Why Zurich Medical Practices Trust Jerumed Nexus" : "Warum Zürcher Arztpraxen auf Jerumed Nexus vertrauen"}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563", marginBottom: 16 }}>
                {isEn
                  ? "Medical practices in Zurich cannot afford IT downtime. From the reception desk checking in patients to the doctor's consultation room and internal lab analysis, every digital component must run seamlessly. Generic IT firms often lack understanding of clinical workflows, medical device interfaces (HL7, ASTM), and the strict regulatory requirements of Swiss healthcare."
                  : "Der Praxisalltag in Zürich verzeiht keine IT-Ausfälle. Wenn die Praxissoftware blockiert, die Kartenlesegeräte streiken oder das Netzwerk ausfällt, gerät die gesamte Sprechstunde ins Stocken. Standard-IT-Firmen fehlt häufig das tiefgreifende Verständnis für medizinische Abläufe, die Geräteschnittstellen (HL7, DICOM, ASTM) und die hohen Vertraulichkeitsanforderungen an Patientendaten."}
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: "#4B5563" }}>
                {isEn
                  ? "Jerumed Nexus provides specialized medical IT engineering. Our technicians operate directly in Zurich and are familiar with the specific needs of general practitioners, specialists, and large medical centers throughout all city districts."
                  : "Jerumed Nexus schliesst diese Lücke: Als spezialisierter Partner für Medizin-IT betreuen wir Zürcher Praxen mit dedizierten Technikern direkt vor Ort. Wir kennen die Praxissoftware-Systeme des Schweizer Marktes im Detail und sorgen für ausfallsichere, nDSG-konforme Arbeitsplätze."}
              </p>
            </div>

            <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", padding: "36px 32px" }}>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, color: INK, marginBottom: 20 }}>
                {isEn ? "Coverage in the Canton of Zurich" : "Einsatzgebiet Kanton Zürich"}
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 16px" }}>
                {[
                  "Zürich Altstadt (Kreis 1)",
                  "Enge & Wollishofen (Kreis 2)",
                  "Wiedikon (Kreis 3)",
                  "Aussersihl & Hard (Kreis 4/5)",
                  "Unter-/Oberstrass (Kreis 6)",
                  "Fluntern & Hottingen (Kreis 7)",
                  "Seefeld & Riesbach (Kreis 8)",
                  "Altstetten & Albisrieden (Kreis 9)",
                  "Oerlikon & Seebach (Kreis 11)",
                  "Schwamendingen (Kreis 12)",
                  "Dübendorf & Wallisellen",
                  "Zürich Nord & Glatttal",
                ].map((zone) => (
                  <li key={zone} style={{ fontSize: 13, color: "#374151", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ color: B, fontWeight: 700 }}>✓</span> {zone}
                  </li>
                ))}
              </ul>
              <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: 18, fontSize: 13, color: "#6B7280" }}>
                ⏱ {isEn ? "Guaranteed on-site emergency SLA: 60 - 120 minutes." : "Garantierte Notfall-Reaktionszeit vor Ort: 60 bis 120 Minuten."}
              </div>
            </div>
          </div>

          {/* Pillars of Zurich Practice IT */}
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 26, fontWeight: 700, color: INK, marginBottom: 32, letterSpacing: "-.02em" }}>
            {isEn ? "Core IT Services for Zurich Doctors" : "Unsere Praxis-IT Kernleistungen in Zürich"}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginBottom: 60 }}>
            {[
              {
                title: isEn ? "Practice Software (tomedo & Axenita)" : "Praxissoftware & EMR (tomedo, Axenita)",
                text: isEn
                  ? "Certified setup, migration, and performance optimization for tomedo (macOS) and Axenita. Hassle-free daily operation."
                  : "Zertifizierter Support, nahtlose Migration und Geschwindigkeitsoptimierung für tomedo (macOS) und Axenita. Störungsfreier Praxisbetrieb.",
              },
              {
                title: isEn ? "FMH IT-Grundschutz & nDSG" : "FMH IT-Grundschutz & nDSG-Audit",
                text: isEn
                  ? "Complete practice security audit according to FMH guidelines D1-D3. Preparation for EQUAM and statutory compliance."
                  : "Strukturierte Sicherheitsprüfung nach FMH-Vorgaben D1–D3. Haftungssichere Umsetzung des neuen Datenschutzgesetzes (nDSG).",
              },
              {
                title: isEn ? "Medical Network & Firewalls" : "Medizinisches Netzwerk & Firewalls",
                text: isEn
                  ? "VLAN segmentation separating medical devices, reception workstations, patient WiFi, and laboratory analyzers."
                  : "Sichere VLAN-Segmentierung: Strikte Trennung von Patientendaten, Laborgeräten, Réception und Gäste-WLAN mit OPNsense.",
              },
              {
                title: isEn ? "Lab Middleware & Diagnostic Integration" : "Praxislabor & Medizintechnik (HL7)",
                text: isEn
                  ? "Direct digital transfer of laboratory results (Sysmex, Roche, Seamaty) directly into patient records via HL7/ASTM."
                  : "Automatischer digitaler Befundtransfer von In-House-Laborgeräten (Sysmex, Roche, Seamaty) via HL7/ASTM direkt ins Patientendossier.",
              },
            ].map((card) => (
              <div key={card.title} style={{ border: "1px solid #E5E7EB", padding: 28, background: "#FAFAFA" }}>
                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, color: INK, marginBottom: 12 }}>{card.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "#6B7280" }}>{card.text}</p>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div style={{ marginTop: 80, borderTop: "1px solid #E5E7EB", paddingTop: 60 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>
                FAQ ZÜRICH
              </span>
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 700, color: INK, marginBottom: 32 }}>
              {isEn ? "Frequently Asked Questions about Practice IT in Zurich" : "Häufige Fragen zu Praxis-IT & Support in Zürich"}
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
              {isEn ? "Upgrade Your Zurich Practice IT Today" : "Optimieren Sie Ihre Praxis-IT in Zürich"}
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,.5)" }}>
              {isEn ? "Contact our Zurich medical IT engineers for an on-site audit." : "Vereinbaren Sie eine persönliche Erstberatung oder ein Sicherheitsaudit vor Ort."}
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
