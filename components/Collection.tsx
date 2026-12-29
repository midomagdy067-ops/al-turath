// @ts-nocheck
"use client";

import { Lang, translations } from "@/lib/i18n";
import { ProductId, products } from "@/lib/products";

export default function Collection({
  lang,
  onOpen,
}: {
  lang: Lang;
  onOpen: (id: ProductId) => void;
}) {
  const t = translations[lang];
  const ids = Object.keys(products) as ProductId[];

  return (
    <section id="collection" className="py-18">
      <div className="mx-auto max-w-[1120px] px-7">
        <div className="mb-11 max-w-[520px]">
          <h2 className="mb-3 font-serif text-[34px] rtl:font-serifAr">{t.col_title}</h2>
          <p className="text-[15px] text-ivorydim">{t.col_sub}</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-px border border-hairline bg-hairline px-7 sm:grid-cols-2 md:grid-cols-3">
        {ids.map((id) => {
          const p = products[id][lang];
          return (
            <div
              key={id}
              role="button"
              tabIndex={0}
              onClick={() => onOpen(id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpen(id);
                }
              }}
              className="cursor-pointer bg-ink p-7 pb-7 transition-colors hover:bg-ink2 focus-visible:bg-ink2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
            >
              {products[id].images ? (
                <div className="mb-5 h-28 w-28 overflow-hidden rounded-full border border-brasssoft">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={products[id].images![0]}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-brasssoft"
                  dangerouslySetInnerHTML={{
                    __html: `<svg width="24" height="24" viewBox="0 0 24 24" stroke="#c9a227" fill="none" stroke-width="1.4">${products[id].icon}</svg>`,
                  }}
                />
              )}
              <span className="mb-3 block text-xs text-brass">{p.era}</span>
              <h3 className="mb-1.5 font-serif text-xl rtl:font-serifAr">{p.title}</h3>
              <p className="mb-4 text-sm text-ivorydim">{p.shortDesc}</p>
              <div className="text-base tracking-wide">{p.price}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
