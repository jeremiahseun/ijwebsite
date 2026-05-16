import SectionHead from "./SectionHead";
import { contributions } from "@/data/content";

export default function Contributions() {
  return (
    <section id="contrib" data-screen-label="08 Contributions" style={{ padding: "0 var(--pad-x)" }}>
      <SectionHead num="§ 07" title="Contributions" meta={"Open source & merged PRs\nin libraries you've probably installed"} />

      <div
        className="reveal"
        style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)", padding: "30px 0 110px" }}
      >
        <style>{`
          @media (max-width: 900px) { .contrib-outer { grid-template-columns: 1fr !important; } }
          .contrib-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--gutter); }
          @media (max-width: 900px) { .contrib-grid { grid-template-columns: 1fr !important; } }
          .pr-card { border: 1px solid var(--rule); padding: 24px; display: grid; grid-template-rows: auto auto 1fr auto; gap: 14px; background: var(--paper); transition: background .3s; }
          .pr-card:hover { background: var(--paper-2); }
        `}</style>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }}>
          Merged
        </div>
        <div className="contrib-grid">
          {contributions.map((pr) => (
            <article key={pr.no} className="pr-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", color: "var(--accent-ink)", textTransform: "uppercase" }}>{pr.no}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.06em", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 8, height: 8, background: "oklch(58% 0.16 295)", borderRadius: "50%", display: "inline-block" }} />
                  {pr.status}
                </span>
              </div>
              <h3 style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 30, lineHeight: 1.05, margin: 0, color: "var(--ink)" }}>
                {pr.title}
              </h3>
              <p style={{ fontFamily: "var(--read)", fontSize: 15, lineHeight: 1.55, color: "var(--ink-2)", margin: 0, maxWidth: "50ch" }}>
                {pr.description}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", borderTop: "1px solid var(--rule-soft)", paddingTop: 12 }}>
                <span>{pr.repo}</span>
                <span style={{ color: "var(--accent-ink)" }}>✓ shipped</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
