"use client";

import { useEffect, useState } from "react";
import { accentSwatches } from "@/data/content";

interface TweakState {
  accent: string;
  mode: "paper" | "dark";
  cursor: "crosshair" | "native";
}

const DEFAULT: TweakState = {
  accent: "60% 0.155 38",
  mode: "paper",
  cursor: "crosshair",
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCursorChange: (enabled: boolean) => void;
}

export default function TweaksPanel({ isOpen, onClose, onCursorChange }: Props) {
  const [tweaks, setTweaks] = useState<TweakState>(DEFAULT);

  useEffect(() => {
    const parts = tweaks.accent.split(" ");
    if (parts.length === 3) {
      const L = Math.max(20, parseFloat(parts[0]) - 22);
      document.documentElement.style.setProperty("--accent", `oklch(${tweaks.accent})`);
      document.documentElement.style.setProperty("--accent-ink", `oklch(${L}% ${parts[1]} ${parts[2]})`);
    }
    document.body.classList.toggle("dark", tweaks.mode === "dark");
    document.body.style.cursor = tweaks.cursor === "native" ? "auto" : "none";
    onCursorChange(tweaks.cursor === "crosshair");
  }, [tweaks, onCursorChange]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        right: 18,
        bottom: 18,
        zIndex: 90,
        background: "var(--paper)",
        border: "1px solid var(--ink)",
        boxShadow: "0 18px 50px -22px oklch(20% 0.02 60 / 0.35)",
        padding: 14,
        fontFamily: "var(--mono)",
        fontSize: 11,
        width: 240,
      }}
    >
      <h4
        style={{
          margin: "0 0 10px",
          fontFamily: "var(--mono)",
          fontSize: 10,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--accent-ink)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        Tweaks
        <button
          onClick={onClose}
          style={{ background: "transparent", border: 0, cursor: "pointer", font: "inherit", color: "var(--muted)", fontSize: 16 }}
        >
          ×
        </button>
      </h4>

      <div style={{ padding: "10px 0", borderTop: "1px solid var(--rule-soft)" }}>
        <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 8 }}>
          Accent
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {accentSwatches.map((s) => (
            <button
              key={s.accent}
              className="swatch"
              title={s.label}
              onClick={() => setTweaks((p) => ({ ...p, accent: s.accent }))}
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                cursor: "pointer",
                border: tweaks.accent === s.accent ? "2px solid var(--ink)" : "2px solid transparent",
                outline: `1px solid ${tweaks.accent === s.accent ? "var(--ink)" : "var(--rule)"}`,
                background: s.color,
                transition: "transform .2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "scale(1.1)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ""; }}
            />
          ))}
        </div>
      </div>

      <div style={{ padding: "10px 0", borderTop: "1px solid var(--rule-soft)" }}>
        <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 8 }}>
          Mode
        </div>
        <div style={{ display: "flex", border: "1px solid var(--rule)" }}>
          {(["paper", "dark"] as const).map((m) => (
            <button
              key={m}
              className="mode-btn"
              onClick={() => setTweaks((p) => ({ ...p, mode: m }))}
              style={{
                flex: 1,
                background: tweaks.mode === m ? "var(--ink)" : "transparent",
                border: 0,
                padding: 7,
                fontFamily: "var(--mono)",
                fontSize: 10.5,
                cursor: "pointer",
                color: tweaks.mode === m ? "var(--paper)" : "var(--ink-2)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {m === "paper" ? "Paper" : "Ink"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "10px 0", borderTop: "1px solid var(--rule-soft)" }}>
        <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 8 }}>
          Cursor
        </div>
        <div style={{ display: "flex", border: "1px solid var(--rule)" }}>
          {(["crosshair", "native"] as const).map((c) => (
            <button
              key={c}
              className="mode-btn"
              onClick={() => setTweaks((p) => ({ ...p, cursor: c }))}
              style={{
                flex: 1,
                background: tweaks.cursor === c ? "var(--ink)" : "transparent",
                border: 0,
                padding: 7,
                fontFamily: "var(--mono)",
                fontSize: 10.5,
                cursor: "pointer",
                color: tweaks.cursor === c ? "var(--paper)" : "var(--ink-2)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {c === "crosshair" ? "Crosshair" : "Native"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
