import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "./smooth-scroll";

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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
