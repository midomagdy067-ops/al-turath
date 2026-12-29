import { Lang, translations } from "@/lib/i18n";

export default function Hero({ lang }: { lang: Lang }) {
  const t = translations[lang];

  return (
    <section className="relative overflow-hidden px-7 py-24 text-center">
      <div className="pointer-events-none absolute inset-[18px] border border-hairline" />
      <svg
        className="absolute inset-0 h-full w-full opacity-50"
        viewBox="0 0 1120 480"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#c9a227" strokeWidth="0.6" fill="none" opacity="0.5">
          <circle cx="560" cy="240" r="210" />
          <circle cx="560" cy="240" r="170" />
          <path d="M60 240 Q 560 40 1060 240 Q 560 440 60 240 Z" />
          <path d="M0 100 Q 300 0 560 60 Q 820 0 1120 100" />
          <path d="M0 380 Q 300 480 560 420 Q 820 480 1120 380" />
        </g>
      </svg>
      <div className="relative z-[2] mx-auto max-w-[640px]">
        <div className="text-[13px] tracking-[0.08em] text-brass">{t.hero_eyebrow}</div>
        <h1 className="my-4 font-serif text-[clamp(38px,6vw,64px)] leading-[1.08] rtl:font-serifAr">
          {t.hero_title}
        </h1>
        <p className="mx-auto mb-8 max-w-[480px] text-[17px] text-ivorydim">{t.hero_lede}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#collection"
            className="border border-brass bg-brass px-7 py-3.5 text-sm tracking-wide text-ink hover:bg-[#dab63a]"
          >
            {t.hero_cta1}
          </a>
          <a
            href="#provenance"
            className="border border-brass bg-transparent px-7 py-3.5 text-sm tracking-wide text-ivory hover:border-ivory"
          >
            {t.hero_cta2}
          </a>
        </div>
      </div>
    </section>
  );
}
