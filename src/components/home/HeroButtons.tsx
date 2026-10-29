"use client";
import { useRouter, useParams } from "next/navigation";

const B = "#1D4ED8";
const BD = "#1E40AF";

interface HeroButtonsProps {
  btn1: string;
  btn2: string;
}

/** Client wrapper for hero CTA buttons (needs router + scroll). */
export default function HeroButtons({ btn1, btn2 }: HeroButtonsProps) {
  const router = useRouter();
  const params = useParams();
  const lang = String(params.lang ?? "de-CH");

  return (
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
      <button
        onClick={() =>
          document
            .getElementById("services")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        style={{
          background: B,
          border: "none",
          padding: "14px 32px",
          color: "#fff",
          fontSize: 14,
          fontWeight: 600,
          fontFamily: "inherit",
          cursor: "pointer",
          letterSpacing: ".04em",
          transition: "background .2s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.background = BD)}
        onFocus={(e) => (e.currentTarget.style.background = BD)}
        onMouseOut={(e) => (e.currentTarget.style.background = B)}
        onBlur={(e) => (e.currentTarget.style.background = B)}
      >
        {btn1} →
      </button>
      <button
        onClick={() => router.push(`/${lang}/kontakt`)}
        style={{
          background: "none",
          border: "1px solid rgba(255,255,255,.2)",
          padding: "14px 32px",
          color: "rgba(255,255,255,.75)",
          fontSize: 14,
          fontFamily: "inherit",
          cursor: "pointer",
          letterSpacing: ".04em",
          transition: "all .2s",
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,.5)";
          e.currentTarget.style.color = "#fff";
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,.5)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,.2)";
          e.currentTarget.style.color = "rgba(255,255,255,.75)";
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,.2)";
        }}
      >
        {btn2}
      </button>
    </div>
  );
}
