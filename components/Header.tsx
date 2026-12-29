"use client";

import { Lang, translations } from "@/lib/i18n";

export default function Header({
  lang,
  onToggleLang,
}: {
  lang: Lang;
  onToggleLang: () => void;
}) {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ink/90 backdrop-blur-sm pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-7 py-[18px]">
        <div className="font-serif text-2xl tracking-wide rtl:font-serifAr">
          <span className="text-brass">Al</span>-Turath
        </div>
        <nav className="hidden gap-8 text-sm md:flex">
          <a href="#collection" className="border-b border-transparent pb-0.5 opacity-85 hover:border-brass hover:opacity-100">
            {t.nav_collection}
          </a>
          <a href="#provenance" className="border-b border-transparent pb-0.5 opacity-85 hover:border-brass hover:opacity-100">
            {t.nav_provenance}
          </a>
          <a href="#payments" className="border-b border-transparent pb-0.5 opacity-85 hover:border-brass hover:opacity-100">
            {t.nav_payments}
          </a>
          <a href="#contact" className="border-b border-transparent pb-0.5 opacity-85 hover:border-brass hover:opacity-100">
            {t.nav_contact}
          </a>
        </nav>
        <button
          onClick={onToggleLang}
          aria-label="Switch language"
          className="border border-brasssoft px-4 py-[7px] text-[13px] tracking-wide hover:bg-brass hover:text-ink hover:border-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
        >
          {t.toggle_label}
        </button>
      </div>
    </header>
  );
}
