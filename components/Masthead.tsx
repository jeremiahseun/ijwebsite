import { personal, tickerItems } from "@/data/content";
import { StoreLogos, SdkLogos } from "./TechLogos";

export default function Masthead() {
  const doubled = [...tickerItems, ...tickerItems];

  return (
    <section
      data-screen-label="01 Masthead"
      style={{
        minHeight: "100svh",
        display: "grid",
        gridTemplateRows: "1fr auto",
        paddingTop: 56,
        paddingBottom: 28,
        position: "relative",
        zIndex: 2,
        padding: "56px var(--pad-x) 28px",
      }}
    >
      <div />

      <div style={{ display: "grid", gridTemplateColumns: "1fr", alignContent: "end", gap: "clamp(16px, 2.5vw, 28px)" }}>
        {/* Name foot */}
        <div className="name-foot-grid" style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "var(--gutter)", alignItems: "end", marginTop: "clamp(20px, 2.5vw, 36px)" }}>
          <style>{`
            @media (max-width: 900px) {
              .name-foot-grid { grid-template-columns: 1fr !important; gap: 14px !important; }
              .name-rr { text-align: left !important; }
            }
            @media (max-width: 900px) {
              .masthead-foot-grid { grid-template-columns: 1fr !important; gap: 14px !important; }
              .mf-center, .mf-right { text-align: left !important; }
            }
          `}</style>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.05em", lineHeight: 1.6 }}>
            ¶ <span style={{ color: "var(--ink)" }}>No. 01</span> &nbsp;/&nbsp; Lagos, Nigeria<br />
            Six years architecting cross-platform mobile<br />
            applications and SDKs for engineers.
          </div>
          <div style={{ textAlign: "center", fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.32em", textTransform: "uppercase", color: "var(--ink)", paddingBottom: 8 }}>
            FLUTTER · SWIFT · KOTLIN · RN · EXPO · <span style={{ color: "var(--accent-ink)" }}>AI&#8209;NATIVE</span>
          </div>
          <div className="name-rr" style={{ textAlign: "right", fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.05em", lineHeight: 1.6 }}>
            Plugin author on <span style={{ color: "var(--ink)" }}>pub.dev</span><br />
            Merged PRs to <span style={{ color: "var(--ink)" }}>PostHog &amp; Stripe</span><br />
            Currently writing <span style={{ color: "var(--ink)" }}>CircleBox</span>.
          </div>
        </div>

        {/* Big name */}
        <div>
          <h1
            style={{
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: "clamp(64px, 13.2vw, 220px)",
              lineHeight: 0.86,
              letterSpacing: "-0.025em",
              margin: 0,
              color: "var(--ink)",
            }}
          >
            {personal.name.first}
            <br />
            <span style={{ fontStyle: "italic" }}>{personal.name.last}</span>
            <span style={{ fontStyle: "italic", color: "var(--accent-ink)", display: "inline-block", transform: "translateY(0.02em)" }}>.</span>
          </h1>
        </div>

        {/* Dual band */}
        <div
          className="dual-band-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            gap: 0,
            border: "1px solid var(--rule)",
            marginTop: "clamp(20px, 2.5vw, 32px)",
          }}
        >
          <style>{`
            @media (max-width: 900px) {
              .dual-band-grid { grid-template-columns: 1fr !important; }
              .dual-sep-el { display: none !important; }
              .dual-item-first { border-right: 0 !important; border-bottom: 1px solid var(--rule) !important; }
            }
          `}</style>

          <div className="dual-item-first" style={{ padding: "clamp(18px, 2.5vw, 30px) clamp(18px, 2.5vw, 32px)", display: "flex", flexDirection: "column", gap: 6, borderRight: "1px solid var(--rule)" }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)" }}>01 / Surface</span>
            <span style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "clamp(28px, 3.5vw, 52px)", lineHeight: 0.95, letterSpacing: "-0.01em", color: "var(--ink)" }}>
              Production<br />Apps
            </span>
            <span style={{ fontFamily: "var(--read)", fontSize: "clamp(14px, 1.1vw, 16px)", lineHeight: 1.5, color: "var(--ink-2)", maxWidth: "40ch", marginTop: 6 }}>
              Full-stack mobile products — shipped to real users, measured in MAU, stress-tested in production.
            </span>
            <StoreLogos />
          </div>

          <div className="dual-sep-el" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "0 clamp(14px, 2vw, 28px)", fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "clamp(40px, 5vw, 80px)", color: "var(--accent-ink)", borderLeft: "1px solid var(--rule)", borderRight: "1px solid var(--rule)", lineHeight: 1, userSelect: "none" }}>
            ×
          </div>

          <div style={{ padding: "clamp(18px, 2.5vw, 30px) clamp(18px, 2.5vw, 32px)", display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)" }}>02 / Layer</span>
            <span style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "clamp(28px, 3.5vw, 52px)", lineHeight: 0.95, letterSpacing: "-0.01em", color: "var(--ink)" }}>
              Mobile<br />SDKs
            </span>
            <span style={{ fontFamily: "var(--read)", fontSize: "clamp(14px, 1.1vw, 16px)", lineHeight: 1.5, color: "var(--ink-2)", maxWidth: "40ch", marginTop: 6 }}>
              Libraries that live inside other developers&apos; <code style={{ fontFamily: "var(--mono)", fontSize: "0.9em" }}>pubspec.yaml</code>, <code style={{ fontFamily: "var(--mono)", fontSize: "0.9em" }}>Package.swift</code>, and <code style={{ fontFamily: "var(--mono)", fontSize: "0.9em" }}>build.gradle</code>.
            </span>
            <SdkLogos />
          </div>
        </div>

        {/* Ticker */}
        <div style={{ borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)", padding: "11px 0", overflow: "hidden", display: "flex", alignItems: "center", gap: 24, marginTop: 36 }}>
          <span style={{ flex: "0 0 auto", fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent-ink)", paddingRight: 16, borderRight: "1px solid var(--rule)" }}>
            Now Building
          </span>
          <div style={{ flex: 1, overflow: "hidden", maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)" }}>
            <div
              className="ticker-track"
              style={{ display: "inline-flex", gap: 56, whiteSpace: "nowrap", fontFamily: "var(--mono)", fontSize: 12.5, color: "var(--ink-2)" }}
            >
              {doubled.map((item, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
                  <i style={{ color: "var(--accent-ink)", fontStyle: "normal" }}>+</i>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Masthead foot */}
        <div
          className="masthead-foot-grid"
          style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "var(--gutter)", alignItems: "end", paddingTop: 28, fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.04em" }}
        >
          <div>EST. {personal.established} · {personal.yearsInMobile} YRS IN MOBILE</div>
          <div className="mf-center" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "var(--ink-2)" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              PROCEED
              <span
                className="arrow-anim"
                style={{ display: "inline-block", width: 1, height: 22, background: "var(--ink-2)" }}
              />
            </span>
          </div>
          <div className="mf-right" style={{ textAlign: "right" }}>SET IN INSTRUMENT SERIF &amp; PLEX MONO</div>
        </div>
      </div>
    </section>
  );
}
