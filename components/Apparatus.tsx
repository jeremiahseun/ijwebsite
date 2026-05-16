"use client";

import { useState } from "react";
import SectionHead from "./SectionHead";
import CaseStudyModal from "./CaseStudyModal";
import { projects, dsalingo } from "@/data/content";

function ProjSwatch({ dark, label }: { dark: boolean; label: string | null }) {
  if (!label) return null;
  return (
    <div
      style={{
        margin: "16px 0 0",
        height: 100,
        position: "relative",
        overflow: "hidden",
        border: "1px solid var(--rule)",
        background: dark
          ? "repeating-linear-gradient(45deg, oklch(80% 0 0 / 0.08) 0 8px, transparent 8px 16px), var(--ink)"
          : "repeating-linear-gradient(45deg, oklch(60% 0.155 38 / 0.10) 0 8px, transparent 8px 16px), var(--paper-2)",
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 12,
          bottom: 8,
          fontFamily: "var(--mono)",
          fontSize: 10.5,
          color: dark ? "oklch(75% 0 0)" : "var(--ink-2)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          background: dark ? "var(--ink)" : "var(--paper)",
          padding: "2px 6px",
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function Apparatus() {
  const [activeCase, setActiveCase] = useState<string | null>(null);

  const openCase = (id: string) => setActiveCase(id);
  const closeCase = () => setActiveCase(null);

  const cardStyle = (size: string) => {
    const spans: Record<string, number> = { a: 7, b: 5, c: 5, d: 7 };
    return {
      gridColumn: `span ${spans[size] || 6}`,
      minHeight: size === "c" || size === "d" ? 320 : 360,
    };
  };

  return (
    <section id="proj" data-screen-label="06 Apparatus" style={{ padding: "0 var(--pad-x)" }}>
      <SectionHead num="§ 05" title="Apparatus" meta={"Selected projects\n& published SDKs"} />

      <div
        className="reveal"
        style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)", padding: "40px 0 100px" }}
      >
        <style>{`
          .apparatus-outer { }
          @media (max-width: 900px) { .apparatus-outer { grid-template-columns: 1fr !important; } }
          .proj-grid-12 { display: grid; grid-template-columns: repeat(12, 1fr); gap: var(--gutter); }
          @media (max-width: 900px) { .proj-grid-12 { grid-template-columns: 1fr !important; } .proj-grid-12 > * { grid-column: span 1 !important; min-height: auto !important; } }
          .proj-card { border: 1px solid var(--rule); padding: 26px 26px 80px; position: relative; background: var(--paper); transition: background .3s, border-color .25s; cursor: pointer; }
          .proj-card:hover { background: var(--paper-2); border-color: var(--ink-2); }
          .proj-foot-abs { position: absolute; left: 26px; right: 26px; bottom: 22px; display: flex; justify-content: space-between; align-items: flex-end; font-family: var(--mono); font-size: 11px; color: var(--muted); border-top: 1px solid var(--rule-soft); padding-top: 14px; gap: 12px; }
          .proj-tags-wrap { display: flex; flex-wrap: wrap; gap: 6px; }
          .proj-tags-wrap span { border: 1px solid var(--rule); padding: 3px 7px; font-size: 10.5px; color: var(--ink-2); letter-spacing: 0.04em; }
          .proj-cta { color: var(--ink-2); transition: color .25s, gap .25s; display: inline-flex; gap: 6px; align-items: center; }
          .proj-card:hover .proj-cta { color: var(--accent-ink); gap: 12px; }
          .ds-stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid var(--rule-soft); margin-top: 16px; }
          .ds-mode-item { display: grid; grid-template-columns: 80px 1fr auto; gap: 10px; align-items: baseline; padding-bottom: 6px; border-bottom: 1px dotted var(--rule); font-family: var(--mono); font-size: 11.5px; color: var(--ink-2); }
          @media (max-width: 900px) {
            .dsalingo-layout { grid-template-columns: 1fr !important; }
            .dsalingo-left { border-right: 0 !important; border-bottom: 1px solid var(--rule) !important; padding-bottom: 26px !important; }
            .ds-stat-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
        `}</style>

        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }}>
          Catalogue
        </div>

        <div>
          <div className="proj-grid-12">
            {projects.map((p) => (
              <article
                key={p.id}
                className="proj-card"
                data-case={p.id}
                style={cardStyle(p.size)}
                onClick={() => openCase(p.id)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent-ink)" }}>{p.no}</span>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.08em" }}>{p.year}</span>
                </div>
                <h3 style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(32px, 3.2vw, 46px)", lineHeight: 1, letterSpacing: "-0.01em", margin: "22px 0 6px", color: "var(--ink)" }}>
                  {p.title}
                </h3>
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-2)", letterSpacing: "0.04em" }}>{p.kind}</div>
                {p.swatchLabel && <ProjSwatch dark={p.swatchDark} label={p.swatchLabel} />}
                <p style={{ fontFamily: "var(--read)", fontSize: 15.5, lineHeight: 1.55, color: "var(--ink-2)", margin: "16px 0 0", maxWidth: "52ch" }}>
                  {p.description}
                </p>
                <div className="proj-foot-abs">
                  <div className="proj-tags-wrap">
                    {p.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <span className="proj-cta">{p.cta}</span>
                </div>
              </article>
            ))}
          </div>

          {/* DSAlingo — full-width feature card */}
          <article
            className="proj-card"
            data-case="dsalingo"
            style={{ gridColumn: "span 12", marginTop: "var(--gutter)", padding: 0, border: "1px solid var(--rule)" }}
            onClick={() => openCase("dsalingo")}
          >
            <div className="dsalingo-layout" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
              <div className="dsalingo-left" style={{ padding: "26px 26px 80px", borderRight: "1px solid var(--rule)", position: "relative" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent-ink)" }}>{dsalingo.no}</span>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.08em" }}>{dsalingo.year}</span>
                </div>
                <h3 style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(32px, 3.2vw, 46px)", lineHeight: 1, letterSpacing: "-0.01em", margin: "22px 0 6px", color: "var(--ink)" }}>
                  {dsalingo.title}
                </h3>
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-2)", letterSpacing: "0.04em" }}>
                  {dsalingo.kind}{" "}
                  <em style={{ fontStyle: "italic", color: "var(--muted)" }}>— {dsalingo.siteUrl.replace("https://", "")}</em>
                </div>
                <p style={{ fontFamily: "var(--read)", fontSize: 15.5, lineHeight: 1.55, color: "var(--ink-2)", margin: "16px 0 0", maxWidth: "52ch" }}>
                  {dsalingo.description}
                </p>
                <div className="ds-stat-grid">
                  {dsalingo.stats.map((s) => (
                    <div key={s.k} style={{ padding: 14, borderRight: "1px solid var(--rule-soft)", textAlign: "center" }}>
                      <span style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 28, lineHeight: 1, color: "var(--accent-ink)", display: "block" }}>{s.v}</span>
                      <span style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginTop: 4, display: "block" }}>{s.k}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 24, display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid var(--rule-soft)", paddingTop: 14 }}>
                  <div className="proj-tags-wrap">
                    {dsalingo.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <a
                    href={dsalingo.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj-cta"
                    style={{ textDecoration: "none" }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Live site →
                  </a>
                </div>
              </div>

              <div style={{ padding: "26px 26px 80px", display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>
                    Interaction modes
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {dsalingo.modes.map((m) => (
                      <div key={m.no} className="ds-mode-item">
                        <span style={{ color: "var(--accent-ink)", letterSpacing: "0.08em" }}>{m.no}</span>
                        <span>{m.label}</span>
                        <span style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{m.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 14 }}>
                    Tracks
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {dsalingo.tracks.map((t) => (
                      <div key={t.no} className="ds-mode-item">
                        <span style={{ color: "var(--accent-ink)", letterSpacing: "0.08em" }}>{t.no}</span>
                        <span>{t.label}</span>
                        <span style={{ fontSize: 10, color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{t.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 10 }}>
                    Changelog (latest)
                  </div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", lineHeight: 1.8 }}>
                    {dsalingo.changelog.map((c, i) => (
                      <span key={i}>
                        <strong style={{ color: c.accent ? "var(--accent-ink)" : "var(--ink)" }}>{c.date}</strong>
                        {" · "}{c.note}
                        {i < dsalingo.changelog.length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      <CaseStudyModal caseKey={activeCase} onClose={closeCase} />
    </section>
  );
}
