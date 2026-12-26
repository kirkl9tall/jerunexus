"use client";
import { useRouter, useParams } from "next/navigation";

const B = "#1D4ED8";
const BD = "#1E40AF";
const INK = "#0A0A0A";

interface PricingInteractiveProps {
  plans: Array<{
    tag: string;
    name: string;
    price: string;
    prefix: string;
    unit: string;
    features: string[];
    featured?: boolean;
  }>;
  getStarted: string;
  vatNote: string;
}

/** Client wrapper for pricing cards that need onClick → router.push. */
export default function PricingCards({
  plans,
  getStarted,
  vatNote,
}: PricingInteractiveProps) {
  const router = useRouter();
  const params = useParams();
  const lang = String(params.lang ?? "de-CH");

  return (
    <>
      {plans.map((p) => (
        <div
          key={p.tag}
          className={`pg-card${p.featured ? " featured" : ""}`}
          style={{ display: "flex", flexDirection: "column" }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono, 'DM Mono'), monospace",
              fontSize: 10,
              fontWeight: 500,
              letterSpacing: ".14em",
              color: p.featured ? "rgba(255,255,255,.60)" : "#9CA3AF",
              display: "block",
              marginBottom: 12,
            }}
          >
            {p.tag}
          </span>
          <h3
            style={{
              fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif",
              fontSize: 24,
              fontWeight: 700,
              color: p.featured ? "#fff" : INK,
              marginBottom: 28,
              letterSpacing: "-.02em",
            }}
          >
            {p.name}
          </h3>
          <div style={{ marginBottom: 32 }}>
            <span
              style={{
                fontSize: 12,
                color: p.featured ? "rgba(255,255,255,.60)" : "#9CA3AF",
                display: "block",
                marginBottom: 6,
              }}
            >
              {p.prefix}
            </span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span
                style={{
                  fontFamily:
                    "var(--font-space, 'Space Grotesk'), sans-serif",
                  fontSize: 52,
                  fontWeight: 700,
                  color: p.featured ? "#fff" : INK,
                  letterSpacing: "-.04em",
                  lineHeight: 1,
                }}
              >
                {p.price}
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: p.featured ? "rgba(255,255,255,.60)" : "#9CA3AF",
                }}
              >
                {p.unit}
              </span>
            </div>
          </div>
          <div
            style={{
              borderTop: `1px solid ${p.featured ? "rgba(255,255,255,.08)" : "#E5E7EB"}`,
              paddingTop: 24,
              flex: 1,
            }}
          >
            {p.features.map((f) => (
              <div
                key={f}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  padding: "9px 0",
                  borderBottom: `1px solid ${p.featured ? "rgba(255,255,255,.05)" : "#F3F4F6"}`,
                  fontSize: 14,
                  color: p.featured ? "rgba(255,255,255,.75)" : "#374151",
                }}
              >
                <span
                  style={{
                    color: p.featured ? "#10B981" : B,
                    flexShrink: 0,
                    fontWeight: 700,
                    fontSize: 13,
                    lineHeight: "1.4",
                  }}
                >
                  ✓
                </span>
                {f}
              </div>
            ))}
          </div>
          <button
            style={{
              marginTop: 28,
              background: p.featured ? B : "transparent",
              border: p.featured ? "none" : `1.5px solid ${INK}`,
              padding: "13px 0",
              color: p.featured ? "#fff" : INK,
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "inherit",
              cursor: "pointer",
              letterSpacing: ".05em",
              textTransform: "uppercase",
              transition: "all .2s",
              width: "100%",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = p.featured ? BD : INK;
              if (!p.featured) e.currentTarget.style.color = "#fff";
            }}
            onFocus={(e) => {
              e.currentTarget.style.background = p.featured ? BD : INK;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = p.featured
                ? B
                : "transparent";
              if (!p.featured) e.currentTarget.style.color = INK;
            }}
            onBlur={(e) => {
              e.currentTarget.style.background = p.featured
                ? B
                : "transparent";
            }}
            onClick={() => router.push(`/${lang}/kontakt`)}
          >
            {getStarted}
          </button>
          <p
            style={{
              fontSize: 11,
              color: p.featured ? "rgba(255,255,255,.60)" : "#9CA3AF",
              marginTop: 12,
              textAlign: "center",
            }}
          >
            {vatNote}
          </p>
        </div>
      ))}
    </>
  );
}
