import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, La_Belle_Aurore, Literata } from "next/font/google";
import "./globals.css";

// Interface and headings: a grotesque with a little character. Lesson text: a serif made for reading on screens.
// The handwriting face is used for one thing only: the date at the top of the learning home, like a cahier.
const familjen = Familjen_Grotesk({ variable: "--font-familjen", subsets: ["latin"] });
const literata = Literata({ variable: "--font-literata", subsets: ["latin"] });
const hand = La_Belle_Aurore({ variable: "--font-hand", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: { default: "École — French for TCF Canada", template: "%s · École" },
  description: "Structured French from A1 to B2, with TCF Canada preparation toward NCLC 7.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fd" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1124" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${familjen.variable} ${literata.variable} ${hand.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
