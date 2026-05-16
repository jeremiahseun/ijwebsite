export interface CaseStudySection {
  h: string;
  p?: string[];
  arch?: string;
  list?: string[];
}

export interface CaseStudyOutcome {
  v: string;
  k: string;
}

export interface CaseStudy {
  meta: string;
  title: string;
  tag: string;
  sections: CaseStudySection[];
  out: CaseStudyOutcome[];
}

export const caseStudies: Record<string, CaseStudy> = {
  circlebox: {
    meta: "SDK · Flagship · 2026 → present",
    title: "CircleBox",
    tag: "A flight recorder for mobile apps. Sub-80KB on the wire, sub-1% battery overhead.",
    sections: [
      {
        h: "The problem",
        p: [
          "Mobile crash reports tell you <em>what</em> crashed. They almost never tell you the thirty seconds of state, navigation, and async work that led there. Sentry, Crashlytics, and friends are excellent rear-view mirrors — but a single frame, not a film.",
          "I wanted a flight recorder: a tiny, continuous capture of low-level telemetry that <em>survives</em> the crash and ships only what matters.",
        ],
      },
      {
        h: "The approach",
        p: [
          "A circular buffer, in native code, on every platform. The SDK records lightweight events — navigation, network, lifecycle, custom breadcrumbs — into a fixed-size ring buffer mapped to disk via mmap so it survives process death.",
          "On crash, the most recent N events are atomically frozen and shipped on next launch. Everything else gets overwritten. No queues, no batching, no GC pauses.",
        ],
      },
      {
        h: "Architecture",
        arch: `┌──────────────────────────────────────────┐
│  App code   ·   Flutter / RN / Native     │
└──────┬──────────────┬─────────────┬──────┘
       │              │             │
   [Dart FFI]    [JS bridge]    [direct]
       │              │             │
       ▼              ▼             ▼
┌──────────────────────────────────────────┐
│  Native core   ·   Swift  /  Kotlin       │
│  ┌────────────────────────────────────┐  │
│  │   Ring buffer  ·  mmap'd to disk    │  │
│  └────────────────────────────────────┘  │
│  ┌────────────────────────────────────┐  │
│  │   Crash handler  ·  atomic flush    │  │
│  └────────────────────────────────────┘  │
└──────────────────────────────────────────┘`,
      },
      {
        h: "Decisions worth defending",
        list: [
          "Ring buffer over queue — bounded memory; no allocator pressure on hot paths.",
          "mmap over normal file IO — the OS handles the flush, and the file survives the crash that just killed our process.",
          "Thin platform bindings — every line of Dart/JS just forwards. The core is one codebase, twice.",
          "Self-throttling — high-frequency event sources auto-decimate so we never become the bug.",
        ],
      },
    ],
    out: [
      { v: "<80 KB", k: "On-wire payload, gzipped" },
      { v: "<0.5%", k: "Battery overhead, 24h test" },
      { v: "4", k: "Platforms: iOS, Android, Flutter, RN" },
      { v: "0", k: "GC pauses in the capture path" },
    ],
  },

  preggy: {
    meta: "AI · Mobile · 2025",
    title: "Preggy",
    tag: "A pregnancy nutrition assistant that runs the retrieval layer on-device.",
    sections: [
      {
        h: "The problem",
        p: [
          "Pregnant users want a trustworthy answer in seconds, not a confident hallucination in twelve. Stock LLMs improvise; on shaky medical questions, that's the wrong default.",
          "I needed retrieval-grounded answers with latency that felt like conversation — not request-response.",
        ],
      },
      {
        h: "The approach",
        p: [
          "Mobile RAG. A curated medical corpus is embedded once and shipped with the app. A compact on-device vector index does the retrieval. Gemini is called <em>only</em> to synthesise an answer over passages that already exist.",
          "The model can't invent a citation because it never had the option.",
        ],
      },
      {
        h: "Architecture",
        arch: `user question
   │
   ▼
┌────────────────────┐     ┌─────────────────────┐
│  embed (on-device) │ ──▶ │   VectorDB · local   │
└────────────────────┘     └──────────┬──────────┘
                                      │ top-k
                                      ▼
                            ┌─────────────────────┐
                            │  Gemini · synthesis  │
                            │  (passages + query)  │
                            └──────────┬──────────┘
                                       │
                                       ▼
                              grounded answer`,
      },
      {
        h: "Decisions worth defending",
        list: [
          "Embedding on-device — privacy, speed, offline capability.",
          "Gemini for synthesis only — no factual generation outside the retrieved set.",
          "Latency budget: 1.2s p95 — anything slower than a Google search feels broken.",
          "Citation by construction — every claim is anchored to a retrieved passage.",
        ],
      },
    ],
    out: [
      { v: "p95 1.2s", k: "Total round-trip latency" },
      { v: "0", k: "Hallucinated citations in audit" },
      { v: "100%", k: "Offline-capable retrieval" },
      { v: "3.2 MB", k: "On-device corpus footprint" },
    ],
  },

  deo: {
    meta: "AI · PWA · 2025",
    title: "Deo AI",
    tag: "An AI wardrobe agent that suggests outfits you actually wear.",
    sections: [
      {
        h: "The problem",
        p: [
          "Wardrobes are full; mornings are slow. The outfits we wear are a small subset of what we own. Every 'closet app' I'd seen wanted to be a database — but users don't want to log clothes, they want suggestions.",
        ],
      },
      {
        h: "The approach",
        p: [
          "Closet images get embedded with Cohere's multimodal model. A small style preference vector is learned from explicit ratings. Weather and calendar context blend into the retrieval query. The model returns three outfits, ranked.",
          "PWA-first — no install friction. Offline-capable via service workers; new outfits sync on reconnect.",
        ],
      },
      {
        h: "Decisions worth defending",
        list: [
          "PWA over native — outfit apps live and die on opening friction. Camera + share intent work fine without the App Store.",
          "Embeddings over tags — tagging is the part users hate. We never ask 'what colour is this shirt'.",
          "Three results, never one — choice is part of the ritual. One result feels like instruction.",
        ],
      },
    ],
    out: [
      { v: "3", k: "Outfit options per query" },
      { v: "0", k: "Manual tags required" },
      { v: "PWA", k: "No app store, no install" },
      { v: "Cohere", k: "Multimodal embedding model" },
    ],
  },

  stripe: {
    meta: "SDK · Plugin · 2024",
    title: "Stripe Identity, for Flutter",
    tag: "A production-ready KYC plugin published to pub.dev. Native iOS/Android under a small, ergonomic Dart surface.",
    sections: [
      {
        h: "The problem",
        p: [
          "Stripe ships excellent native Identity SDKs for iOS and Android, but had no first-party Flutter plugin. Community options were half-finished — version drift, leaky abstractions, READMEs that lied.",
          "Teams shipping cross-platform onboarding were either forking, bridging by hand, or skipping KYC. The status quo was bad for users.",
        ],
      },
      {
        h: "The approach",
        p: [
          "100% native under the hood. The Dart API is intentionally tiny — three methods that wrap the full Stripe Identity flow. Platform channels carry typed messages; iOS calls the Swift SDK, Android calls the Kotlin SDK, neither knows about the other.",
          "Every error path is mapped to a Dart exception type so app code can do real error handling, not string matching.",
        ],
      },
      {
        h: "Decisions worth defending",
        list: [
          "Wrap, don't reimplement — Stripe's native SDKs are the source of truth. We forward.",
          "Idiomatic Dart on the surface — Future, Streams, typed enums. The plugin should feel like it was always there.",
          "README shorter than the API — three samples and you're shipping.",
          "Versioned to upstream — when Stripe ships, we ship within the week.",
        ],
      },
    ],
    out: [
      { v: "3", k: "Public API methods" },
      { v: "2", k: "Platforms, identical surface" },
      { v: "pub.dev", k: "Published & versioned" },
      { v: "< 1 wk", k: "Lag behind upstream releases" },
    ],
  },

  dsalingo: {
    meta: "Product · App · 2025 → ongoing",
    title: "DSAlingo",
    tag: "Pocket DSA, deliberate practice. A skill tree, SM-2 spaced repetition, and five interaction modes.",
    sections: [
      {
        h: "The problem",
        p: [
          "LeetCode is a firehose of 2,000 problems and a stopwatch. Duolingo is streak guilt over vocab. Neither was built mobile-first for data structures and algorithms.",
          "Most engineers I know <em>start</em> a DSA push, plateau in two weeks, and never come back. The missing piece isn't more problems — it's a system that knows what they're soft on and pulls them back before they forget.",
        ],
      },
      {
        h: "The approach",
        p: [
          "A content graph, not a problem list. Every topic is a node with an ease score (0–3) and a next-review timestamp; SM-2 updates both after every interaction.",
          "Five interaction modes — multiple choice, arrange, fill, trace, code — rotate based on freshness and last response. The same concept rarely shows up the same way twice.",
          "Offline-first: full curriculum, progress, and the local review schedule sync on first load. Do a full daily review on a flight; everything reconciles when you reconnect.",
        ],
      },
      {
        h: "Architecture",
        arch: `┌───────────────────────────────────────────┐
│   Skill tree   ·   content graph           │
│   28 topics  ·  142 lessons                │
└──────────────┬────────────────────────────┘
               │ pick highest-priority due
               ▼
┌───────────────────────────────────────────┐
│   SM-2 Router                              │
│   ease · next_review · last_format         │
└──────────────┬────────────────────────────┘
               │ choose format
               ▼
┌───────────────────────────────────────────┐
│   5 interaction modes                      │
│   MCQ · Arrange · Fill · Trace · Code      │
└──────────────┬────────────────────────────┘
               │ response → updates ease
               └──────▶  back to router`,
      },
      {
        h: "Decisions worth defending",
        list: [
          "Skill tree, not a feed — users see what unlocks next and why, not a wall of problems.",
          "SM-2 over Leitner or ML — proven for memory work, easy to explain, no training data required.",
          "Five modes, not one — code-only practice makes you the wrong kind of fluent.",
          "Offline-first — DSA is bus practice. If it needs signal, you won't open it.",
        ],
      },
    ],
    out: [
      { v: "312+", k: "Closed-alpha learners" },
      { v: "SM-2", k: "Spaced repetition in production" },
      { v: "4", k: "Code languages: Py, JS, Java, Dart" },
      { v: "100%", k: "Curriculum available offline" },
    ],
  },
};
