"use client";

import Link from "next/link";
import { Lang, translations } from "@/lib/i18n";

export default function Header({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
}: {
  lang: Lang;
  onToggleLang: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}) {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ink/95 backdrop-blur-sm pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-5 py-3.5 sm:px-7">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Al-Turath home">
          <svg aria-hidden="true" viewBox="0 0 48 48" className="h-9 w-9 text-brass" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 40V24a16 16 0 0 1 32 0v16M5 40h38M14 40V25a10 10 0 0 1 20 0v15" />
            <path d="m24 13 3 3-3 3-3-3 3-3Z" fill="currentColor" stroke="none" />
          </svg>
          <span>
            <span className="block font-mono text-[13px] font-medium tracking-[0.12em] text-ivory">
              AL-TURATH
            </span>
            <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.12em] text-ivorydim">
              {t.brand_descriptor}
            </span>
          </span>
        </Link>
        <nav aria-label={t.primary_navigation} className="hidden items-center gap-6 font-mono text-[11px] md:flex">
          <a href="#collection" className="flex items-center gap-2 border-b border-transparent py-2 opacity-85 hover:border-brass hover:opacity-100">
            <span className="text-brass">01</span>{t.nav_collection}
          </a>
          <a href="#provenance" className="flex items-center gap-2 border-b border-transparent py-2 opacity-85 hover:border-brass hover:opacity-100">
            <span className="text-brass">02</span>{t.nav_provenance}
          </a>
          <a href="#payments" className="flex items-center gap-2 border-b border-transparent py-2 opacity-85 hover:border-brass hover:opacity-100">
            <span className="text-brass">03</span>{t.nav_payments}
          </a>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? t.theme_to_light : t.theme_to_dark}
            title={theme === "dark" ? t.theme_to_light : t.theme_to_dark}
            className="flex h-10 w-10 items-center justify-center border border-hairline text-brass transition-colors hover:bg-ink2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
          >
            {theme === "dark" ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === "en" ? t.language_to_ar : t.language_to_en}
            className="min-h-10 border border-hairline px-3 font-mono text-[11px] tracking-wide transition-colors hover:bg-brass hover:text-ink hover:border-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2 sm:px-4"
          >
            {t.toggle_label}
          </button>
        </div>
      </div>
    </header>
  );
}
