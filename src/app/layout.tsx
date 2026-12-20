import type { Metadata, Viewport } from "next";
import { Baloo_2, Jost, Literata } from "next/font/google";
import "./globals.css";

// The Schoolsify type pairing: Jost for the interface and headings, Baloo 2 for chunky display headings.
// Lesson text keeps Literata, a serif made for reading on screens.
const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin"], weight: ["600", "700"] });
const literata = Literata({ variable: "--font-literata", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "École — French for TCF Canada", template: "%s · École" },
  description: "Structured French from A1 to B2, with TCF Canada preparation toward NCLC 7.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#002fa6" },
    { media: "(prefers-color-scheme: dark)", color: "#212121" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jost.variable} ${baloo.variable} ${literata.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
