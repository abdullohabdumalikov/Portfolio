import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { MotionConfig } from "framer-motion";
import {
  Golos_Text,
  JetBrains_Mono,
  Source_Serif_4,
  Unbounded,
} from "next/font/google";
import "./globals.css";
import { SiteCursor } from "./components/site-cursor";
import { SmoothScroll } from "./components/smooth-scroll";
import { SiteProvider } from "./lib/site-settings";

const sans = Golos_Text({
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
  variable: "--font-golos",
});

const display = Unbounded({
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
  variable: "--font-unbounded",
});

const serif = Source_Serif_4({
  subsets: ["latin", "latin-ext", "cyrillic"],
  style: ["italic"],
  display: "swap",
  variable: "--font-editorial",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Abdulloh Abdumalikov · Fullstack developer",
  description:
    "Portfolio of Abdulloh Abdumalikov, a fullstack developer in Uzbekistan. Web apps built with React, Next.js, and TypeScript.",
  authors: [{ name: "Abdulloh Abdumalikov" }],
  creator: "Abdulloh Abdumalikov",
  keywords: [
    "frontend developer",
    "fullstack developer",
    "React",
    "Next.js",
    "TypeScript",
    "Uzbekistan",
    "portfolio",
  ],
  openGraph: {
    title: "Abdulloh Abdumalikov · Fullstack developer",
    description:
      "Portfolio of Abdulloh Abdumalikov, a fullstack developer in Uzbekistan.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Abdulloh Abdumalikov · Fullstack developer",
    description:
      "Portfolio of Abdulloh Abdumalikov, a fullstack developer in Uzbekistan.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050506" },
    { media: "(prefers-color-scheme: light)", color: "#f4f3ef" },
  ],
  colorScheme: "dark light",
};

const themeScript = `(function(){try{var t=localStorage.getItem("portfolio-theme");var l=localStorage.getItem("portfolio-lang");var r=document.documentElement;r.dataset.theme=t==="light"?"light":"dark";if(l==="en"||l==="uz"||l==="ru"){r.lang=l}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${sans.variable} ${display.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <SiteCursor />
        <SmoothScroll />
        <MotionConfig reducedMotion="user">
          <SiteProvider>
            {children}
            {process.env.VERCEL ? (
              <>
                <Analytics />
                <SpeedInsights />
              </>
            ) : null}
          </SiteProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
