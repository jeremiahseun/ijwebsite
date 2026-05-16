export const personal = {
    name: { first: "Jeremiah", last: "Israel" },
    role: "Senior Mobile & SDK Engineer",
    location: "Lagos, Nigeria",
    timezone: "WAT (UTC+1)",
    timezoneId: "Africa/Lagos",
    email: "seunjeremiah@gmail.com",
    phone: "+234 816 379 1889",
    github: "jeremiahseun",
    githubUrl: "https://github.com/jeremiahseun",
    linkedin: "in / jeremiah-seun-eljoy",
    linkedinUrl: "https://linkedin.com/in/jeremiah-seun-eljoy",
    pubdev: "/ publishers / jeremiah",
    pubdevUrl: "https://pub.dev/packages/stripe_identity_plugin",
    availability: "Open to SDK & devtool collabs",
    established: "MMXIX",
    yearsInMobile: 6,
    cvFilename: "Jeremiah_Israel_Senior_Mobile_Engineer.pdf",
};

export const metrics = [
    { value: "6", label: "Years in mobile" },
    { value: "5", label: "Platforms shipped" },
    { value: "27", label: "Banking clients" },
    { value: "312+", label: "Alpha learners" },
    { value: "10K+", label: "App users" },
    { value: "10+", label: "Merged OSS PRs" },
];

export const tickerItems = [
    "CircleBox — Native flight-recorder SDK",
    "Peerpay — Fintech SDK across 27 banks",
    "DSAlingo — Pocket DSA gym, 312 alpha learners",
    "Preggy — RAG & Gemini, on-device search",
    "Stripe Identity Flutter Plugin — pub.dev",
    "Deo AI — Wardrobe agent PWA",
    "Open-source contributions to PostHog & Stripe",
];

export const tocEntries = [
    { num: "01", title: "Currently", href: "#now", desc: "A status report" },
    { num: "02", title: "Disposition", href: "#about", desc: "On craft & obsession" },
    { num: "03", title: "Catalogue of Work", href: "#work", desc: "Five positions, 2022–present" },
    { num: "04", title: "Apparatus", href: "#proj", desc: "Selected projects & SDKs" },
    { num: "05", title: "Specifications", href: "#spec", desc: "The technical surface" },
    { num: "06", title: "Contributions", href: "#contrib", desc: "Open-source & merged PRs" },
    { num: "07", title: "Activity", href: "#activity", desc: "A year of commits" },
    { num: "08", title: "Correspondence", href: "#contact", desc: "Where to find me" },
    { num: "09", title: "Colophon", href: "#colo", desc: "A note on AI authorship" },
];

export const currentProjects = [
    {
        tag: "PRIMARY PROJECT · 2026",
        title: "CircleBox",
        subtitle: "— a flight recorder for mobile apps",
        description:
            "A high-performance SDK with a 100% native core for iOS, Android, Flutter and React Native. Captures low-level telemetry continuously, flushes atomically at the moment of crash, and ships under 80 KB on the wire.",
        specs: [
            { k: "Surface", v: "iOS · Android · Flutter · RN" },
            { k: "Core", v: "Swift / Kotlin" },
            { k: "Status", v: "Pre-release", accent: true },
            { k: "Type", v: "SDK · Library" },
        ],
    },
    {
        tag: "CO-PROJECT · 2025 → ONGOING",
        title: "DSAlingo",
        subtitle: "— pocket DSA, deliberate practice",
        description:
            "A mobile-first DSA gym: SM-2 spaced repetition, a skill tree that shows what unlocks next, five interaction modes. 312 alpha learners and a waitlist open. Built offline-first for deliberate, consistent practice.",
        specs: [
            { k: "Users", v: "312+ alpha" },
            { k: "Engine", v: "SM-2 routing" },
            { k: "Status", v: "Waitlist open", accent: true },
            { k: "Type", v: "Product · App" },
        ],
    },
];

export const sideCards = [
    {
        key: "Studying",
        value: "Desktop apps & Flutter on macOS internals.",
        foot: "→ Going deeper, slowly.",
        alt: false,
    },
    {
        key: "Open to",
        value: "Collaborating on SDKs, devtools, anything that ships as a library.",
        foot: "contact below ↓",
        alt: true,
    },
];

export const aboutParagraphs = {
    left: [
        {
            drop: "T",
            text: "here is something deeply satisfying about writing an abstraction that other developers actually <em>adopt</em>. Good SDK design is an underrated skill — you have to get the ergonomics right, on the first try, because every typo becomes someone else's <span class=\"nb\">stack trace at 3 a.m.</span> I spend most of my time thinking about that.",
        },
        {
            text: "I'm a mobile engineer with six years of experience and a particular obsession with building things <em>other developers use</em>. If it ships as a dependency in someone else's <code>pubspec.yaml</code>, <code>Package.swift</code>, or <code>build.gradle</code> — I'm interested.",
        },
        {
            pull: true,
            text: '"Cross-platform without the excuses. Flutter for shared logic, Kotlin for Android-specific performance work, idiomatic Swift when iOS needs native behaviour. One solution does not fit everything."',
        },
    ],
    right: [
        {
            text: 'I build AI products, but not the <em>"added a GPT call to a button"</em> kind. The kind where the intelligence is the product — RAG pipelines that actually retrieve, vector stores that fit in your pocket, agents that know when to be quiet.',
        },
        {
            text: "Open source is where I keep myself honest. If you've ever had a stranger leave a thoughtful review on your PR at midnight, you know why people do this. I try to be that stranger.",
        },
        {
            text: "Outside of code: I love God, I love coffee, and I carry the irrational confidence that <em>this time</em> the build will pass on the first try.",
        },
    ],
    note: "¶ Note — English (fluent), Spanish (conversational), Yorùbá (mother tongue). I read about widget rendering pipelines for fun, and I'll happily argue about platform channels at a whiteboard.",
};

export const workEntries = [
    {
        period: "2025 — NOW",
        role: "Senior Mobile Engineer",
        company: "Peerpay Network",
        location: "Lagos, NG",
        type: "Fintech SDK",
        description:
            "Architect and maintain a cross-platform fintech SDK in native iOS (Swift), Android (Kotlin), Flutter and React Native — distributed to banking applications nationwide. I lead enterprise integrations and optimise the core financial services infrastructure end-to-end.",
        stats: [
            { v: "27", k: "Commercial banking apps shipping the SDK" },
            { v: "24 → 7", k: "Weeks of client integration time reduced to days" },
            { v: "−45%", k: "Memory footprint after pipeline rework" },
            { v: "+15%", k: "SDK response speed" },
        ],
    },
    {
        period: "2024 — 25",
        role: "Android Engineer",
        roleNote: "contract",
        company: "Anywhere Healing",
        location: "Remote — California, US",
        type: "Health · BLE",
        description:
            "Developed an Android health platform integrating wearable BLE devices for bioresonance therapy. The work was almost entirely under the widgets — low-level Bluetooth optimisation, offline-first sync, and HIPAA-grade data pipelines for real-time biometrics.",
        stats: [
            { v: "+15%", k: "Faster BLE data synchronisation" },
            { v: "+20%", k: "Increase in daily active users after refactor" },
            { v: "HIPAA", k: "Compliant biometric data handling" },
        ],
    },
    {
        period: "2024",
        role: "Mobile Engineer",
        roleNote: "contract",
        company: "Shearify",
        location: "Remote — Muscat, Oman",
        type: "Flutter · AWS Amplify",
        description:
            "Led end-to-end development of a stylist booking platform with a small team. Owned the Flutter codebase, the GraphQL surface, and the AWS Amplify infrastructure underneath it. Quiet release, real traction.",
        stats: [
            { v: "+40%", k: "Stylist bookings within first 3 months" },
            { v: "−35%", k: "System downtime via GraphQL & infra tuning" },
            { v: "99.9%", k: "Crash-free user sessions on Sentry" },
        ],
    },
    {
        period: "2023 — 25",
        role: "Senior Mobile Engineer",
        company: "Swires Technologies",
        location: "Lagos, NG",
        type: "Flutter · Logistics SDK",
        description:
            "Promoted from Flutter Engineer to Lead. Built an automobile support platform from zero to 10,000+ users, and the Vendoor / Vendoor Rider logistics SDK — Android & iOS plugin, end-to-end. Pleasant work; the kind that makes you a better library author.",
        stats: [
            { v: "10K+", k: "Users on the automobile support platform" },
            { v: "−30%", k: "Response time after REST & query tuning" },
            { v: "2", k: "Public SDK plugins (Android & iOS)" },
        ],
    },
    {
        period: "2022 — 23",
        role: "Mobile Engineer",
        company: "Impresanera",
        location: "Rivers, NG",
        type: "Ride-hailing · WebSockets",
        description:
            "Spearheaded development of a ride-hailing platform with real-time tracking and a WebSocket-based dispatch system. First role where I really got to mentor — turns out that's the part of senior I like most.",
        stats: [
            { v: "60%", k: "User adoption rate within 6 months" },
            { v: "+50%", k: "Ride-request response rate after WS rollout" },
            { v: "+25%", k: "Sprint velocity after mentoring program" },
        ],
    },
];

export const projects = [
    {
        id: "circlebox",
        no: "№ 01 · Flagship",
        year: "2026 → ongoing",
        title: "CircleBox",
        kind: "A high-performance flight recorder for mobile apps.",
        swatchDark: true,
        swatchLabel: "preview — native ring buffer",
        description:
            "100% native core for iOS & Android, with thin Flutter and React Native bindings. Tracks low-level telemetry continuously, flushes atomically at crash time. Designed to feel like having a black box on every device.",
        tags: ["Swift", "Kotlin", "Flutter", "RN", "FFI"],
        cta: "In development →",
        size: "a",
    },
    {
        id: "preggy",
        no: "№ 02 · AI",
        year: "2025",
        title: "Preggy",
        kind: "A pregnancy nutrition assistant, on-device.",
        swatchDark: false,
        swatchLabel: "preview — RAG pipeline diagram",
        description:
            "Mobile RAG: Google Gemini + a VectorDB for high-speed semantic search. Latency-budgeted so questions feel like conversation, not a request.",
        tags: ["Flutter", "Gemini", "VectorDB", "RAG"],
        cta: "Case study →",
        size: "b",
    },
    {
        id: "deo",
        no: "№ 03 · AI",
        year: "2025",
        title: "Deo AI",
        kind: "A wardrobe agent. Suggests outfits, daily.",
        swatchDark: false,
        swatchLabel: null,
        description:
            "AI-powered wardrobe management PWA. Combines weather data, your closet, and a personal style model into outfit recommendations you actually wear.",
        tags: ["PWA", "Cohere", "Semantic"],
        cta: "Live →",
        size: "c",
    },
    {
        id: "stripe",
        no: "№ 04 · SDK",
        year: "2024",
        title: "Stripe Identity, for Flutter",
        kind: "A production-ready KYC plugin, published to pub.dev.",
        swatchDark: false,
        swatchLabel: null,
        description:
            "100% native iOS / Android implementation under a small, ergonomic Dart surface. The kind of plugin where the README is shorter than the API, on purpose.",
        tags: ["pub.dev", "Swift", "Kotlin", "KYC"],
        cta: "pub.dev →",
        size: "d",
    },
];

export const dsalingo = {
    id: "dsalingo",
    no: "№ 05 · Product",
    year: "2025 → ongoing",
    title: "DSAlingo",
    kind: "Pocket DSA, deliberate practice.",
    siteUrl: "https://dsalingo.eljoy.tech",
    description:
        "A mobile-first DSA gym with SM-2 spaced repetition that knows what's broken, a skill tree that shows what unlocks next, and five interaction modes so you stop grinding the same problem and start understanding it. Built offline-first — the full curriculum and review schedule sync to the device so you can study on a flight with no signal.",
    stats: [
        { v: "312+", k: "Alpha learners" },
        { v: "5", k: "Interaction modes" },
        { v: "SM-2", k: "Review engine" },
        { v: "4", k: "Code languages" },
    ],
    tags: ["Flutter", "React Native", "SM-2", "Offline-first", "Dart"],
    modes: [
        { no: "01 · MCQ", label: "Multiple choice", status: "Active" },
        { no: "02 · Arrange", label: "Order the steps", status: "Active" },
        { no: "03 · Fill", label: "Fill in the blanks", status: "Active" },
        { no: "04 · Trace", label: "Predict the output", status: "Active" },
        { no: "05 · Code", label: "Full editor + tests", status: "Active" },
    ],
    tracks: [
        { no: "Foundations", label: "Arrays → Graphs", status: "Free" },
        { no: "Interview Prep", label: "FAANG-grade routing", status: "Paid" },
        { no: "Rapid Refresh", label: "Compressed resurfacing", status: "Paid" },
    ],
    changelog: [
        { date: "Apr 2026", note: "Closed alpha, 312 learners", accent: true },
        { date: "Mar 2026", note: "Skill tree v2 — 18 → 28 topics", accent: false },
        { date: "Feb 2026", note: "SM-2 routing ships", accent: false },
        { date: "Jan 2026", note: "Trace mode added", accent: false },
        { date: "Dec 2025", note: "First lesson on device", accent: false },
    ],
};

export const specBlocks = [
    {
        title: "I. Languages",
        items: [
            { name: "Dart", note: "6 yrs" },
            { name: "Swift", note: "5 yrs" },
            { name: "Kotlin", note: "5 yrs" },
            { name: "TypeScript", note: "3 yrs" },
            { name: "Python", note: "writing" },
        ],
    },
    {
        title: "II. Frameworks",
        items: [
            { name: "Flutter", note: "flagship" },
            { name: "React Native", note: "shipped" },
            { name: "Expo", note: "shipped" },
            { name: "Jetpack Compose", note: "fluent" },
            { name: "SwiftUI", note: "fluent" },
        ],
    },
    {
        title: "III. SDK Distribution",
        items: [
            { name: "pub.dev", note: "flutter" },
            { name: "CocoaPods", note: "ios" },
            { name: "Swift Package Manager", note: "ios" },
            { name: "Maven / Gradle", note: "android" },
            { name: "npm / Expo modules", note: "rn" },
        ],
    },
    {
        title: "IV. Native Integration",
        items: [
            { name: "Platform Channels", note: "fluent" },
            { name: "JNI", note: "fluent" },
            { name: "Dart FFI", note: "fluent" },
            { name: "Swift FFI", note: "fluent" },
            { name: "BLE (Bluetooth LE)", note: "shipped" },
        ],
    },
    {
        title: "V. AI / ML",
        items: [
            { name: "Google Gemini", note: "shipped" },
            { name: "RAG architecture", note: "shipped" },
            { name: "SM-2 algorithm", note: "shipped" },
            { name: "Cohere", note: "shipped" },
            { name: "On-device LLMs", note: "studying" },
        ],
    },
    {
        title: "VI. DevOps",
        items: [
            { name: "GitHub Actions", note: "fluent" },
            { name: "Fastlane", note: "fluent" },
            { name: "EAS Build / Expo", note: "fluent" },
            { name: "CI / CD pipelines", note: "fluent" },
            { name: "Code signing", note: "survived" },
        ],
    },
];

export const contributions = [
    {
        no: "№ 01 · PostHog",
        title: "posthog-flutter",
        description:
            "Improvements to the official Flutter analytics SDK. Quiet contribution work — the kind where you read a lot of CONTRIBUTING.md and learn someone else's architecture before you touch anything.",
        repo: "github.com/PostHog",
        status: "MERGED",
    },
    {
        no: "№ 02 · Stripe",
        title: "flutter_stripe",
        description:
            "Contributions to Stripe's Flutter SDK. The standard for ergonomic payment libraries; a good place to sharpen the craft of 'does this API feel obvious'.",
        repo: "github.com/flutter-stripe",
        status: "MERGED",
    },
];

export const colophonMeta = [
    { k: "Type", v: "Instrument Serif (display)\nNewsreader (reading copy)\nIBM Plex Mono (labels & UI)" },
    { k: "Palette", v: "Warm paper, ink, sienna accent — defined in oklch." },
    { k: "Engine", v: "Next.js · TypeScript · Tailwind · Static export." },
    { k: "Built with", v: "Claude — design partner, pair engineer, ruthless editor." },
    { k: "Author", v: "Jeremiah Israel · Lagos, 2026" },
    { k: "Source", v: "github.com/jeremiahseun/ijwebsite" },
    { k: "Set", v: "16 May MMXXVI · v2.0" },
];

export const accentSwatches = [
    { accent: "60% 0.155 38", label: "Sienna", color: "oklch(60% 0.155 38)" },
    { accent: "58% 0.155 145", label: "Moss", color: "oklch(58% 0.155 145)" },
    { accent: "55% 0.16 255", label: "Indigo", color: "oklch(55% 0.16 255)" },
    { accent: "58% 0.18 12", label: "Vermilion", color: "oklch(58% 0.18 12)" },
    { accent: "62% 0.16 75", label: "Ochre", color: "oklch(62% 0.16 75)" },
];
