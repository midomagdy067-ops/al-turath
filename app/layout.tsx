import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Amiri, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});
const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});
const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500"],
  variable: "--font-noto-arabic",
});

export const metadata: Metadata = {
  title: "Al-Turath — Antiques & Home Decor",
  description:
    "A curated house of antiques and heirloom decor, sourced by hand and authenticated by trade.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${inter.variable} ${amiri.variable} ${notoArabic.variable} bg-ink text-ivory font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
