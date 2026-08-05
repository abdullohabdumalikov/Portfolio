import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "sonner";
import "./globals.css";
import { SmoothScroll } from "./smooth-scroll";
import { SiteProvider } from "./lib/site-settings";

export const metadata: Metadata = {
  title: "Portfolio | Addulloh Abdumalikov",
  description:
    "Premium responsive portfolio built with Next.js, React, TypeScript, and polished interaction design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <SiteProvider>
          <SmoothScroll />
          {children}
          <Toaster
            position="bottom-right"
            richColors
            toastOptions={{
              style: {
                background: "rgba(12, 14, 16, 0.9)",
                border: "1px solid rgba(114, 219, 232, 0.2)",
                backdropFilter: "blur(12px)",
                color: "#e2f5f7",
              },
            }}
          />
          <Analytics />
          <SpeedInsights />
        </SiteProvider>
      </body>
    </html>
  );
}
