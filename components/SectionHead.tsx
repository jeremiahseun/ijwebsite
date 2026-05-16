interface SectionHeadProps {
  num: string;
  title: string;
  meta: string;
}

export default function SectionHead({ num, title, meta }: SectionHeadProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "64px 1fr auto",
        gap: "var(--gutter)",
        alignItems: "baseline",
        paddingTop: "clamp(60px, 7vw, 110px)",
        paddingBottom: "clamp(20px, 2vw, 28px)",
        borderBottom: "1px solid var(--rule)",
      }}
      className="sec-head-grid"
    >
      <style>{`
        @media (max-width: 900px) {
          .sec-head-grid { grid-template-columns: 1fr !important; gap: 6px !important; }
          .sec-head-meta { text-align: left !important; }
        }
      `}</style>
      <div
        style={{
          fontFamily: "var(--mono)",
          fontSize: 11,
          color: "var(--accent-ink)",
          letterSpacing: "0.08em",
        }}
      >
        {num}
      </div>
      <h2
        style={{
          margin: 0,
          fontFamily: "var(--serif)",
          fontStyle: "italic",
          fontWeight: 400,
          fontSize: "clamp(36px, 5vw, 64px)",
          lineHeight: 0.95,
          letterSpacing: "-0.01em",
          color: "var(--ink)",
        }}
      >
        {title}
      </h2>
      <div
        className="sec-head-meta"
        style={{
          fontFamily: "var(--mono)",
          fontSize: 11,
          color: "var(--muted)",
          letterSpacing: "0.06em",
          textAlign: "right",
          whiteSpace: "pre-line",
        }}
      >
        {meta}
      </div>
    </div>
  );
}
