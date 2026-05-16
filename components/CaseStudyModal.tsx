"use client";

import { useEffect } from "react";
import { caseStudies } from "@/data/caseStudies";

interface Props {
  caseKey: string | null;
  onClose: () => void;
}

export default function CaseStudyModal({ caseKey, onClose }: Props) {
  const c = caseKey ? caseStudies[caseKey] : null;
  const isOpen = !!c;

  useEffect(() => {
    if (isOpen) document.documentElement.style.overflow = "hidden";
    else document.documentElement.style.overflow = "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape" && isOpen) onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  return (
    <>
      <style>{`
        .case-panel {
          position: relative;
          width: min(720px, 96vw);
          background: var(--paper);
          border-left: 1px solid var(--ink);
          overflow-y: auto;
          transform: translateX(40px);
          opacity: 0;
          transition: transform .45s cubic-bezier(.2,.7,.2,1), opacity .35s;
          box-shadow: -30px 0 60px -30px oklch(15% 0.012 60 / 0.35);
        }
        .case-panel.open { transform: translateX(0); opacity: 1; }
        .case-backdrop { position: absolute; inset: 0; background: oklch(15% 0.012 60 / 0.55); backdrop-filter: blur(3px); opacity: 0; transition: opacity .35s ease; }
        .case-backdrop.open { opacity: 1; }
        @media (max-width: 900px) {
          .case-modal-wrap { justify-content: stretch !important; }
          .case-panel { width: 100vw !important; border-left: 0 !important; }
        }
        .case-arch { border: 1px solid var(--rule); padding: 22px; background: var(--paper-2); margin: 8px 0 20px; font-family: var(--mono); font-size: 11.5px; color: var(--ink); line-height: 1.8; white-space: pre; overflow-x: auto; }
        .case-section h3 { font-family: var(--mono); font-size: 10.5px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--accent-ink); margin: 0 0 14px; font-weight: 500; padding-top: 18px; border-top: 1px solid var(--rule); }
        .case-section p { font-family: var(--read); font-size: 16.5px; line-height: 1.6; color: var(--ink-2); margin: 0 0 14px; max-width: 56ch; }
        .case-section p em { font-style: italic; color: var(--ink); }
        .case-section ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
        .case-section ul li { font-family: var(--mono); font-size: 13px; color: var(--ink); padding: 8px 0; border-bottom: 1px dotted var(--rule); display: grid; grid-template-columns: 24px 1fr; gap: 10px; align-items: baseline; }
        .case-section ul li::before { content: "→"; color: var(--accent-ink); }
        .case-outcomes { display: grid; grid-template-columns: repeat(2, 1fr); border: 1px solid var(--rule); }
        .case-out { padding: 18px; border-right: 1px solid var(--rule-soft); border-bottom: 1px solid var(--rule-soft); }
        .case-out:nth-child(2n) { border-right: 0; }
        .case-out:nth-last-child(-n+2) { border-bottom: 0; }
        .case-out .cov { font-family: var(--serif); font-style: italic; font-size: 30px; line-height: 1; color: var(--accent-ink); }
        .case-out .cok { font-family: var(--mono); font-size: 11px; letter-spacing: 0.08em; color: var(--ink-2); margin-top: 6px; line-height: 1.5; }
      `}</style>
      <div
        className="case-modal-wrap"
        role="dialog"
        aria-modal="true"
        style={{ position: "fixed", inset: 0, zIndex: 200, display: isOpen ? "flex" : "none", alignItems: "stretch", justifyContent: "flex-end", pointerEvents: isOpen ? "auto" : "none" }}
      >
        <div className={`case-backdrop ${isOpen ? "open" : ""}`} onClick={onClose} />
        <article className={`case-panel ${isOpen ? "open" : ""}`}>
          <button
            onClick={onClose}
            aria-label="Close case study"
            style={{ position: "absolute", top: 18, right: 22, width: 36, height: 36, border: "1px solid var(--rule)", background: "var(--paper)", cursor: "pointer", fontFamily: "var(--mono)", fontSize: 18, color: "var(--ink)", zIndex: 5, transition: "background .2s, color .2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--ink)"; (e.currentTarget as HTMLElement).style.color = "var(--paper)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--paper)"; (e.currentTarget as HTMLElement).style.color = "var(--ink)"; }}
          >
            ×
          </button>
          {c && (
            <div style={{ padding: "clamp(36px, 5vw, 64px) clamp(28px, 4vw, 52px)" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent-ink)", marginBottom: 14 }}>
                {c.meta}
              </div>
              <h2 style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "clamp(40px, 5vw, 64px)", lineHeight: 0.95, letterSpacing: "-0.02em", margin: "0 0 12px", color: "var(--ink)" }}>
                {c.title}
              </h2>
              <p style={{ fontFamily: "var(--read)", fontSize: 18, lineHeight: 1.5, color: "var(--ink-2)", maxWidth: "50ch", margin: "0 0 28px", fontStyle: "italic" }}>
                {c.tag}
              </p>
              {c.sections.map((s, i) => (
                <section key={i} className="case-section">
                  <h3>{s.h}</h3>
                  {s.p?.map((p, pi) => (
                    <p key={pi} dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                  {s.arch && <div className="case-arch">{s.arch}</div>}
                  {s.list && (
                    <ul>
                      {s.list.map((item, li) => <li key={li}>{item}</li>)}
                    </ul>
                  )}
                </section>
              ))}
              {c.out && (
                <section className="case-section">
                  <h3>Outcomes</h3>
                  <div className="case-outcomes">
                    {c.out.map((o, oi) => (
                      <div key={oi} className="case-out">
                        <div className="cov">{o.v}</div>
                        <div className="cok">{o.k}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </article>
      </div>
    </>
  );
}
