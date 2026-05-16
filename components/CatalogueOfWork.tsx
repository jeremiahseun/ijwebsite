"use client";

import { useState } from "react";
import SectionHead from "./SectionHead";
import { workEntries } from "@/data/content";

export default function CatalogueOfWork() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="work" data-screen-label="05 Catalogue of Work" style={{ padding: "0 var(--pad-x)" }}>
      <SectionHead num="§ 04" title="Catalogue of Work" meta={"Five positions\n2022 → present"} />

      <div
        className="reveal"
        style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)", padding: "24px 0 90px" }}
      >
        <style>{`
          .work-outer { }
          @media (max-width: 900px) {
            .work-outer { grid-template-columns: 1fr !important; }
          }
          .entry-grid {
            display: grid;
            grid-template-columns: 110px 1fr auto;
            gap: var(--gutter);
            align-items: start;
            padding: 28px 0;
            border-top: 1px solid var(--rule-soft);
            cursor: pointer;
            transition: padding-left .35s cubic-bezier(.2,.7,.2,1);
          }
          .entry-grid:hover { padding-left: 16px; }
          .entry-grid:last-child { border-bottom: 1px solid var(--rule-soft); }
          @media (max-width: 900px) {
            .entry-grid { grid-template-columns: 1fr !important; gap: 4px !important; }
            .entry-toggle { display: none !important; }
            .detail-grid-inner { grid-template-columns: 1fr !important; }
          }
          .detail-wrap { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .55s cubic-bezier(.2,.7,.2,1), margin-top .35s; margin-top: 0; }
          .detail-wrap.open { grid-template-rows: 1fr; margin-top: 16px; }
          .detail-wrap > div { overflow: hidden; }
          .detail-grid-inner { display: grid; grid-template-columns: 1fr 1fr; gap: var(--gutter); padding: 16px 0 4px; border-top: 1px solid var(--rule-soft); }
          .plus-icon { display: inline-block; width: 12px; height: 12px; position: relative; margin-right: 8px; transition: transform .35s ease; vertical-align: -1px; }
          .plus-icon::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: var(--ink-2); transform: translateY(-0.5px); }
          .plus-icon::after  { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 1px; background: var(--ink-2); transform: translateX(-0.5px); }
          .plus-icon.open { transform: rotate(45deg); }
        `}</style>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }}>
          Roles
        </div>
        <div>
          {workEntries.map((e, i) => {
            const isOpen = openIndex === i;
            return (
              <article
                key={i}
                className="entry-grid"
                data-entry
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
              >
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.06em", paddingTop: 14 }}>
                  {e.period}
                </div>
                <div>
                  <h3
                    style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(26px, 2.6vw, 36px)", lineHeight: 1.05, letterSpacing: "-0.01em", color: "var(--ink)", margin: 0 }}
                  >
                    {e.role}
                    {e.roleNote && (
                      <span style={{ color: "var(--muted)", fontStyle: "normal", fontSize: "0.7em", letterSpacing: "0.1em" }}> ({e.roleNote})</span>
                    )}
                  </h3>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-2)", marginTop: 8, letterSpacing: "0.04em" }}>
                    {e.company}
                    <span style={{ color: "var(--rule)", margin: "0 8px" }}>/</span>
                    {e.location}
                    <span style={{ color: "var(--rule)", margin: "0 8px" }}>/</span>
                    {e.type}
                  </div>
                  <div className={`detail-wrap ${isOpen ? "open" : ""}`}>
                    <div>
                      <div className="detail-grid-inner">
                        <p style={{ fontFamily: "var(--read)", fontSize: 16, lineHeight: 1.55, color: "var(--ink-2)", margin: "0 0 14px", maxWidth: "56ch" }}>
                          {e.description}
                        </p>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
                          {e.stats.map((s, si) => (
                            <div
                              key={si}
                              style={{ display: "grid", gridTemplateColumns: "84px 1fr", gap: 12, alignItems: "baseline", borderBottom: "1px dotted var(--rule)", paddingBottom: 10 }}
                            >
                              <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 28, lineHeight: 1, color: "var(--accent-ink)" }}>{s.v}</div>
                              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-2)", lineHeight: 1.5 }}>{s.k}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="entry-toggle"
                  style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase", alignSelf: "start", paddingTop: 16, whiteSpace: "nowrap" }}
                >
                  <span className={`plus-icon ${isOpen ? "open" : ""}`} />
                  READ
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
