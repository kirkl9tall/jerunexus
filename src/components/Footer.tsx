"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import { getDictionary } from "@/lib/translations";

export default function Footer() {
  const params = useParams();
  const lang = (params.lang as string) || "de-CH";
  const t = getDictionary(lang);

  const l1Links = t.footer.l1.map((_, i) => {
    const slugs = ["it-sicherheit","netzwerk","server-cloud","praxissoftware","labor","managed-it"];
    return `/${lang}/leistungen/${slugs[i] ?? ""}`;
  });
  const l2Links = [`/${lang}/kontakt`, `/${lang}/datenschutz`, `/${lang}/impressum`];
  const l3Links = [`/${lang}/ueber-uns`, `/${lang}/technologie`, `/${lang}/preise`, `/${lang}/kontakt`];
  const legalLinks = [`/${lang}/datenschutz`, `/${lang}/datenschutz`, `/${lang}/impressum`, `/${lang}/impressum`];
  const colLinks = [l1Links, l2Links, l3Links];

  return (
    <footer className="navy-hero" style={{ padding: "72px 40px 36px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div className="fb" style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr 1fr 1fr 1.2fr", gap: 40, marginBottom: 56 }}>
          <div>
            <a href={`/${lang}`} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, textDecoration: "none" }}>
              <Image src="/brand/logo-mark-dark.png" alt="Jerumed Nexus" width={50} height={32} style={{ height: 32, width: "auto", display: "block" }} />
              <span style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontWeight: 700, fontSize: 16, color: "#fff", letterSpacing: "-.01em" }}>
                jerumed<span style={{ color: "#2563EB" }}>nexus</span>
              </span>
            </a>
            <p style={{ fontSize: 14, color: "#9CA3AF", lineHeight: 1.75, maxWidth: 280 }}>{t.footer.desc}</p>
            <div style={{ display: "flex", gap: 2, marginTop: 24 }}>
              {["f","in","𝕏","▶"].map((s) => (
                <div key={s} style={{ width: 32, height: 32, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#9CA3AF", cursor: "pointer" }}>{s}</div>
              ))}
            </div>
          </div>

          {t.footer.cols.map((col, ci) => (
            <div key={col}>
              <p style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 20, letterSpacing: ".06em", textTransform: "uppercase" }}>{col}</p>
              {[t.footer.l1, t.footer.l2, t.footer.l3][ci]?.map((label, i) => (
                <a key={label} href={colLinks[ci]?.[i] ?? "#"} className="ft-l">{label}</a>
              ))}
            </div>
          ))}

          <div>
            <p style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 20, letterSpacing: ".06em", textTransform: "uppercase" }}>Praxen Netzwerk</p>
            <a href="https://praxen-jerumed.ch" target="_blank" rel="noopener noreferrer" className="ft-l">Praxen Jerumed</a>
            <a href="https://hausarztpraxis-duebendorf.ch" target="_blank" rel="noopener noreferrer" className="ft-l">Hausarzt Dübendorf</a>
            <a href="https://hausarztpraxis-winterthur.ch" target="_blank" rel="noopener noreferrer" className="ft-l">Hausarzt Winterthur</a>
            <a href="https://praxis-altstetten.ch" target="_blank" rel="noopener noreferrer" className="ft-l">Hausarzt Altstetten</a>
            <a href="https://praxis-seefeld.ch" target="_blank" rel="noopener noreferrer" className="ft-l">Hausarzt Seefeld</a>
            <a href="https://spitex-jerumed.ch" target="_blank" rel="noopener noreferrer" className="ft-l">Spitex Jerumed</a>
            <a href="https://www.med-esthec.ch" target="_blank" rel="noopener noreferrer" className="ft-l">MedEsthec Zürich</a>
          </div>
        </div>

        {/* Regional & Specialty Focus Hub for Doctors */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 28, paddingBottom: 24, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <span style={{ display: "inline-block", width: 16, height: 1, background: "#2563EB" }} />
            <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: "#2563EB", letterSpacing: ".12em", textTransform: "uppercase" }}>
              {lang === "en" ? "Regional Centers & Specialized Practice IT" : "Regionale Standorte & Spezialgebiete"}
            </span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 28px" }}>
            <a href={`/${lang}/praxis-it-zuerich`} style={{ color: "#E5E7EB", fontSize: 13, textDecoration: "none" }} className="ft-l">
              📍 {lang === "en" ? "Practice IT Support Zurich" : "Praxis-IT & Support Zürich"}
            </a>
            <a href={`/${lang}/praxis-it-winterthur`} style={{ color: "#E5E7EB", fontSize: 13, textDecoration: "none" }} className="ft-l">
              📍 {lang === "en" ? "Practice IT Support Winterthur" : "Praxis-IT & Support Winterthur"}
            </a>
            <a href={`/${lang}/fmh-it-grundschutz-schweiz`} style={{ color: "#E5E7EB", fontSize: 13, textDecoration: "none" }} className="ft-l">
              🛡 {lang === "en" ? "FMH IT-Grundschutz Audit Switzerland" : "FMH IT-Grundschutz & nDSG Audit"}
            </a>
            <a href={`/${lang}/tomedo-support-schweiz`} style={{ color: "#E5E7EB", fontSize: 13, textDecoration: "none" }} className="ft-l">
              🍏 {lang === "en" ? "tomedo Support Switzerland" : "tomedo Support & Praxissoftware Schweiz"}
            </a>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,.06)", paddingTop: 24 }}>
          <div className="ft-bot" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <p style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: "#9CA3AF", letterSpacing: ".04em" }}>{t.footer.copy}</p>
            <div style={{ display: "flex", gap: 24 }}>
              {t.footer.legal.map((label, i) => (
                <a key={label} href={legalLinks[i] ?? "#"} style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: "#9CA3AF", textDecoration: "none", letterSpacing: ".04em" }}>{label}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
