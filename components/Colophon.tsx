import { colophonMeta } from "@/data/content";

export default function Colophon() {
  return (
    <section id="colo" data-screen-label="11 Colophon" style={{ padding: "0 var(--pad-x)" }}>
      <div
        className="reveal"
        style={{ borderTop: "1px solid var(--rule)", marginTop: 70, padding: "70px 0 50px", display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)" }}
      >
        <style>{`
          @media (max-width: 900px) { .colo-outer { grid-template-columns: 1fr !important; } .colo-grid { grid-template-columns: 1fr !important; } }
          .colo-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: clamp(28px, 5vw, 80px); }
          .colo-p { font-family: var(--read); font-size: 16.5px; line-height: 1.6; color: var(--ink-2); max-width: 60ch; margin: 0 0 16px; }
          .colo-p em { font-style: italic; color: var(--ink); }
          .colo-r { display: grid; grid-template-columns: 130px 1fr; gap: 14px; padding: 12px 0; border-top: 1px solid var(--rule-soft); font-family: var(--mono); font-size: 12px; color: var(--ink-2); }
          .colo-r:last-child { border-bottom: 1px solid var(--rule-soft); }
        `}</style>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }}>
          Colophon
        </div>
        <div className="colo-grid">
          <div>
            <div
              style={{ display: "inline-flex", alignItems: "center", gap: 10, border: "1px solid var(--accent)", padding: "10px 14px", background: "oklch(60% 0.155 38 / 0.06)", color: "var(--accent-ink)", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", margin: "8px 0 22px" }}
            >
              <span style={{ width: 14, height: 14, border: "1px solid var(--accent)", position: "relative", transform: "rotate(45deg)", display: "inline-block", flexShrink: 0 }}>
                <span style={{ position: "absolute", inset: 3, background: "var(--accent)", display: "block" }} />
              </span>
              Designed &amp; engineered with AI
            </div>
            <h2 style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "clamp(38px, 4.6vw, 64px)", lineHeight: 1, letterSpacing: "-0.01em", margin: "0 0 22px", color: "var(--ink)" }}>
              On the making of this document.
            </h2>
            <p className="colo-p">
              This site was designed and built in collaboration with an AI assistant — a deliberate choice, not a disclaimer. The composition, the type system, the marginalia, the rhythm of the sections: all iterated with the model as a peer in the room. <em>The intent is mine; the execution was a conversation.</em>
            </p>
            <p className="colo-p">
              I work this way because AI is a tool I use professionally — for RAG pipelines, for code review, for the long boring middle of any project. It belongs on the portfolio that describes my work.
            </p>
            <p className="colo-p">
              Nothing here is generated <em>at</em> you. There are no auto-rendered hero images, no purple-to-pink gradients, no oversized chat bubbles pretending to be a product. Every line of type was chosen, every margin set on purpose.
            </p>
          </div>
          <div>
            <style>{`
              .colo-r a { color: inherit; text-decoration: none; border-bottom: 1px solid var(--rule); transition: color .25s, border-color .25s; }
              .colo-r a:hover { color: var(--accent-ink); border-color: var(--accent); }
            `}</style>
            {colophonMeta.map((r) => (
              <div key={r.k} className="colo-r">
                <div style={{ color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", fontSize: 10.5 }}>{r.k}</div>
                <div style={{ whiteSpace: "pre-line" }}>
                  {r.k === "Source" ? (
                    <a href={`https://${r.v}`} target="_blank" rel="noopener noreferrer">
                      {r.v}
                    </a>
                  ) : (
                    r.v
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
