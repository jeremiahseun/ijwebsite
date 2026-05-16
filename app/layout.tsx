import type { Metadata } from "next";
import { Instrument_Serif, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const newsreader = Newsreader({
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jeremiah Israel — Senior Mobile & SDK Engineer",
  description:
    "Senior Mobile and SDK Engineer. Six years building cross-platform mobile apps and SDKs for other developers. Flutter, Swift, Kotlin, React Native.",
  keywords: [
    "Jeremiah Israel",
    "Jeremiah Erinola",
    "Jeremiah Erinola (Israel)",
    "Mobile Engineer",
    "Senior Mobile Engineer",
    "Senior Software Engineer",
    "SDK Engineer",
    "Flutter",
    "Swift",
    "Kotlin",
    "React Native",
    "Android",
    "iOS",
    "Software Architect",
    "Lagos",
    "Remote",
  ],
  authors: [{ name: "Jeremiah Israel" }],
  creator: "Jeremiah Israel",
  publisher: "Jeremiah Israel",
  icons: {
    icon: "/israel.jpeg",
    apple: "/israel.jpeg",
  },
  openGraph: {
    title: "Jeremiah Israel — Senior Mobile & SDK Engineer",
    description:
      "Building cross-platform SDKs, production mobile apps, and AI-powered tools. Lagos, Nigeria.",
    siteName: "Jeremiah Israel Portfolio",
    images: [
      {
        url: "/israel.jpeg",
        width: 1200,
        height: 630,
        alt: "Jeremiah Israel — Senior Mobile & SDK Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jeremiah Israel — Senior Mobile & SDK Engineer",
    description:
      "Senior Mobile and SDK Engineer. Six years building cross-platform mobile apps and SDKs for other developers.",
    images: ["/israel.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${ibmPlexMono.variable} ${newsreader.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
