"use client";
import { useRef, useState, useEffect } from "react";

/** Animates a number counting up from 0 when the element scrolls into view. */
export function Counter({
  end,
  suffix = "",
}: Readonly<{ end: string | number; suffix?: string }>) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const num = Number.parseInt(String(end), 10) || 0;
          if (!num) return;
          let cur = 0;
          const step = Math.max(1, Math.floor(num / 50));
          const iv = setInterval(() => {
            cur = Math.min(cur + step, num);
            setVal(cur);
            if (cur >= num) clearInterval(iv);
          }, 40);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/** Renders a stat value, animating the numeric ones. */
export default function StatValue({ n }: Readonly<{ n: string }>) {
  if (n === "11") return <Counter end={11} />;
  if (n === "6+") return <Counter end={6} suffix="+" />;
  if (n === "100%") return <Counter end={100} suffix="%" />;
  return <>{n}</>;
}
