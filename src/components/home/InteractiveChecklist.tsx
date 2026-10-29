"use client";
import { useState } from "react";
import { useRouter, useParams } from "next/navigation";

const B = "#1D4ED8";
const BD = "#1E40AF";

/** Colour + copy tier for the self-assessment score. */
function scoreTier(score: number): {
  color: string;
  bg: string;
  level: "good" | "warn" | "bad";
} {
  if (score >= 5)
    return { color: "#10B981", bg: "rgba(16,185,129,.08)", level: "good" };
  if (score >= 3)
    return { color: "#F59E0B", bg: "rgba(245,158,11,.08)", level: "warn" };
  return { color: "#EF4444", bg: "rgba(239,68,68,.08)", level: "bad" };
}

interface ChecklistProps {
  tag: string;
  title: string;
  sub: string;
  items: string[];
  result: { good: string; warn: string; bad: string };
  cta: string;
}

export default function InteractiveChecklist({
  tag,
  title,
  sub,
  items,
  result,
  cta,
}: ChecklistProps) {
  const params = useParams();
  const router = useRouter();
  const lang = String(params.lang ?? "de-CH");

  const [checks, setChecks] = useState([
    false,
    false,
    false,
    false,
    false,
    false,
  ]);
  const score = checks.filter(Boolean).length;
  const tier = scoreTier(score);

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: 24,
            height: 1,
            background: B,
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-mono, 'DM Mono'), monospace",
            fontSize: 11,
            color: B,
            letterSpacing: ".14em",
            textTransform: "uppercase",
          }}
        >
          {tag}
        </span>
      </div>
      <h2
        style={{
          fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif",
          fontSize: "clamp(28px,4vw,44px)",
          fontWeight: 700,
          color: "#fff",
          letterSpacing: "-.03em",
          marginBottom: 12,
        }}
      >
        {title}
      </h2>
      <p
        style={{
          fontSize: 14,
          color: "rgba(255,255,255,.60)",
          marginBottom: 40,
        }}
      >
        {sub}
      </p>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {items.map((item, i) => (
          <button
            key={item}
            onClick={() => {
              const c = [...checks];
              c[i] = !c[i];
              setChecks(c);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "18px 0",
              cursor: "pointer",
              textAlign: "left",
              background: "none",
              border: "none",
              borderBottom: "1px solid rgba(255,255,255,.07)",
              fontFamily: "inherit",
              width: "100%",
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                border: `1.5px solid ${checks[i] ? B : "rgba(255,255,255,.2)"}`,
                background: checks[i] ? B : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "all .2s",
              }}
            >
              {checks[i] && (
                <span
                  style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}
                >
                  ✓
                </span>
              )}
            </div>
            <span
              style={{
                fontSize: 14,
                color: checks[i] ? "#fff" : "rgba(255,255,255,.65)",
                fontWeight: checks[i] ? 500 : 400,
                transition: "color .2s",
              }}
            >
              {item}
            </span>
          </button>
        ))}
      </div>

      <div
        style={{
          marginTop: 32,
          padding: "24px",
          background: tier.bg,
          borderLeft: `3px solid ${tier.color}`,
          display: "flex",
          gap: 20,
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-space, 'Space Grotesk'), sans-serif",
            fontSize: 40,
            fontWeight: 700,
            color: tier.color,
            lineHeight: 1,
          }}
        >
          {score}/6
        </span>
        <p
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,.65)",
            lineHeight: 1.6,
          }}
        >
          {result[tier.level]}
        </p>
      </div>

      {score < 5 && (
        <div style={{ marginTop: 20 }}>
          <button
            onClick={() => router.push(`/${lang}/kontakt`)}
            style={{
              background: B,
              border: "none",
              padding: "13px 28px",
              color: "#fff",
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "inherit",
              cursor: "pointer",
              letterSpacing: ".04em",
              transition: "background .2s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.background = BD)
            }
            onFocus={(e) =>
              (e.currentTarget.style.background = BD)
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background = B)
            }
            onBlur={(e) =>
              (e.currentTarget.style.background = B)
            }
          >
            {cta} →
          </button>
        </div>
      )}
    </div>
  );
}
