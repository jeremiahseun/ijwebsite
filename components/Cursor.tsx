"use client";

import { useEffect, useRef } from "react";

export default function Cursor({ enabled }: { enabled: boolean }) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ mx: 0, my: 0, cx: 0, cy: 0 });

  useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (!cursor || !label) return;

    const p = pos.current;
    p.mx = window.innerWidth / 2;
    p.my = window.innerHeight / 2;
    p.cx = p.mx;
    p.cy = p.my;

    const onMove = (e: MouseEvent) => {
      p.mx = e.clientX;
      p.my = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let raf: number;
    const loop = () => {
      p.cx += (p.mx - p.cx) * 0.28;
      p.cy += (p.my - p.cy) * 0.28;
      cursor.style.transform = `translate(${p.cx - 7}px, ${p.cy - 7}px)`;
      label.style.transform = `translate(${p.cx + 14}px, ${p.cy + 8}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const hoverSel =
      "a, button, [data-entry], .swatch, .mode-btn, [data-case], .toc-row-el, .tech-logo-el, .cv-btn-el, .pr-card";

    const onOver = (e: MouseEvent) => {
      const t = (e.target as Element).closest(hoverSel);
      if (!t) return;
      cursor.classList.add("is-hover");

      let txt = "VIEW";
      if (t.matches('a[href^="mailto:"]')) txt = "WRITE";
      else if (t.matches('a[href^="http"], a[href^="#"]')) txt = "OPEN";
      else if (t.classList.contains("cv-btn-el")) txt = "DOWNLOAD";
      else if (t.closest("[data-entry]")) {
        txt = t.closest("[data-entry]")!.classList.contains("open") ? "CLOSE" : "EXPAND";
      } else if (t.closest("[data-case]")) txt = "CASE STUDY";
      else if (t.classList.contains("tech-logo-el")) {
        txt = (t.getAttribute("data-name") || "STACK").toUpperCase();
      } else if (t.classList.contains("swatch")) txt = "TINT";
      else if (t.classList.contains("mode-btn")) txt = "SWITCH";

      label.textContent = txt;
      label.style.opacity = "1";
    };

    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget || !(e.relatedTarget as Element).closest?.(hoverSel)) {
        cursor.classList.remove("is-hover");
        label.style.opacity = "0";
      }
    };

    document.body.addEventListener("mouseover", onOver);
    document.body.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.removeEventListener("mouseover", onOver);
      document.body.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={cursorRef}
        className="custom-cursor"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 14,
          height: 14,
          pointerEvents: "none",
          zIndex: 9999,
          mixBlendMode: "multiply",
          transform: "translate(-50%,-50%)",
          transition: "width .18s ease, height .18s ease",
        }}
      >
        <style>{`
          .custom-cursor::before, .custom-cursor::after {
            content: ""; position: absolute; background: var(--ink);
          }
          .custom-cursor::before { left: 50%; top: 0; bottom: 0; width: 1px; transform: translateX(-0.5px); }
          .custom-cursor::after  { top: 50%; left: 0; right: 0; height: 1px; transform: translateY(-0.5px); }
          .custom-cursor.is-hover { width: 36px !important; height: 36px !important; }
          .custom-cursor.is-hover::before, .custom-cursor.is-hover::after { background: var(--accent); }
        `}</style>
      </div>
      <div
        ref={labelRef}
        className="cursor-label-el"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          transform: "translate(18px, 8px)",
          fontFamily: "var(--mono)",
          fontSize: 10,
          color: "var(--accent-ink)",
          background: "var(--paper)",
          padding: "2px 6px",
          border: "1px solid var(--rule)",
          pointerEvents: "none",
          zIndex: 9999,
          opacity: 0,
          transition: "opacity .15s ease",
          letterSpacing: "0.04em",
          whiteSpace: "nowrap",
        }}
      />
    </>
  );
}
