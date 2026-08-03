import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: {
    template: "%s | Event Dynamics",
    default: "Event Dynamics - Full-Service Event Production",
  },
  description:
    "Corporate summits, bespoke weddings, fashion shows, immersive travel projects, and dynamic audio-visual production. Planned and executed end to end.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Event Dynamics",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
        <Nav />
        {children}
      </body>
    </html>
  );
}
