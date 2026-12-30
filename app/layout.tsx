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
  title: "Al-Turath — Objects with a past",
  description:
    "An independent house of antiques, heirlooms and sculptural objects from Egypt and beyond, chosen for their provenance, craft and lived-in character.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var root=document.documentElement;try{var saved=localStorage.getItem("al-turath-theme");var theme=saved==="light"||saved==="dark"?saved:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");root.dataset.theme=theme;root.dataset.intro=sessionStorage.getItem("al-turath-intro-seen")==="1"?"seen":"new";root.dataset.motion=window.matchMedia("(prefers-reduced-motion: reduce)").matches?"reduce":"ready"}catch(e){root.dataset.theme="light";root.dataset.intro="new";root.dataset.motion="reduce"}})();`,
          }}
        />
      </head>
      <body
        className={`${cormorant.variable} ${inter.variable} ${amiri.variable} ${notoArabic.variable} bg-ink text-ivory font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
