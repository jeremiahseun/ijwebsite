"use client";

import { useCallback, useEffect, useState } from "react";
import Chrome from "@/components/Chrome";
import Cursor from "@/components/Cursor";
import Masthead from "@/components/Masthead";
import MetricsStrip from "@/components/MetricsStrip";
import TableOfContents from "@/components/TableOfContents";
import Currently from "@/components/Currently";
import Disposition from "@/components/Disposition";
import CatalogueOfWork from "@/components/CatalogueOfWork";
import Apparatus from "@/components/Apparatus";
import Specifications from "@/components/Specifications";
import Contributions from "@/components/Contributions";
import Activity from "@/components/Activity";
import Correspondence from "@/components/Correspondence";
import Colophon from "@/components/Colophon";
import SiteFooter from "@/components/SiteFooter";
import TweaksPanel from "@/components/TweaksPanel";

export default function Home() {
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [cursorEnabled, setCursorEnabled] = useState(true);

  const openTweaks = useCallback(() => setTweaksOpen(true), []);
  const closeTweaks = useCallback(() => setTweaksOpen(false), []);
  const handleCursorChange = useCallback((enabled: boolean) => setCursorEnabled(enabled), []);

  /* T → tweaks toggle */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as Element).tagName;
      if (e.key === "t" && !["INPUT", "TEXTAREA"].includes(tag)) {
        setTweaksOpen((v) => !v);
      }
      if (e.key === "Escape") setTweaksOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  /* Scroll reveal */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Cursor enabled={cursorEnabled} />
      <Chrome onTweaksOpen={openTweaks} />

      <main style={{ position: "relative", zIndex: 2 }}>
        <Masthead />
        <MetricsStrip />
        <TableOfContents />
        <Currently />
        <Disposition />
        <CatalogueOfWork />
        <Apparatus />
        <Specifications />
        <Contributions />
        <Activity />
        <Correspondence />
        <Colophon />
      </main>

      <SiteFooter />

      <TweaksPanel
        isOpen={tweaksOpen}
        onClose={closeTweaks}
        onCursorChange={handleCursorChange}
      />
    </>
  );
}
