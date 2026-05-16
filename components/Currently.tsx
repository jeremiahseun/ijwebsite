import SectionHead from "./SectionHead";
import { currentProjects, sideCards } from "@/data/content";

export default function Currently() {
  return (
    <section id="now" data-screen-label="03 Currently" style={{ padding: "0 var(--pad-x)" }}>
      <SectionHead num="§ 02" title="Currently" meta={"Updated 16 May 2026\nLagos, Nigeria · WAT"} />

      <div
        className="reveal"
        style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)", padding: "48px 0 110px" }}
      >
        <style>{`
          .currently-inner { display: grid; grid-template-columns: 1fr 1fr 0.72fr; gap: var(--gutter); align-items: stretch; }
          @media (max-width: 900px) {
            .currently-outer { grid-template-columns: 1fr !important; }
            .currently-inner { grid-template-columns: 1fr !important; }
          }
        `}</style>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }} className="currently-outer-label">
          In Progress
        </div>
        <div className="currently-inner">
          {currentProjects.map((p) => (
            <article
              key={p.title}
              style={{
                border: "1px solid var(--rule)",
                padding: 28,
                background: "var(--paper-2)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ content: "", position: "absolute", right: -90, top: -90, width: 240, height: 240, background: "radial-gradient(circle, var(--accent) 0%, transparent 65%)", opacity: 0.1 }} />
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent-ink)" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", boxShadow: "0 0 0 3px oklch(60% 0.155 38 / 0.15)", display: "inline-block" }} />
                {p.tag}
              </span>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "clamp(34px, 4.5vw, 56px)", fontStyle: "italic", fontWeight: 400, lineHeight: 1, letterSpacing: "-0.01em", margin: "16px 0 10px" }}>
                {p.title}
              </h3>
              <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-2)", marginBottom: 4, letterSpacing: "0.04em" }}>
                {p.subtitle}
              </div>
              <p style={{ fontFamily: "var(--read)", fontSize: 17, lineHeight: 1.55, color: "var(--ink-2)", maxWidth: "56ch", margin: "0 0 24px" }}>
                {p.description}
              </p>
              <div
                className="curr-specs-grid"
                style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, borderTop: "1px solid var(--rule)", paddingTop: 18 }}
              >
                <style>{`
                  @media (max-width: 900px) {
                    .curr-specs-grid { grid-template-columns: repeat(2, 1fr) !important; }
                  }
                `}</style>
                {p.specs.map((s) => (
                  <div key={s.k}>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>{s.k}</div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: s.accent ? "var(--accent-ink)" : "var(--ink)", marginTop: 4 }}>{s.v}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}

          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: "var(--gutter)" }}>
            {sideCards.map((c) => (
              <div
                key={c.key}
                style={{
                  border: "1px solid var(--rule)",
                  padding: 22,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  minHeight: 180,
                  background: c.alt ? "var(--ink)" : "transparent",
                  borderColor: c.alt ? "var(--ink)" : "var(--rule)",
                }}
              >
                <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: c.alt ? "oklch(70% 0.012 60)" : "var(--muted)" }}>
                  {c.key}
                </div>
                <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 28, lineHeight: 1.05, color: c.alt ? "var(--paper)" : "var(--ink)", marginTop: 14 }}>
                  {c.value}
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: c.alt ? "oklch(70% 0.012 60)" : "var(--muted)", marginTop: 12 }}>
                  {c.foot}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
