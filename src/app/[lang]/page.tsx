import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getDictionary, locales } from "@/lib/translations";
import Navbar from "@/components/Navbar";
import RevealOnScroll from "@/components/home/RevealOnScroll";
import StatValue from "@/components/home/AnimatedCounter";
import InteractiveChecklist from "@/components/home/InteractiveChecklist";
import HeroButtons from "@/components/home/HeroButtons";
import PricingCards from "@/components/home/PricingCards";

const B  = "#1D4ED8";
const INK = "#0A0A0A";
// Deep navy gradient + subtle grid — for the dark landing sections (matches the reference).
const NAVY_BG = "linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px),radial-gradient(900px 520px at 12% 12%,rgba(37,99,235,.20),transparent 60%),linear-gradient(160deg,#0c1f3d 0%,#0a1830 55%,#081326 100%)";
const NAVY_SIZE = "44px 44px,44px 44px,100% 100%,100% 100%";

// Medical practice solutions we integrate & support.
const PARTNER_LOGOS = [
  { src: "/logos/partners/vitodata.png", alt: "Vitodata" },
  { src: "/logos/partners/axenita.jpg", alt: "Axenita" },
  { src: "/logos/partners/ametiq.png", alt: "amétiq medical" },
  { src: "/logos/partners/seamaty.png", alt: "Seamaty" },
  { src: "/logos/partners/locmedt.png", alt: "Locmedt" },
  { src: "/logos/partners/sysmex.jpg", alt: "Sysmex" },
  { src: "/logos/partners/roche.jpg", alt: "Roche" },
  { src: "/logos/partners/swisscom.png", alt: "Swisscom" },
];

// Featured partners — shown as containers in the "Our Partners" section.
const PARTNERS = [
  { name: "tomedo", logo: "/logos/partners/tomedo.webp", fill: true },
  { name: "Fonio", logo: "/logos/partners/fonio.webp", fill: false },
  { name: "Securepoint", logo: "/logos/partners/securepoint.webp", fill: true },
];

// Technology vendors in our stack.
const TECH_LOGOS = [
  { src: "/logos/tech/aws.svg", alt: "Amazon Web Services" },
  { src: "/logos/tech/docker.svg", alt: "Docker" },
  { src: "/logos/tech/kubernetes.svg", alt: "Kubernetes" },
  { src: "/logos/tech/cisco.png", alt: "Cisco" },
  { src: "/logos/tech/cloudflare.png", alt: "Cloudflare" },
  { src: "/logos/tech/fortinet.png", alt: "Fortinet" },
  { src: "/logos/tech/sophos.png", alt: "Sophos" },
  { src: "/logos/tech/vmware.png", alt: "VMware" },
  { src: "/logos/tech/veeam.png", alt: "Veeam" },
  { src: "/logos/tech/acronis.png", alt: "Acronis" },
  { src: "/logos/tech/grafana.png", alt: "Grafana" },
  { src: "/logos/tech/zabbix.png", alt: "Zabbix" },
  { src: "/logos/tech/3cx.png", alt: "3CX" },
  { src: "/logos/tech/teamviewer.png", alt: "TeamViewer" },
  { src: "/logos/tech/twilio.png", alt: "Twilio" },
];

const SVG_ICONS = [
  <><rect key="r" x="3" y="11" width="18" height="11" rx="2"/><path key="p" d="M7 11V7a5 5 0 0110 0v4"/><circle key="c" cx="12" cy="16" r="1"/></>,
  <><circle key="c" cx="12" cy="12" r="10"/><line key="l" x1="2" y1="12" x2="22" y2="12"/><path key="p" d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10"/></>,
  <><path key="p" d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z"/><polyline key="pl" points="11 15 12 16 14 14"/></>,
  <><rect key="r" x="2" y="3" width="20" height="14" rx="2"/><line key="l1" x1="8" y1="21" x2="16" y2="21"/><line key="l2" x1="12" y1="17" x2="12" y2="21"/><path key="p" d="M10 10h4M12 8v4"/></>,
  <><ellipse key="e" cx="12" cy="5" rx="9" ry="3"/><path key="p1" d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path key="p2" d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><polyline key="pl" points="15 11 16 12 18 10"/></>,
  <><path key="p" d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/><line key="l" x1="9" y1="10" x2="15" y2="10"/></>,
  <><path key="p" d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline key="pl1" points="17 21 17 13 7 13 7 21"/><polyline key="pl2" points="7 3 7 8 15 8"/></>,
  <><rect key="r" x="2" y="3" width="20" height="14" rx="2"/><line key="l1" x1="8" y1="21" x2="16" y2="21"/><line key="l2" x1="12" y1="17" x2="12" y2="21"/><polyline key="pl" points="7 10 12 7 17 10"/></>,
  <><circle key="c" cx="12" cy="12" r="3"/><path key="p" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
  <><path key="p" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline key="pl" points="14 2 14 8 20 8"/><line key="l1" x1="16" y1="13" x2="8" y2="13"/><line key="l2" x1="16" y1="17" x2="8" y2="17"/></>,
  <path key="p" d="M22 12h-4l-3 9L9 3l-3 9H2"/>,
  <><path key="p1" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle key="c" cx="9" cy="7" r="4"/><path key="p2" d="M23 21v-2a4 4 0 00-3-3.87"/><path key="p3" d="M16 3.13a4 4 0 010 7.75"/></>,
];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!locales.includes(lang as any)) {
    notFound();
  }
  const isEn = lang === "en";
  return {
    title: { absolute: isEn ? "Jerumed Nexus | IT Solutions for Healthcare" : "IT-Support & Services für Arztpraxen in der Schweiz | Jerumed Nexus" },
    description: isEn
      ? "Professional IT services for medical practices in Switzerland. Cybersecurity, network, EMR integration, lab middleware and managed IT."
      : "Premium IT-Support für Schweizer Arztpraxen: FMH IT-Grundschutz, tomedo & Axenita Integration, Praxissoftware & nDSG-konforme IT.",
    alternates: {
      canonical: `/${lang}`,
      languages: {
        "x-default": "/de-CH",
        "de-CH": "/de-CH",
        "en": "/en",
      },
    },
  };
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as any)) {
    notFound();
  }
  const t = getDictionary(lang);

  return (
    <div style={{ background: "#fff", color: INK, fontFamily: "var(--font-inter, 'Inter'), system-ui, sans-serif" }}>
      {/* Shared site nav — transparent over the hero, white when sticky */}
      <Navbar />

      <main>

      {/* ══════════════════════════════════════
          HERO — full dark, editorial headline
      ══════════════════════════════════════ */}
      <section id="hero" className="hero-bg">
        {/* IT photo — full bleed background (Next.js Image for LCP optimization) */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none" }}>
          <Image src="/hqq.webp" alt={lang === "en" ? "Medical practice IT infrastructure and workstation support in Switzerland" : "IT-Infrastruktur und Arbeitsplatz-Support für Schweizer Arztpraxen"} fill sizes="100vw" priority style={{ objectFit: "cover", objectPosition: "center" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(10,10,10,.75) 0%, rgba(10,10,10,.6) 60%, rgba(10,10,10,.85) 100%)" }} />
        </div>

        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 40px 80px", width: "100%", paddingTop: 160, position: "relative", zIndex: 1 }}>

          {/* Eyebrow */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
            <span style={{ display: "inline-block", width: 44, height: 2, background: B }} />
            <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: "clamp(16px,1.9vw,24px)", fontWeight: 500, color: "#fff", letterSpacing: ".16em", textTransform: "uppercase" }}>{t.hero.pre}</span>
          </div>

          {/* Headline — massive */}
          <h1 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(50px,8vw,110px)", fontWeight: 700, color: "#fff", lineHeight: .95, letterSpacing: "-.04em", marginBottom: 32, maxWidth: 1050 }}>
            {t.hero.h1}{" "}
            <span style={{ display: "block", fontSize: "clamp(28px,4.5vw,56px)", fontWeight: 600, color: "rgba(255,255,255,0.9)", letterSpacing: "-.02em", marginTop: 12 }}>
              {t.hero.post}
              <span style={{ color: B }}>.</span>
            </span>
          </h1>

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 32 }}>
            <div>
              <p style={{ fontSize: "clamp(15px,1.6vw,18px)", color: "#fff", maxWidth: 580, lineHeight: 1.7, marginBottom: 36 }}>
                {t.hero.p}
              </p>
              <HeroButtons btn1={t.hero.btn1} btn2={t.hero.btn2} />
            </div>
          </div>
        </div>

        {/* Highlight strip — sits at bottom of hero */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,.07)", position: "relative", zIndex: 1 }}>
          <div className="hl-wrap" style={{ maxWidth: 1400, margin: "0 auto", display: "flex" }}>
            {t.highlights.map((h, i) => (
              <div key={h.t} className={`hl-card${i === 1 ? " active" : ""}`}>
                <p style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 18, letterSpacing: ".08em", color: B, textTransform: "uppercase", marginBottom: 18, fontWeight: 700 }}>0{i + 1}</p>
                <h3 className="hl-t" style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 12 }}>{h.t}</h3>
                <p className="hl-d" style={{ fontSize: 14, lineHeight: 1.65, color: "rgba(255,255,255,.75)" }}>{h.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS STRIP
      ══════════════════════════════════════ */}
      <div style={{ background: B }}>
        <div className="stb" style={{ maxWidth: 1400, margin: "0 auto", padding: "48px 40px", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 24 }}>
          {t.stats.map((s) => (
            <div key={s.l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(36px,5vw,56px)", fontWeight: 700, color: "#fff", letterSpacing: "-.03em", lineHeight: 1 }}>
                <StatValue n={s.n} />
              </div>
              <div style={{ fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,.7)", marginTop: 8, letterSpacing: ".06em", textTransform: "uppercase" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════
          ABOUT
      ══════════════════════════════════════ */}
      <section id="about" style={{ position: "relative", minHeight: "80vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        {/* Background image — full bleed (Next.js Image for optimization) */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <Image src="/digitalisation.webp" alt={lang === "en" ? "Digital healthcare transformation and medical network security" : "Digitale Transformation und Vernetzung im Schweizer Gesundheitswesen"} fill sizes="100vw" style={{ objectFit: "cover", objectPosition: "center" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(10,10,10,.92) 0%, rgba(10,10,10,.75) 55%, rgba(10,10,10,.4) 100%)" }} />
        </div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1400, margin: "0 auto", padding: "120px 40px", width: "100%" }}>
          <RevealOnScroll>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
              <span style={{ display: "inline-block", width: 44, height: 2, background: B }} />
              <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: "clamp(16px,1.9vw,24px)", fontWeight: 500, color: B, letterSpacing: ".16em", textTransform: "uppercase" }}>{t.pages.about.hero.eyebrow}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(44px,7vw,96px)", fontWeight: 700, color: "#fff", lineHeight: .98, letterSpacing: "-.04em", marginBottom: 30, maxWidth: 1040 }}>{t.pages.about.hero.title}</h2>
            <p style={{ fontSize: "clamp(14px,1.4vw,16px)", color: "rgba(255,255,255,.65)", lineHeight: 1.8, maxWidth: 720, marginBottom: 44 }}>{t.pages.about.hero.description}</p>
          </RevealOnScroll>
          <RevealOnScroll delay={.1}>
            <div className="sg" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16, maxWidth: 860, marginBottom: 32 }}>
              {t.pages.about.hero.cards.map((c) => (
                <div key={c.title} style={{ padding: "26px 24px", background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.12)" }}>
                  <h3 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 10, letterSpacing: "-.01em" }}>{c.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,.6)" }}>{c.body}</p>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {t.pages.about.hero.badges.map((bd) => (
                <span key={bd} style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: "rgba(255,255,255,.7)", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 6, padding: "8px 14px", letterSpacing: ".1em", textTransform: "uppercase" }}>{bd}</span>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SERVICES
      ══════════════════════════════════════ */}
      <section id="services" style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <RevealOnScroll>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 56 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                  <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
                  <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>{t.services.tag}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 700, color: INK, letterSpacing: "-.03em", lineHeight: 1.05, whiteSpace: "pre-line" }}>{t.services.title}</h2>
              </div>
              <Link href={`/${lang}/leistungen`}
                style={{ background: "none", border: "1px solid #D1D5DB", padding: "10px 22px", fontSize: 13, fontWeight: 600, color: "#374151", fontFamily: "inherit", letterSpacing: ".04em", transition: "all .2s", whiteSpace: "nowrap", textDecoration: "none", display: "inline-block" }}>
                {t.services.allBtn}
              </Link>
            </div>
          </RevealOnScroll>
          <div className="sg" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 0, border: "1px solid #E5E7EB" }}>
            {t.services.items.map((s, i) => (
              <RevealOnScroll key={s.slug} delay={i * .03}>
                <Link href={`/${lang}/leistungen/${s.slug}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                  <div className="svc-card" style={{ borderRight: (i + 1) % 3 === 0 ? "none" : "1px solid #E5E7EB", borderBottom: i < t.services.items.length - 3 ? "1px solid #E5E7EB" : "none" }}>
                    <div className="svc-ico" style={{ width: 44, height: 44, background: "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, transition: "background .2s", flexShrink: 0 }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={B} strokeWidth="1.5" style={{ transition: "stroke .2s" }}>{SVG_ICONS[i] ?? SVG_ICONS[0]}</svg>
                    </div>
                    <h3 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 16, fontWeight: 600, color: INK, marginBottom: 10 }}>{s.t}</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.65, color: "#6B7280", marginBottom: 20 }}>{s.d}</p>
                    <span style={{ fontSize: 12, fontWeight: 600, color: B, letterSpacing: ".06em", textTransform: "uppercase" }}>{t.services.learnMore} →</span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CHECKLIST — dark
      ══════════════════════════════════════ */}
      <section style={{ background: NAVY_BG, backgroundSize: NAVY_SIZE, padding: "100px 40px" }}>
        <InteractiveChecklist
          tag={t.checklist.tag}
          title={t.checklist.title}
          sub={t.checklist.sub}
          items={t.checklist.items}
          result={t.checklist.result}
          cta={t.checklist.cta}
        />
      </section>

      {/* ══════════════════════════════════════
          PRICING
      ══════════════════════════════════════ */}
      <section style={{ padding: "100px 40px", background: "#F5F5F3" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <RevealOnScroll>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 56 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                  <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
                  <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>{t.pricing.tag}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 700, color: INK, letterSpacing: "-.03em", lineHeight: 1.05, whiteSpace: "pre-line" }}>{t.pricing.title}</h2>
              </div>
              <p style={{ fontSize: 15, color: "#6B7280", lineHeight: 1.7, maxWidth: 360 }}>{t.pricing.sub}</p>
            </div>
          </RevealOnScroll>
          <div className="pg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2 }}>
            <PricingCards plans={t.pricing.plans} getStarted={t.pricing.getStarted} vatNote={t.pricing.vatNote} />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          SECTORS WE WORK WITH
      ══════════════════════════════════════ */}
      <section style={{ background: NAVY_BG, backgroundSize: NAVY_SIZE, padding: "100px 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <RevealOnScroll>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
              <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>{t.sectors.tag}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 700, color: "#fff", letterSpacing: "-.03em", marginBottom: 20 }}>{t.sectors.title}</h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,.65)", lineHeight: 1.8, maxWidth: 640, marginBottom: 56 }}>{t.sectors.intro}</p>
          </RevealOnScroll>
          <RevealOnScroll delay={.05}>
            <div className="sector-grid">
              {t.sectors.items.map((s) => (
                <div key={s} className="sector-cell"><h3>{s}</h3></div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ══════════════════════════════════════
          TEAM
      ══════════════════════════════════════ */}
      <section style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <RevealOnScroll>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
              <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>{t.team.tag}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 700, color: INK, letterSpacing: "-.03em", lineHeight: 1.05, marginBottom: 56, whiteSpace: "pre-line" }}>{t.team.title}</h2>
          </RevealOnScroll>
          <div className="sg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 0, border: "1px solid #E5E7EB" }}>
            {t.team.members.map((m, i) => (
              <RevealOnScroll key={m.name} delay={i * .06}>
                <div className="hover-card" style={{ padding: "36px 28px", borderRight: i < 3 ? "1px solid #E5E7EB" : "none", textAlign: "left" }}>
                  {m.photo ? (
                    <Image src={m.photo} alt={m.name} width={400} height={260} style={{ width: "100%", height: 260, objectFit: "cover", display: "block", marginBottom: 24 }} />
                  ) : (
                    <div style={{ width: "100%", height: 260, background: "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontWeight: 700, fontSize: 28, color: B }}>{m.img}</div>
                  )}
                  <h3 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 17, fontWeight: 700, color: INK, marginBottom: 4 }}>{m.name}</h3>
                  <p style={{ fontSize: 12, fontWeight: 600, color: B, marginBottom: 12, letterSpacing: ".04em", textTransform: "uppercase" }}>{m.role}</p>
                  <p style={{ fontSize: 13, lineHeight: 1.65, color: "#6B7280" }}>{m.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          LOGO WALL — trusted partners & technologies
      ══════════════════════════════════════ */}
      <section style={{ background: "#fff", borderTop: "1px solid #E5E7EB", padding: "80px 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <RevealOnScroll>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(26px,3.5vw,44px)", fontWeight: 700, color: INK, lineHeight: 1.05, letterSpacing: "-.03em", whiteSpace: "pre-line", maxWidth: 760, margin: "0 auto 44px", textAlign: "center" }}>{t.partners.title}</h2>
          </RevealOnScroll>
          <div className="logo-wall">
            {[...PARTNER_LOGOS, ...TECH_LOGOS].map((l) => (
              <div className="logo-wall-item" key={l.alt}>
                <Image src={l.src} alt={l.alt} width={210} height={60} style={{ maxHeight: 60, maxWidth: 210, width: "auto", objectFit: "contain" }} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          OUR PARTNERS
      ══════════════════════════════════════ */}
      <section style={{ background: "#F5F5F3", borderTop: "1px solid #E5E7EB", padding: "80px 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <RevealOnScroll>
            <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(26px,3.5vw,44px)", fontWeight: 700, color: INK, lineHeight: 1.05, letterSpacing: "-.03em", margin: "0 auto 44px", textAlign: "center" }}>{t.partners.ourPartners}</h2>
          </RevealOnScroll>
          <RevealOnScroll delay={.05}>
            <div className="partner-grid">
              {PARTNERS.map((p) => (
                <div key={p.name} className={`partner-card${p.fill ? " fill" : ""}${p.logo ? "" : " empty"}`}>
                  {p.logo && (
                    <Image src={p.logo} alt={p.name} width={190} height={60} style={{ maxHeight: 60, maxWidth: 190, width: "auto", objectFit: "contain" }} loading="lazy" />
                  )}
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>


      {/* ══════════════════════════════════════
          CONTACT
      ══════════════════════════════════════ */}
      <section id="contact" style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div className="hp" style={{ display: "flex", gap: 80, alignItems: "center" }}>
            <div style={{ flex: "0 0 44%", minWidth: 280 }}>
              <RevealOnScroll>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
                  <Image src="/hqq.webp" alt={lang === "en" ? "Jerumed Nexus healthcare IT technician maintaining medical systems" : "Jerumed Nexus IT-Spezialist bei der Betreuung medizintechnischer Systeme"} width={400} height={500} style={{ width: "100%", display: "block", gridRow: "1/3", height: "100%", objectFit: "cover" }} />
                  <Image src="/digitalisation.webp" alt={lang === "en" ? "Modern medical practice digitalization and cloud infrastructure" : "Moderne und sichere Arbeitsplatz-Digitalisierung in der Arztpraxis"} width={400} height={240} style={{ width: "100%", display: "block", height: 240, objectFit: "cover" }} />
                  <div style={{ background: B, padding: "28px 20px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
                    <span style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 44, fontWeight: 700, color: "#fff", lineHeight: 1 }}>{t.help.exp.n}</span>
                    <span style={{ fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,.65)", textAlign: "center", lineHeight: 1.4 }}>{t.help.exp.l}</span>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
            <div style={{ flex: 1 }}>
              <RevealOnScroll>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                  <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
                  <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>{t.help.tag}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 700, color: INK, letterSpacing: "-.03em", lineHeight: 1.05, marginBottom: 20, whiteSpace: "pre-line" }}>{t.help.title}</h2>
                <p style={{ fontSize: 16, lineHeight: 1.8, color: "#6B7280", marginBottom: 36 }}>{t.help.p}</p>
              </RevealOnScroll>
              <RevealOnScroll delay={.08}>
                <div style={{ display: "flex", gap: 2, flexWrap: "wrap", marginBottom: 16 }}>
                  {[
                    { label: t.help.phone.label, value: t.help.phone.value, icon: <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.81.36 1.6.68 2.35a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.75.32 1.54.55 2.35.68A2 2 0 0122 16.92z"/> },
                    { label: t.help.email.label, value: t.help.email.value, icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22 6 12 13 2 6"/></> },
                  ].map((item) => (
                    <div key={item.label} style={{ flex: 1, minWidth: 190, background: "#F5F5F3", border: "1px solid #E5E7EB", padding: "20px 22px", display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{ width: 40, height: 40, background: B, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5">{item.icon}</svg>
                      </div>
                      <div>
                        <div style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 10, fontWeight: 500, letterSpacing: ".1em", color: "#9CA3AF", textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: INK }}>{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      </main>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="navy-hero" style={{ padding: "72px 40px 36px" }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div className="fb" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 56, marginBottom: 56 }}>
            <div>
              <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
                <Image src="/brand/logo-mark-dark.png" alt="Jerumed Nexus" width={32} height={20} style={{ height: 32, width: "auto", display: "block" }} />
                <span style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontWeight: 700, fontSize: 16, color: "#fff", letterSpacing: "-.01em" }}>
                  jerumed<span style={{ color: B }}>nexus</span>
                </span>
              </div>
              <p style={{ fontSize: 14, color: "#9CA3AF", lineHeight: 1.75, maxWidth: 280 }}>{t.footer.desc}</p>
              <div style={{ display: "flex", gap: 2, marginTop: 24 }}>
                {["f","in","𝕏","▶"].map((s) => (
                  <div key={s} style={{ width: 44, height: 44, background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.07)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: "#6B7280", cursor: "pointer" }}>{s}</div>
                ))}
              </div>
            </div>
            {[t.footer.l1, t.footer.l2, t.footer.l3].map((links, ci) => {
              const footerUrls = [
                [`/${lang}/leistungen/it-sicherheit`,`/${lang}/leistungen/netzwerk`,`/${lang}/leistungen/server-cloud`,`/${lang}/leistungen/praxissoftware`,`/${lang}/leistungen/labor`,`/${lang}/leistungen/managed-it`],
                [`/${lang}/kontakt`,`/${lang}/kontakt`,`/${lang}/kontakt`,`/${lang}/datenschutz`,`/${lang}/kontakt`],
                [`/${lang}/ueber-uns`,`/${lang}/kontakt`,`/${lang}/kontakt`,`/${lang}/kontakt`],
              ];
              return (
                <div key={t.footer.cols[ci]}>
                  <p style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 20, letterSpacing: ".06em", textTransform: "uppercase" }}>{t.footer.cols[ci]}</p>
                  {links.map((l, i) => <Link key={l} href={footerUrls[ci]?.[i] ?? "#"} className="ft-l" style={{ padding: "8px 0", display: "inline-block" }}>{l}</Link>)}
                </div>
              );
            })}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,.06)", paddingTop: 24 }}>
            <div className="ft-bot" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <p style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: "#9CA3AF", letterSpacing: ".04em" }}>{t.footer.copy}</p>
              <div style={{ display: "flex", gap: 24 }}>
                {t.footer.legal.map((l, i) => {
                  const legalUrls = [`/${lang}/datenschutz`,`/${lang}/datenschutz`,`/${lang}/impressum`,`/${lang}/impressum`];
                  return <Link key={l} href={legalUrls[i] ?? "#"} style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: "#9CA3AF", textDecoration: "none", letterSpacing: ".04em", padding: "8px 0", display: "inline-block" }}>{l}</Link>;
                })}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
