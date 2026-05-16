"use client";

import React from "react";

interface TechLogoItem {
  name: string;
  src: string;
}

const STORE_LOGOS: TechLogoItem[] = [
  { name: "App Store", src: "/logos/appstore.png" },
  { name: "Google Play", src: "/logos/googleplay.png" },
];

const SDK_LOGOS: TechLogoItem[] = [
  { name: "Flutter", src: "/logos/flutter.png" },
  { name: "React Native", src: "/logos/reactnative.png" },
  { name: "Kotlin", src: "/logos/kotlin.png" },
  { name: "Swift", src: "/logos/swift.png" },
];

function TechLogo({ name, src }: TechLogoItem) {
  return (
    <span
      className="tech-logo-el"
      data-name={name}
      title={name}
      style={{
        width: 34,
        height: 34,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform .25s cubic-bezier(.2,.7,.2,1), filter .25s",
        position: "relative",
        filter: "grayscale(0.3) brightness(0.97)",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-3px) scale(1.06)";
        (e.currentTarget as HTMLElement).style.filter = "grayscale(0) brightness(1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "";
        (e.currentTarget as HTMLElement).style.filter = "grayscale(0.3) brightness(0.97)";
      }}
    >
      <span style={{ width: "100%", height: "100%", display: "block" }}>
        <img
          src={src}
          alt={name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
        />
      </span>
    </span>
  );
}

export function StoreLogos() {
  return (
    <div
      style={{
        display: "flex",
        gap: "clamp(10px, 1.4vw, 18px)",
        alignItems: "center",
        marginTop: 18,
        paddingTop: 16,
        borderTop: "1px dotted var(--rule)",
        flexWrap: "wrap",
      }}
    >
      <span
        style={{
          fontFamily: "var(--mono)",
          fontSize: 10,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginRight: 4,
        }}
      >
        Shipped to →
      </span>
      {STORE_LOGOS.map((l) => (
        <TechLogo key={l.name} {...l} />
      ))}
    </div>
  );
}

export function SdkLogos() {
  return (
    <div
      style={{
        display: "flex",
        gap: "clamp(10px, 1.4vw, 18px)",
        alignItems: "center",
        marginTop: 18,
        paddingTop: 16,
        borderTop: "1px dotted var(--rule)",
        flexWrap: "wrap",
      }}
    >
      <span
        style={{
          fontFamily: "var(--mono)",
          fontSize: 10,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginRight: 4,
        }}
      >
        Built in →
      </span>
      {SDK_LOGOS.map((l) => (
        <TechLogo key={l.name} {...l} />
      ))}
    </div>
  );
}
