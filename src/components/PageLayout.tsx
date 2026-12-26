"use client";
import { useParams, usePathname } from "next/navigation";
import { getDictionary } from "@/lib/translations";
import Navbar from "./Navbar";
import Footer from "./Footer";

const B   = "#2563EB";
const BD  = "#1d4ed8";
const INK = "#0A0A0A";

export default function PageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const params = useParams();
  const pathname = usePathname();
  const lang = (params.lang as string) || "de-CH";
  const t = getDictionary(lang);
  const showCta = !pathname.endsWith("/kontakt");
  return (
    <div style={{ background: "#fff", color: INK, fontFamily: "var(--font-inter, 'Inter'), system-ui, sans-serif", overflowX: "clip" }}>
      <Navbar />

      <main>
      {children}

      {/* CTA before footer — hidden on the contact page itself */}
      {showCta && (
        <section style={{ background: INK, padding: "100px 40px", borderTop: "1px solid rgba(255,255,255,.06)" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 32 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <span style={{ display: "inline-block", width: 24, height: 1, background: B }} />
                <span style={{ fontFamily: "var(--font-mono, 'DM Mono'), monospace", fontSize: 11, color: B, letterSpacing: ".14em", textTransform: "uppercase" }}>{t.finalCta.tag}</span>
              </div>
              <h2 style={{ fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 700, color: "#fff", letterSpacing: "-.03em", lineHeight: 1.05, whiteSpace: "pre-line" }}>{t.finalCta.title}</h2>
            </div>
            <a href={`/${lang}/kontakt`}
              style={{ background: B, padding: "15px 36px", color: "#fff", fontSize: 14, fontWeight: 600, fontFamily: "var(--font-inter, 'Inter'), sans-serif", textDecoration: "none", letterSpacing: ".04em", transition: "background .2s", display: "inline-block" }}
              onMouseOver={(e) => (e.currentTarget.style.background = BD)}
              onFocus={(e) => (e.currentTarget.style.background = BD)}
              onMouseOut={(e) => (e.currentTarget.style.background = B)}
              onBlur={(e) => (e.currentTarget.style.background = B)}>
              {t.finalCta.btn}
            </a>
          </div>
        </section>
      )}
      </main>

      <Footer />
    </div>
  );
}
