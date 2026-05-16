"use client";

import { useEffect, useRef } from "react";
import SectionHead from "./SectionHead";
import { tocEntries } from "@/data/content";

export default function TableOfContents() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const items = el.querySelectorAll(".toc-item");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number((entry.target as HTMLElement).dataset.delay || 0);
            setTimeout(() => entry.target.classList.add("in"), delay);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 30, behavior: "smooth" });
  };

  return (
    <section data-screen-label="02 Index" style={{ padding: "0 var(--pad-x)" }}>
      <SectionHead num="§ 01" title="Index" meta={"Ten fragments\nof a working engineer"} />
      <div
        style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: "var(--gutter)", padding: "36px 0 80px" }}
        className="index-grid-resp"
      >
        <style>{`
          @media (max-width: 900px) {
            .index-grid-resp { grid-template-columns: 1fr !important; }
          }
        `}</style>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10.5, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted)", paddingTop: 6 }}>
          Contents
        </div>
        <div ref={listRef}>
          {tocEntries.map((row, i) => (
            <a
              key={row.num}
              href={row.href}
              onClick={(e) => handleClick(e, row.href)}
              className="toc-item toc-row-el"
              data-delay={i * 60}
              style={{
                display: "grid",
                gridTemplateColumns: "56px 1fr auto",
                gap: "var(--gutter)",
                alignItems: "baseline",
                padding: "18px 0",
                borderTop: "1px solid var(--rule-soft)",
                textDecoration: "none",
                color: "inherit",
                transition: "padding-left .35s cubic-bezier(.2,.7,.2,1), color .25s, opacity .5s, transform .5s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.paddingLeft = "16px";
                (e.currentTarget as HTMLElement).style.color = "var(--accent-ink)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.paddingLeft = "0";
                (e.currentTarget as HTMLElement).style.color = "inherit";
              }}
            >
              <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.08em" }}>{row.num}</span>
              <span style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(24px, 3vw, 38px)", lineHeight: 1, letterSpacing: "-0.01em" }}>
                {row.title}
              </span>
              <span className="toc-p-hide" style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.06em" }}>
                {row.desc}
              </span>
            </a>
          ))}
          <style>{`
            .toc-item:last-child { border-bottom: 1px solid var(--rule-soft); }
            @media (max-width: 900px) {
              .toc-item { grid-template-columns: 40px 1fr !important; }
              .toc-p-hide { display: none !important; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
