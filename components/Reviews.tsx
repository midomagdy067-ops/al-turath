import { Lang, translations } from "@/lib/i18n";
import ClipReveal from "@/components/ClipReveal";

export default function Reviews({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const reviews = [
    { quote: t.review1, attribution: t.review_by1 },
    { quote: t.review2, attribution: t.review_by2 },
    { quote: t.review3, attribution: t.review_by3 },
  ];

  return (
    <section id="reviews" className="py-18">
      <div className="mx-auto max-w-[1120px] px-7">
        <div className="mb-11 max-w-[520px]">
          <ClipReveal>
            <h2 className="mb-3 font-serif text-[34px] rtl:font-serifAr">{t.reviews_title}</h2>
          </ClipReveal>
          <p className="text-[15px] text-ivorydim">{t.reviews_sub}</p>
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {reviews.map((review, index) => (
            <figure key={review.attribution} className="border-t border-hairline pt-5">
              <span className="mb-3 block font-serif text-3xl leading-none text-brass" aria-hidden="true">
                “
              </span>
              <blockquote className="font-serif text-xl leading-relaxed rtl:font-serifAr">
                {review.quote}
              </blockquote>
              <figcaption className="mt-5 text-[13px] text-ivorydim">
                <span className="me-2 text-brass">0{index + 1}</span>
                {review.attribution}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}