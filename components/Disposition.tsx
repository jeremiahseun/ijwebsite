import SectionHead from "./SectionHead";

export default function Disposition() {
  return (
    <section id="about" data-screen-label="04 Disposition" style={{ padding: "0 var(--pad-x)" }}>
      <SectionHead num="§ 03" title="Disposition" meta={"A short essay\non what I do all day"} />

      <div
        className="reveal"
        style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)", padding: "56px 0 110px" }}
      >
        <style>{`
          .about-outer { grid-template-columns: 64px 1fr !important; }
          .about-inner { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 5vw, 80px); }
          @media (max-width: 900px) {
            .about-outer { grid-template-columns: 1fr !important; }
            .about-inner { grid-template-columns: 1fr !important; }
          }
          .drop-cap {
            font-family: var(--serif);
            font-style: italic;
            float: left;
            font-size: 3.6em;
            line-height: 0.85;
            margin: 0.06em 0.08em 0 -0.04em;
            color: var(--accent-ink);
          }
          .about-p { font-family: var(--read); font-size: clamp(17px, 1.25vw, 19px); line-height: 1.55; color: var(--ink-2); margin: 0 0 18px; }
          .about-p em { font-style: italic; color: var(--ink); }
          .about-p .nb { color: var(--ink); border-bottom: 1px solid var(--accent); padding-bottom: 1px; }
          .about-p code { font-family: var(--mono); font-size: 0.92em; color: var(--ink); }
          .pull-quote { font-family: var(--serif) !important; font-style: italic; font-size: clamp(24px, 2.4vw, 34px) !important; line-height: 1.18 !important; color: var(--ink) !important; border-left: 1px solid var(--accent); padding-left: 18px; margin: 12px 0 24px !important; }
        `}</style>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }}>
          An essay
        </div>
        <div className="about-inner">
          <div>
            <p className="about-p">
              <span className="drop-cap">T</span>here is something deeply satisfying about writing an
              abstraction that other developers actually <em>adopt</em>. Good SDK design is an
              underrated skill — you have to get the ergonomics right, on the first try,
              because every typo becomes someone else&apos;s <span className="nb">stack trace at 3 a.m.</span>{" "}
              I spend most of my time thinking about that.
            </p>
            <p className="about-p">
              I&apos;m a mobile engineer with six years of experience and a particular
              obsession with building things <em>other developers use</em>. If it ships as a
              dependency in someone else&apos;s <code>pubspec.yaml</code>,{" "}
              <code>Package.swift</code>, or <code>build.gradle</code> — I&apos;m interested.
            </p>
            <p className="about-p pull-quote">
              &ldquo;Cross&#8209;platform without the excuses. Flutter for shared logic, Kotlin
              for Android-specific performance work, idiomatic Swift when iOS needs
              native behaviour. One solution does not fit everything.&rdquo;
            </p>
          </div>
          <div>
            <p className="about-p">
              I build AI products, but not the <em>&ldquo;added a GPT call to a button&rdquo;</em> kind.
              The kind where the intelligence is the product — RAG pipelines that
              actually retrieve, vector stores that fit in your pocket, agents that
              know when to be quiet.
            </p>
            <p className="about-p">
              Open source is where I keep myself honest. If you&apos;ve ever had a stranger
              leave a thoughtful review on your PR at midnight, you know why people do
              this. I try to be that stranger.
            </p>
            <p className="about-p">
              Outside of code: I love God, I love coffee, and I carry the irrational
              confidence that <em>this time</em> the build will pass on the first try.
            </p>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", lineHeight: 1.6, borderTop: "1px solid var(--rule)", paddingTop: 12, marginTop: 24 }}>
              <strong style={{ color: "var(--ink)", fontWeight: 500 }}>¶ Note —</strong>{" "}
              English (fluent), Spanish (conversational), Yorùbá (mother tongue).
              I read about widget rendering pipelines for fun, and I&apos;ll happily argue
              about platform channels at a whiteboard.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
