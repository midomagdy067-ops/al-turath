"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Lang, translations } from "@/lib/i18n";
import { paymentMethods, PaymentMethodSlug } from "@/lib/checkout";
import { ProductId, products } from "@/lib/products";

type CheckoutMethod = PaymentMethodSlug | "select";

export default function CheckoutForm({
  method,
  productId,
}: {
  method: CheckoutMethod;
  productId?: ProductId;
}) {
  const [lang, setLang] = useState<Lang>("en");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [notes, setNotes] = useState("");
  const [reviewingOrder, setReviewingOrder] = useState(false);
  const t = translations[lang];
  const product = productId ? products[productId][lang] : undefined;
  const selectedMethod = paymentMethods.find((option) => option.slug === method);
  const selectedMethodLabel = selectedMethod ? t[selectedMethod.labelKey] : undefined;

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("al-turath-lang");
    if (savedLanguage === "ar" || savedLanguage === "en") setLang(savedLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selectedMethodLabel) setReviewingOrder(true);
  }

  return (
    <main className="min-h-screen">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-7 py-6">
        <Link href="/" className="font-serif text-xl text-ivory rtl:font-serifAr">
          Al-Turath
        </Link>
        <Link href="/" className="text-sm text-ivorydim hover:text-brass">
          {t.checkout_home}
        </Link>
      </div>

      <section className="mx-auto max-w-[720px] px-7 pb-20 pt-8">
        <h1 className="mb-3 font-serif text-[34px] rtl:font-serifAr">{t.checkout_title}</h1>
        {product && (
          <div className="mb-7 flex flex-wrap justify-between gap-2 border-y border-hairline py-4 text-sm">
            <span className="text-ivorydim">{t.checkout_item}</span>
            <span>{product.title} · {product.price}</span>
          </div>
        )}

        {method === "select" ? (
          <>
            <p className="mb-6 text-sm text-ivorydim">{t.checkout_choose_desc}</p>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {paymentMethods.map((option) => (
                <li key={option.slug}>
                  <Link
                    href={`/checkout/${option.slug}${productId ? `?product=${productId}` : ""}`}
                    className="flex min-h-16 items-center justify-between border border-hairline px-5 py-4 text-sm transition-colors hover:border-brass hover:bg-ink2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
                  >
                    {t[option.labelKey]}
                    <span aria-hidden="true" className="text-brass">&#8594;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <fieldset className="mb-6">
              <legend className="mb-2 text-xs text-ivorydim">{t.checkout_method}</legend>
              <div className="grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-3">
                {paymentMethods.map((option) => (
                  <Link
                    key={option.slug}
                    href={`/checkout/${option.slug}${productId ? `?product=${productId}` : ""}`}
                    aria-current={method === option.slug ? "page" : undefined}
                    className={`flex min-h-12 items-center justify-center px-3 py-2 text-center text-[13px] transition-colors focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass ${
                      method === option.slug
                        ? "bg-brass text-ink"
                        : "bg-ink2 text-ivorydim hover:bg-ink hover:text-ivory"
                    }`}
                  >
                    {t[option.labelKey]}
                  </Link>
                ))}
              </div>
            </fieldset>
            <p className="mb-6 text-sm leading-relaxed text-ivorydim">{t.checkout_notice}</p>
            {reviewingOrder ? (
              <div aria-live="polite" className="border border-hairline p-5">
                <h2 className="mb-2 font-serif text-xl rtl:font-serifAr">{t.checkout_review_title}</h2>
                <dl className="mb-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  {product && (
                    <>
                      <dt className="text-ivorydim">{t.checkout_item}</dt>
                      <dd>{product.title} · {product.price}</dd>
                    </>
                  )}
                  <dt className="text-ivorydim">{t.checkout_method}</dt>
                  <dd>{selectedMethodLabel}</dd>
                  <dt className="text-ivorydim">{t.checkout_name}</dt>
                  <dd className="break-words">{name}</dd>
                  <dt className="text-ivorydim">{t.checkout_phone}</dt>
                  <dd className="break-words">{phone}</dd>
                  <dt className="text-ivorydim">{t.checkout_quantity}</dt>
                  <dd>{quantity}</dd>
                  {notes && (
                    <>
                      <dt className="text-ivorydim">{t.checkout_notes}</dt>
                      <dd className="break-words">{notes}</dd>
                    </>
                  )}
                </dl>
                <p className="text-sm leading-relaxed text-ivorydim">{t.checkout_payment_pending}</p>
                <button
                  type="button"
                  onClick={() => setReviewingOrder(false)}
                  className="mt-5 text-sm text-brass hover:text-ivory"
                >
                  {t.checkout_edit}
                </button>
              </div>
            ) : (
            <form onSubmit={submitOrder} className="space-y-4">
              <label className="block text-sm text-ivorydim">
                {t.checkout_name}
                <input
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-1.5 w-full border border-hairline bg-ink px-3 py-2.5 text-ivory focus:border-brass focus:outline-none"
                />
              </label>
              <label className="block text-sm text-ivorydim">
                {t.checkout_phone}
                <input
                  autoComplete="tel"
                  required
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="mt-1.5 w-full border border-hairline bg-ink px-3 py-2.5 text-ivory focus:border-brass focus:outline-none"
                />
              </label>
              <label className="block text-sm text-ivorydim">
                {t.checkout_quantity}
                <input
                  min={1}
                  required
                  type="number"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  className="mt-1.5 w-full border border-hairline bg-ink px-3 py-2.5 text-ivory focus:border-brass focus:outline-none"
                />
              </label>
              <label className="block text-sm text-ivorydim">
                {t.checkout_notes}
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="mt-1.5 w-full border border-hairline bg-ink px-3 py-2.5 text-ivory focus:border-brass focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="w-full border border-brass bg-brass py-3.5 text-sm text-ink shadow-[0_0_14px_rgba(201,162,39,0.2)] transition-shadow hover:shadow-[0_0_22px_rgba(201,162,39,0.42)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
              >
                {t.checkout_review_button}
              </button>
            </form>
            )}
            <Link
              href={`/checkout/select${productId ? `?product=${productId}` : ""}`}
              className="mt-5 inline-block text-sm text-ivorydim hover:text-brass"
            >
              {t.checkout_back}
            </Link>
          </>
        )}
      </section>
    </main>
  );
}