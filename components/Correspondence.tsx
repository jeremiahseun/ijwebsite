import SectionHead from "./SectionHead";
import { personal } from "@/data/content";

export default function Correspondence() {
  return (
    <section id="contact" data-screen-label="10 Correspondence" style={{ padding: "0 var(--pad-x)" }}>
      <SectionHead num="§ 09" title="Correspondence" meta={"If it ships as a library,\nI want to hear about it"} />

      <div
        className="reveal"
        style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)", padding: "40px 0 100px" }}
      >
        <style>{`
          @media (max-width: 900px) { .contact-outer { grid-template-columns: 1fr !important; } }
          .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 5vw, 80px); align-items: end; }
          @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr !important; } }
          .contact-row { display: grid; grid-template-columns: 110px 1fr auto; gap: 14px; padding: 14px 0; border-top: 1px solid var(--rule-soft); align-items: baseline; font-family: var(--mono); font-size: 13px; }
          .contact-row:last-child { border-bottom: 1px solid var(--rule-soft); }
          .big-mail { font-family: var(--serif); font-style: italic; font-size: clamp(48px, 8.5vw, 140px); line-height: 0.95; letter-spacing: -0.025em; color: var(--ink); display: block; text-decoration: none; transition: color .35s; word-break: break-word; }
          .big-mail:hover { color: var(--accent-ink); }
          .contact-row a { color: inherit; text-decoration: none; border-bottom: 1px solid var(--rule); padding-bottom: 1px; }
          .contact-row a:hover { color: var(--accent-ink); border-color: var(--accent); }
          .cv-btn-el { display: inline-flex; align-items: center; gap: 12px; padding: 14px 22px; border: 1px solid var(--ink); background: var(--ink); color: var(--paper); text-decoration: none; font-family: var(--mono); font-size: 11.5px; letter-spacing: 0.16em; text-transform: uppercase; transition: background .3s, color .3s, transform .25s; margin-top: 22px; }
          .cv-btn-el:hover { background: var(--accent-ink); border-color: var(--accent-ink); transform: translateY(-2px); }
        `}</style>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }}>
          Reach
        </div>
        <div className="contact-grid">
          <div>
            <a className="big-mail" href={`mailto:${personal.email}`}>
              {personal.email.split("@")[0]}
              <span style={{ color: "var(--accent-ink)", fontStyle: "italic" }}>@</span>
              {personal.email.split("@")[1]}
            </a>
          </div>
          <div>
            <div className="contact-row">
              <span style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.14em", textTransform: "uppercase" }}>Phone</span>
              <span style={{ color: "var(--ink)" }}>{personal.phone}</span>
              <span></span>
            </div>
            <div className="contact-row">
              <span style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.14em", textTransform: "uppercase" }}>Based</span>
              <span style={{ color: "var(--ink)" }}>{personal.location} · {personal.timezone}</span>
              <span></span>
            </div>
            <div className="contact-row">
              <span style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.14em", textTransform: "uppercase" }}>GitHub</span>
              <span><a href={personal.githubUrl}>@{personal.github}</a></span>
              <span>↗</span>
            </div>
            <div className="contact-row">
              <span style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.14em", textTransform: "uppercase" }}>LinkedIn</span>
              <span><a href={personal.linkedinUrl}>{personal.linkedin}</a></span>
              <span>↗</span>
            </div>
            <div className="contact-row">
              <span style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.14em", textTransform: "uppercase" }}>pub.dev</span>
              <span><a href={personal.pubdevUrl}>{personal.pubdev}</a></span>
              <span>↗</span>
            </div>
            <div className="contact-row">
              <span style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.14em", textTransform: "uppercase" }}>Status</span>
              <span style={{ color: "var(--accent-ink)" }}>{personal.availability}</span>
              <span></span>
            </div>
            <a
              className="cv-btn-el"
              href={`/${personal.cvFilename}`}
              download={personal.cvFilename}
            >
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ width: 16, height: 16 }}>
                <path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M2 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download CV
              <span style={{ color: "oklch(75% 0 0)", fontSize: 9.5, letterSpacing: "0.1em", borderLeft: "1px solid oklch(50% 0 0)", paddingLeft: 12 }}>PDF · 2 pages</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
