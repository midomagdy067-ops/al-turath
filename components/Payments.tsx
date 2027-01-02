import Link from "next/link";
import { Lang, translations } from "@/lib/i18n";
import { paymentMethods } from "@/lib/checkout";
import ClipReveal from "@/components/ClipReveal";

const paymentIcons: Record<(typeof paymentMethods)[number]["slug"], string> = {
  card: '<rect x="2" y="5" width="20" height="14" rx="1"/><path d="M2 10h20"/>',
  wallet: '<path d="M5 12h14M12 5v14"/>',
  "bank-transfer": '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>',
  "cash-on-delivery": '<path d="M3 7h18v12H3z"/><path d="M3 7l9 6 9-6"/>',
};

export default function Payments({ lang }: { lang: Lang }) {
  const t = translations[lang];

  return (
    <section id="payments" className="py-18">
      <div className="mx-auto max-w-[1120px] px-7">
        <div className="mb-11 max-w-[520px]">
          <ClipReveal>
            <h2 className="mb-3 font-serif text-[34px] rtl:font-serifAr">{t.pay_title}</h2>
          </ClipReveal>
          <p className="text-[15px] text-ivorydim">{t.pay_sub}</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-px border border-hairline bg-hairline px-7 sm:grid-cols-4">
        {paymentMethods.map(({ labelKey, slug }) => (
          <Link
            key={slug}
            href={`/checkout/${slug}`}
            className="flex flex-col items-center gap-2.5 bg-ink2 px-4 py-6 text-center transition-colors hover:bg-ink focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
          >
            <svg
              viewBox="0 0 24 24"
              strokeWidth="1.4"
              className="h-[30px] w-[30px] fill-none stroke-brass"
              dangerouslySetInnerHTML={{ __html: paymentIcons[slug] }}
            />
            <span className="text-[13px] text-ivorydim">{t[labelKey]}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
