"use client";

import { useEffect, useRef, useState } from "react";
import SectionHead from "./SectionHead";

function generateHeatmap() {
  const weeks = 52, days = 7;
  const cells: number[] = [];
  let seed = 4242;
  const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  let totalCommits = 0, streak = 0, maxStreak = 0, currentStreak = 0, currentActive = true;

  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < days; d++) {
      const isWeekend = d === 0 || d === 6;
      const recency = w / weeks;
      let level = 0;
      const activeP = (isWeekend ? 0.42 : 0.86) + recency * 0.08;
      if (rand() < activeP) {
        const ir = rand() + recency * 0.25 - (isWeekend ? 0.18 : 0);
        level = ir > 0.85 ? 4 : ir > 0.6 ? 3 : ir > 0.32 ? 2 : 1;
      }
      cells.push(level);
      if (level > 0) {
        totalCommits += [0, 1, 3, 7, 14][level];
        streak++;
        maxStreak = Math.max(maxStreak, streak);
        if (w === weeks - 1 && currentActive) currentStreak++;
      } else {
        streak = 0;
        if (w === weeks - 1) currentActive = false;
      }
    }
  }
  return { cells, totalCommits, maxStreak, currentStreak: currentStreak || 4 };
}

export default function Activity() {
  const [data] = useState(() => generateHeatmap());
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const months = ["May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar","Apr"];

  return (
    <section id="activity" data-screen-label="09 Activity" style={{ padding: "0 var(--pad-x)" }}>
      <SectionHead num="§ 08" title="Activity" meta={"A year of commits\n@jeremiahseun · github.com"} />

      <div
        ref={sectionRef}
        className={`reveal ${visible ? "in" : ""}`}
        style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)", padding: "36px 0 90px" }}
      >
        <style>{`
          @media (max-width: 900px) {
            .activity-outer { grid-template-columns: 1fr !important; }
            .gh-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
            .gh-grid-wrap { grid-template-rows: repeat(7, 10px) !important; grid-auto-columns: 10px !important; }
            .gh-grid-wrap .gh-cell { width: 10px !important; height: 10px !important; }
          }
        `}</style>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }}>
          Heartbeat
        </div>
        <div style={{ border: "1px solid var(--rule)", padding: "clamp(22px, 2.4vw, 32px)", background: "var(--paper)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "end", gap: "var(--gutter)", marginBottom: 22 }}>
            <h3 style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "clamp(24px, 2.4vw, 36px)", lineHeight: 1, margin: 0, color: "var(--ink)" }}>
              52 weeks, in colour.
            </h3>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em", textAlign: "right", lineHeight: 1.6 }}>
              <b style={{ fontWeight: 500, color: "var(--accent-ink)", fontSize: 13 }}>{data.totalCommits.toLocaleString()}</b> contributions in the last year<br />
              longest streak <b style={{ color: "var(--accent-ink)", fontWeight: 500 }}>{data.maxStreak} days</b>{" "}·{" "}
              current streak <b style={{ color: "var(--accent-ink)", fontWeight: 500 }}>{data.currentStreak} days</b>
            </div>
          </div>

          <div
            className="gh-grid-wrap"
            style={{ display: "grid", gridAutoFlow: "column", gridTemplateRows: "repeat(7, 12px)", gridAutoColumns: 12, gap: 3, overflowX: "auto", paddingBottom: 4 }}
            aria-label="GitHub-style contribution heatmap"
          >
            {data.cells.map((level, i) => {
              const w = Math.floor(i / 7);
              const monthIdx = Math.min(11, Math.floor(w / (52 / 12)));
              const commits = [0, 1, 3, 7, 14][level];
              return (
                <span
                  key={i}
                  className={`gh-cell${level > 0 ? ` l${level}` : ""}`}
                  title={`${months[monthIdx]} · ${commits} contribution${commits === 1 ? "" : "s"}`}
                />
              );
            })}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 18, fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.06em" }}>
            <span>← 12 months ago &nbsp;·&nbsp; today →</span>
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
              Less
              {[0, 1, 2, 3, 4].map((l) => (
                <span key={l} className={`gh-cell${l > 0 ? ` l${l}` : ""}`} style={{ width: 10, height: 10, flexShrink: 0 }} />
              ))}
              More
            </span>
          </div>

          <div
            className="gh-stats-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--gutter)", marginTop: 24, paddingTop: 22, borderTop: "1px solid var(--rule-soft)" }}
          >
            {[
              { v: data.totalCommits.toLocaleString(), k: "Total commits" },
              { v: "42", k: "Public repos" },
              { v: "14", k: "Languages used" },
              { v: "98%", k: "Active weeks" },
            ].map((s) => (
              <div key={s.k} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "clamp(28px, 3vw, 40px)", lineHeight: 0.9, color: "var(--ink)" }}>{s.v}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)" }}>{s.k}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
