"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/content";

export default function Chrome({ onTweaksOpen }: { onTweaksOpen: () => void }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const t = new Intl.DateTimeFormat("en-GB", {
        timeZone: personal.timezoneId,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setTime(t);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        padding: "14px var(--pad-x)",
        background: "linear-gradient(to bottom, var(--paper) 60%, transparent)",
        fontFamily: "var(--mono)",
        fontSize: 11,
        color: "var(--muted)",
        letterSpacing: "0.06em",
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", gap: 16, alignItems: "center", pointerEvents: "auto" }}>
        <span>
          <b style={{ color: "var(--ink)", fontWeight: 500 }}>J.I.</b>
        </span>
        <span style={{ opacity: 0.6 }}>PORTFOLIO · MMXXVI</span>
      </div>

      <div style={{ textAlign: "center" }}>SENIOR MOBILE &amp; SDK ENGINEER</div>

      <div
        style={{
          display: "flex",
          gap: 16,
          justifyContent: "flex-end",
          alignItems: "center",
          pointerEvents: "auto",
        }}
      >
        <span>
          <span
            className="dot-pulse"
            style={{
              display: "inline-block",
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "oklch(64% 0.16 145)",
              verticalAlign: "1px",
              marginRight: 6,
            }}
          />
          AVAILABLE Q3 &apos;26
        </span>
        <button
          onClick={onTweaksOpen}
          style={{
            background: "transparent",
            border: "1px solid var(--rule)",
            padding: "2px 8px",
            fontFamily: "var(--mono)",
            fontSize: 10,
            color: "var(--muted)",
            cursor: "pointer",
            letterSpacing: "0.12em",
          }}
          title="Open tweaks panel (T)"
        >
          TWEAKS
        </button>
        <span id="chrome-clock">{time ? `${time} LAGOS` : "—:— LAGOS"}</span>
      </div>
    </div>
  );
}
