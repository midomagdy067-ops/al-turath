"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import ElephantModel from "@/components/ElephantModel";
import { Lang, translations } from "@/lib/i18n";
import { ORDER_EMAIL, ProductId, WA_NUMBER, products } from "@/lib/products";

export default function ProductModal({
  lang,
  productId,
  onClose,
}: {
  lang: Lang;
  productId: ProductId | null;
  onClose: () => void;
}) {
  const [view, setView] = useState<"detail" | "form">("detail");
  const [imgIndex, setImgIndex] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [qty, setQty] = useState("1");
  const [notes, setNotes] = useState("");
  const [zoomed, setZoomed] = useState(false);
  const detailFrameRef = useRef<HTMLDivElement>(null);
  const specularFrame = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  if (!productId) return null;

  const t = translations[lang];
  const product = products[productId];
  const p = product[lang];

  useEffect(
    () => () => {
      if (specularFrame.current !== null) {
        window.cancelAnimationFrame(specularFrame.current);
      }
    },
    [],
  );

  function trackDetailSheen(event: ReactPointerEvent<HTMLDivElement>) {
    if (
      shouldReduceMotion ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const element = event.currentTarget;
    const { clientX, clientY } = event;
    if (specularFrame.current !== null) {
      window.cancelAnimationFrame(specularFrame.current);
    }
    specularFrame.current = window.requestAnimationFrame(() => {
      const bounds = element.getBoundingClientRect();
      element.style.setProperty("--mx", `${clientX - bounds.left - bounds.width / 2}px`);
      element.style.setProperty("--my", `${clientY - bounds.top - bounds.height / 2}px`);
      specularFrame.current = null;
    });
  }

  function buildMessage() {
    return `Al-Turath Order\nItem: ${p.title} (${p.price})\nQuantity: ${qty || "1"}\nName: ${
      name || "-"
    }\nPhone: ${phone || "-"}\nNotes: ${notes || "-"}`;
  }

  function sendWhatsapp() {
    const msg = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, "_blank");
  }

  function sendEmail() {
    const subject = encodeURIComponent(`Al-Turath Order — ${p.title}`);
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`;
  }

  function handleClose() {
    setView("detail");
    setImgIndex(0);
    setName("");
    setPhone("");
    setQty("1");
    setNotes("");
    setZoomed(false);
    onClose();
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-6 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") handleClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[88vh] w-full max-w-[560px] overflow-y-auto border border-brasssoft bg-ink2 p-9"
      >
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute end-4 top-4 text-[22px] leading-none text-ivorydim hover:text-brass"
        >
          &times;
        </button>

        {view === "detail" && (
          <div>
            {product.images ? (
              <div className="mb-5">
                <motion.div
                  ref={detailFrameRef}
                  layoutId={`piece-image-${productId}`}
                  onPointerMove={trackDetailSheen}
                  className="detail-photo-frame relative mb-3 h-64 w-full overflow-hidden border border-brasssoft bg-ink"
                >
                  <motion.div
                    animate={{ scale: zoomed ? 1.55 : 1 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.images[imgIndex]}
                      alt={`${p.title} — ${imgIndex + 1}/${product.images.length}`}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                  <span className="artifact-specular pointer-events-none absolute inset-0 z-[5]" aria-hidden="true" />
                  <button
                    type="button"
                    aria-label={zoomed ? t.modal_zoom_out : t.modal_zoom_in}
                    aria-pressed={zoomed}
                    onClick={() => setZoomed((current) => !current)}
                    className="absolute end-3 top-3 z-10 grid h-9 w-9 place-items-center border border-white/40 bg-black/55 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-4 w-4 fill-none stroke-current"
                      strokeWidth="1.5"
                    >
                      <circle cx="10.5" cy="10.5" r="6.5" />
                      <path d="m15.5 15.5 5 5M10.5 7v7M7 10.5h7" />
                    </svg>
                  </button>
                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={() => {
                          setImgIndex((i) => (i - 1 + product.images!.length) % product.images!.length);
                          setZoomed(false);
                        }}
                        aria-label="Previous photo"
                        className="absolute inset-y-0 start-0 flex w-10 items-center justify-center bg-gradient-to-r from-black/50 to-transparent text-ivory hover:text-brass"
                      >
                        &#8249;
                      </button>
                      <button
                        onClick={() => {
                          setImgIndex((i) => (i + 1) % product.images!.length);
                          setZoomed(false);
                        }}
                        aria-label="Next photo"
                        className="absolute inset-y-0 end-0 flex w-10 items-center justify-center bg-gradient-to-l from-black/50 to-transparent text-ivory hover:text-brass"
                      >
                        &#8250;
                      </button>
                    </>
                  )}
                </motion.div>
                {product.images.length > 1 && (
                  <div className="flex justify-center gap-1.5">
                    {product.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setImgIndex(i);
                          setZoomed(false);
                        }}
                        aria-label={`Photo ${i + 1}`}
                        className={`h-1.5 w-1.5 rounded-full ${
                          i === imgIndex ? "bg-brass" : "bg-brasssoft/50"
                        }`}
                      />
                    ))}
                  </div>
                )}
                {product.model && (
                  <div className="mt-4 overflow-hidden rounded-md border border-brasssoft bg-ink">
                    <ElephantModel src={product.model} alt={`${p.title} 3D model`} />
                  </div>
                )}
              </div>
            ) : product.model ? (
              <div className="mb-5 overflow-hidden rounded-md border border-brasssoft bg-ink">
                <ElephantModel src={product.model} alt={`${p.title} 3D model`} />
              </div>
            ) : (
              <motion.div
                layoutId={`piece-image-${productId}`}
                className="mx-auto mb-5 flex h-[100px] w-[100px] items-center justify-center rounded-full border border-brasssoft"
                dangerouslySetInnerHTML={{
                  __html: `<svg width="44" height="44" viewBox="0 0 24 24" stroke="#c9a227" fill="none" stroke-width="1.2">${product.icon}</svg>`,
                }}
              />
            )}
            <h3 className="mb-1 text-center font-serif text-[26px] rtl:font-serifAr">{p.title}</h3>
            <span className="mb-4 block text-center text-xs text-brass">{p.era}</span>
            <p className="mb-6 text-center text-sm text-ivorydim">{p.desc}</p>
            <span className="mb-7 block text-center text-lg">{p.price}</span>
            <button
              onClick={() => setView("form")}
              className="w-full border border-brass bg-brass py-3.5 text-center text-sm tracking-wide text-ink hover:bg-[#dab63a]"
            >
              {t.modal_buy}
            </button>
          </div>
        )}

        {view === "form" && (
          <div>
            <h3 className="mb-1 text-center font-serif text-[26px] rtl:font-serifAr">{t.form_title}</h3>
            <p className="mb-6 text-center text-sm text-ivorydim">
              {t.order_for} {p.title} — {p.price}
            </p>

            <div className="mb-4">
              <label className="mb-1.5 block text-xs text-ivorydim">{t.form_name}</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-hairline bg-ink px-3 py-2.5 text-sm text-ivory focus:border-brass focus:outline-none"
              />
            </div>
            <div className="mb-4">
              <label className="mb-1.5 block text-xs text-ivorydim">{t.form_phone}</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-hairline bg-ink px-3 py-2.5 text-sm text-ivory focus:border-brass focus:outline-none"
              />
            </div>
            <div className="mb-4">
              <label className="mb-1.5 block text-xs text-ivorydim">{t.form_qty}</label>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-full border border-hairline bg-ink px-3 py-2.5 text-sm text-ivory focus:border-brass focus:outline-none"
              />
            </div>
            <div className="mb-4">
              <label className="mb-1.5 block text-xs text-ivorydim">{t.form_notes}</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full border border-hairline bg-ink px-3 py-2.5 text-sm text-ivory focus:border-brass focus:outline-none"
              />
            </div>

            <div className="mt-5 flex flex-col gap-3">
              <button
                onClick={sendWhatsapp}
                className="w-full border border-sage bg-sage py-3.5 text-sm tracking-wide text-ivory hover:bg-[#5c7256]"
              >
                {t.form_send_wa}
              </button>
              <button
                onClick={sendEmail}
                className="w-full border border-oxblood bg-oxblood py-3.5 text-sm tracking-wide text-ivory hover:bg-[#6d2626]"
              >
                {t.form_send_email}
              </button>
            </div>
            <button
              onClick={() => setView("detail")}
              className="mt-4 w-full text-center text-[13px] text-ivorydim hover:text-brass"
            >
              {t.form_back}
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
