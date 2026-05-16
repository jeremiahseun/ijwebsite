"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/content";

export default function SiteFooter() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const t = new Intl.DateTimeFormat("en-GB", {
        timeZone: personal.timezoneId,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setTime(t);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <style>{`
        .foot-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; }
        @media (max-width: 900px) { .foot-grid { grid-template-columns: 1fr !important; } .foot-c, .foot-r { text-align: left !important; } }
      `}</style>
      <footer
        className="foot-grid"
        style={{
          borderTop: "1px solid var(--rule)",
          padding: "22px var(--pad-x)",
          gap: 12,
          fontFamily: "var(--mono)",
          fontSize: 10.5,
          color: "var(--muted)",
          letterSpacing: "0.08em",
        }}
      >
        <div>© MMXXVI JEREMIAH ISRAEL · ALL WORK PRESENT TENSE</div>
        <div className="foot-c" style={{ textAlign: "center" }}>— END OF DOCUMENT —</div>
        <div className="foot-r" style={{ textAlign: "right" }}>
          {time || "—:—"} · LAGOS / WAT
        </div>
      </footer>
    </>
  );
}
