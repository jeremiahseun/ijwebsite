import SectionHead from "./SectionHead";
import { specBlocks } from "@/data/content";

export default function Specifications() {
  return (
    <section id="spec" data-screen-label="07 Specifications" style={{ padding: "0 var(--pad-x)" }}>
      <SectionHead num="§ 06" title="Specifications" meta={"The technical surface,\nitemised"} />

      <div
        className="reveal"
        style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)", padding: "36px 0 110px" }}
      >
        <style>{`
          @media (max-width: 900px) { .specs-outer { grid-template-columns: 1fr !important; } }
          .specs-12 { display: grid; grid-template-columns: repeat(12, 1fr); gap: var(--gutter); }
          @media (max-width: 900px) { .specs-12 { grid-template-columns: 1fr !important; } .specs-12 > * { grid-column: span 1 !important; } }
        `}</style>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }}>
          Spec sheet
        </div>
        <div className="specs-12">
          {specBlocks.map((block) => (
            <div key={block.title} style={{ gridColumn: "span 4", borderTop: "1px solid var(--rule)", paddingTop: 18 }}>
              <h3 style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent-ink)", margin: "0 0 14px", fontWeight: 500 }}>
                {block.title}
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
                {block.items.map((item) => (
                  <li
                    key={item.name}
                    style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "baseline", gap: 12, fontFamily: "var(--mono)", fontSize: 13, color: "var(--ink)", paddingBottom: 6, borderBottom: "1px dotted var(--rule)" }}
                  >
                    {item.name}
                    <span style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.06em" }}>{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
