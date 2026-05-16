"use client";

import { useEffect, useRef, useState } from "react";
import { metrics } from "@/data/content";

export default function MetricsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setVisible(true); io.disconnect(); }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="metrics-strip-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(6, 1fr)",
        borderBottom: "1px solid var(--rule)",
        borderTop: "1px solid var(--rule)",
        padding: "clamp(24px, 3vw, 40px) var(--pad-x)",
        position: "relative",
      }}
    >
      <style>{`
        .metrics-strip-grid::before {
          content: "NUMBERS";
          position: absolute;
          top: -6px; left: var(--pad-x);
          font-family: var(--mono); font-size: 10px;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--muted);
          background: var(--paper);
          padding: 0 6px;
        }
        @media (max-width: 900px) {
          .metrics-strip-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .metric-item:nth-child(3) { border-right: 0 !important; }
        }
        @media (max-width: 540px) {
          .metrics-strip-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .metric-item:nth-child(2n) { border-right: 0 !important; }
          .metric-item:nth-child(3) { border-right: 1px solid var(--rule-soft) !important; }
        }
      `}</style>

      {metrics.map((m, i) => (
        <div
          key={i}
          className="metric-item"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            padding: "16px 8px",
            borderRight: i < metrics.length - 1 ? "1px solid var(--rule-soft)" : "none",
            textAlign: "center",
          }}
        >
          <span
            className={visible ? "metric-animated" : ""}
            style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: "clamp(36px, 4.5vw, 68px)",
              lineHeight: 0.9,
              letterSpacing: "-0.02em",
              color: "var(--ink)",
              animationDelay: `${i * 0.08}s`,
              opacity: visible ? undefined : 0,
            }}
          >
            {m.value}
          </span>
          <span
            style={{
              fontFamily: "var(--mono)",
              fontSize: 10.5,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--muted)",
              lineHeight: 1.4,
              maxWidth: "14ch",
            }}
          >
            {m.label}
          </span>
        </div>
      ))}
    </div>
  );
}
