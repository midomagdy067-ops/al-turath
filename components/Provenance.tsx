import { Lang, translations } from "@/lib/i18n";

export default function Provenance({ lang }: { lang: Lang }) {
  const t = translations[lang];

  return (
    <section id="provenance" className="py-18">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-14 px-7 md:grid-cols-2 md:items-center">
        <figure>
          <blockquote className="border-s-2 border-brass ps-6 font-serif text-2xl leading-[1.5] rtl:font-serifAr">
            {t.quote}
          </blockquote>
          <figcaption className="mt-3.5 text-[13px] text-ivorydim">{t.quote_cite}</figcaption>
        </figure>
        <div className="flex flex-col gap-6">
          <div className="flex items-end justify-between border-b border-hairline pb-3.5">
            <span className="font-serif text-[28px] text-brass rtl:font-serifAr">27</span>
            <span className="text-[13px] text-ivorydim">{t.stat1}</span>
          </div>
          <div className="flex items-end justify-between border-b border-hairline pb-3.5">
            <span className="font-serif text-[28px] text-brass rtl:font-serifAr">100%</span>
            <span className="text-[13px] text-ivorydim">{t.stat2}</span>
          </div>
          <div className="flex items-end justify-between border-b border-hairline pb-3.5">
            <span className="font-serif text-[28px] text-brass rtl:font-serifAr">1,400+</span>
            <span className="text-[13px] text-ivorydim">{t.stat3}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
