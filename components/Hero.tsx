"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Lang, translations } from "@/lib/i18n";
import Image from "next/image";
import { useRef } from "react";
import ClipReveal from "@/components/ClipReveal";

export default function Hero({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [28, -28],
  );

  return (
    <section ref={heroRef} id="hero" className="relative overflow-hidden border-b border-hairline">
      <div
        dir={lang === "ar" ? "rtl" : "ltr"}
        className="mx-auto grid min-h-[min(700px,calc(100svh-72px))] max-w-[1280px] grid-cols-1 items-center gap-9 px-6 py-12 sm:px-10 md:grid-cols-[1.1fr_0.7fr] md:gap-16 md:px-14 md:py-14"
      >
        <div className="relative z-10 py-3 md:py-10" dir={lang === "ar" ? "rtl" : "ltr"}>
          <div className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-brass">
            <span className="text-ivorydim">//</span>
            {t.hero_eyebrow}
          </div>
          <ClipReveal>
            <h1 className="max-w-[720px] font-serif text-[clamp(3.2rem,7.4vw,7.2rem)] leading-[1.02] tracking-[-0.035em] rtl:font-serifAr">
              {t.hero_title}
            </h1>
          </ClipReveal>
          <p className="mt-7 max-w-[500px] text-base leading-8 text-ivorydim md:text-lg">
            {t.hero_lede}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#collection"
              className="border border-brass bg-brass px-6 py-3.5 text-sm tracking-wide text-ink transition-colors hover:bg-[#dab63a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-4"
            >
              {t.hero_cta1}
            </a>
            <a
              href="#provenance"
              className="border border-brass px-6 py-3.5 text-sm tracking-wide text-ivory transition-colors hover:bg-ink2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-4"
            >
              {t.hero_cta2}
            </a>
          </div>
          <div className="mt-12 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-ivorydim">
            <span className="text-brass">01</span>
            <span className="h-px w-8 bg-hairline" aria-hidden="true" />
            {t.hero_catalog_note}
          </div>
        </div>
        <ClipReveal delay className="mx-auto w-full max-w-[400px] md:my-8 md:max-w-none">
          <figure className="hero-archive-frame relative">
            <div className="absolute -inset-3 border border-hairline" aria-hidden="true" />
            <div className="relative aspect-[2/3] overflow-hidden border border-hairline bg-ink2">
              <motion.div className="absolute inset-[-28px]" style={{ y: imageY }}>
                <Image
                  src="/hero-bg.jpg.png"
                  alt={t.hero_image_alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 767px) 80vw, 36vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/5" />
            </div>
            <figcaption className="mt-4 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ivorydim">
              <span>FIG. 01</span>
              <span>{t.hero_caption}</span>
            </figcaption>
          </figure>
        </ClipReveal>
      </div>
    </section>
  );
}
