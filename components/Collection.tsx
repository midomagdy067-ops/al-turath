"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Lang, translations } from "@/lib/i18n";
import { ProductId, products, ProductSpecKey } from "@/lib/products";
import ClipReveal from "@/components/ClipReveal";

type ArchiveChapter = "all" | "furniture" | "textile" | "sculpture";

const archiveIds = Object.keys(products) as ProductId[];
const chapterItems: Record<ArchiveChapter, ProductId[]> = {
  all: archiveIds,
  furniture: ["1", "2"],
  textile: ["3"],
  sculpture: ["4", "5"],
};
const chapterOptions: { id: ArchiveChapter; labelKey: keyof typeof translations.en }[] = [
  { id: "all", labelKey: "archive_chapter_all" },
  { id: "furniture", labelKey: "archive_chapter_furniture" },
  { id: "textile", labelKey: "archive_chapter_textile" },
  { id: "sculpture", labelKey: "archive_chapter_sculpture" },
];

export default function Collection({
  lang,
  onOpen,
  isModalOpen,
}: {
  lang: Lang;
  onOpen: (id: ProductId) => void;
  isModalOpen: boolean;
}) {
  const t = translations[lang];
  const [activeChapter, setActiveChapter] = useState<ArchiveChapter>("all");
  const [selectedId, setSelectedId] = useState<ProductId>(archiveIds[0]);
  const fileNodes = useRef(new Map<ProductId, HTMLButtonElement>());
  const previewRef = useRef<HTMLDivElement>(null);
  const specularFrame = useRef<number | null>(null);
  const visibleIds = chapterItems[activeChapter];
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: previewRef,
    offset: ["start end", "end start"],
  });
  const artifactY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [20, -20],
  );
  const selectedIndex = visibleIds.indexOf(selectedId);
  const product = products[selectedId];
  const copy = product[lang];
  const readSpec = (key: ProductSpecKey) =>
    product.specs.find((spec) => spec.key === key)?.value[lang];
  const materials = readSpec("materials") ?? readSpec("finish") ?? readSpec("form") ?? copy.era;
  const craft = readSpec("craft") ?? readSpec("form") ?? readSpec("finish") ?? copy.era;
  const imageState = product.images?.[1]
    ? "has-secondary"
    : product.images?.length
      ? "has-single-photo"
      : "";

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntries = entries.filter((entry) => entry.isIntersecting);
        if (activeEntries.length === 0) return;

        const center = window.innerHeight / 2;
        const activeEntry = activeEntries.reduce((nearest, entry) =>
          Math.abs(entry.boundingClientRect.top + entry.boundingClientRect.height / 2 - center) <
          Math.abs(
            nearest.boundingClientRect.top + nearest.boundingClientRect.height / 2 - center,
          )
            ? entry
            : nearest,
        );
        const activeId = (activeEntry.target as HTMLButtonElement).dataset.archiveId;
        if (activeId && Object.prototype.hasOwnProperty.call(products, activeId)) {
          setSelectedId(activeId as ProductId);
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );

    visibleIds.forEach((id) => {
      const node = fileNodes.current.get(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [visibleIds]);

  useEffect(
    () => () => {
      if (specularFrame.current !== null) {
        window.cancelAnimationFrame(specularFrame.current);
      }
    },
    [],
  );

  function trackSpecularLight(event: ReactPointerEvent<HTMLElement>) {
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

  function selectChapter(chapter: ArchiveChapter) {
    if (chapter === activeChapter) return;
    setActiveChapter(chapter);
    setSelectedId(chapterItems[chapter][0]);
  }

  return (
    <section id="collection" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <div className="mb-9 border-b border-hairline pb-6">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-brass">
            {t.archive_eyebrow}
          </p>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <ClipReveal>
                <h2 className="mb-2 font-serif text-4xl leading-tight rtl:font-serifAr md:text-5xl">
                  {t.archive_title}
                </h2>
              </ClipReveal>
              <p className="max-w-[620px] text-sm leading-7 text-ivorydim md:text-base">
                {t.archive_sub}
              </p>
            </div>
            <div className="w-28 shrink-0" aria-label={`${selectedIndex + 1} of ${visibleIds.length}`}>
              <div className="mb-2 flex justify-between font-mono text-[10px] text-ivorydim">
                <span className="text-brass">{String(selectedIndex + 1).padStart(2, "0")}</span>
                <span>{String(visibleIds.length).padStart(2, "0")}</span>
              </div>
              <div
                role="progressbar"
                aria-label={t.archive_scroll_progress}
                aria-valuemin={1}
                aria-valuemax={visibleIds.length}
                aria-valuenow={selectedIndex + 1}
                className="h-px bg-hairline/40"
              >
                <span
                  aria-hidden="true"
                  className="block h-px bg-brass transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `scaleX(${(selectedIndex + 1) / visibleIds.length})`,
                    transformOrigin: lang === "ar" ? "right" : "left",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          role="group"
          aria-label={t.archive_chapters}
          className="archive-chapters relative mb-9 flex flex-wrap gap-2 border-b border-hairline/40 pb-3"
        >
          {chapterOptions.map(({ id, labelKey }) => {
            const active = activeChapter === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => selectChapter(id)}
                className="relative isolate min-h-9 px-3 font-mono text-[10px] uppercase tracking-[0.1em] text-ivorydim focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
              >
                {active && (
                  <motion.span
                    layoutId="active-archive-chapter"
                    className="absolute inset-0 z-0 border border-brass/50 bg-brass/10"
                    transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    aria-hidden="true"
                  />
                )}
                <span className={`relative z-10 ${active ? "text-brass" : ""}`}>
                  {t[labelKey]}
                </span>
              </button>
            );
          })}
          <motion.span
            key={activeChapter}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-px origin-left bg-brass/70"
            style={{ transformOrigin: lang === "ar" ? "right" : "left" }}
            aria-hidden="true"
          />
        </div>

        <div className="grid gap-10 md:grid-cols-[minmax(220px,0.68fr)_minmax(0,1.32fr)] md:gap-16">
          <aside className="min-w-0">
            <div className="flex items-center justify-between border-y border-hairline/60 py-4 font-mono text-[10px] uppercase tracking-[0.12em] text-ivorydim">
              <span>{t.archive_list_label}</span>
              <span>
                {String(visibleIds.length).padStart(2, "0")} {t.archive_files}
              </span>
            </div>
            <ul className="border-b border-hairline/60">
              {visibleIds.map((id, index) => {
                const item = products[id];
                const itemCopy = item[lang];
                const selected = selectedId === id;

                return (
                  <li key={id}>
                    <button
                      ref={(node) => {
                        if (node) fileNodes.current.set(id, node);
                        else fileNodes.current.delete(id);
                      }}
                      type="button"
                      data-archive-id={id}
                      aria-pressed={selected}
                      onClick={() => setSelectedId(id)}
                      onMouseEnter={() => setSelectedId(id)}
                      onFocus={() => setSelectedId(id)}
                      className={`archive-file relative isolate flex min-h-[76px] w-full items-center gap-5 border-b border-hairline/35 py-4 text-start last:border-b-0 focus-visible:z-10 ${
                        selected ? "text-ivory" : "text-ivorydim"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="active-archive-item"
                          className="pointer-events-none absolute inset-y-3 start-0 z-0 w-px bg-brass"
                          transition={{ type: "spring", stiffness: 420, damping: 38 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 w-7 shrink-0 font-mono text-[10px] text-brass/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="relative z-10 min-w-0 flex-1">
                        <span className="block text-sm leading-6">
                          {itemCopy.shortTitle}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <article
            aria-labelledby="archive-inspector-title"
            className="archive-inspector-panel min-w-0"
          >
            <div className="mb-7 flex items-center justify-between gap-4 border-b border-hairline/50 pb-4 font-mono text-[10px] uppercase tracking-[0.12em] text-ivorydim">
              <h3 id="archive-inspector-title" className="font-mono font-normal">
                {t.archive_inspector}
              </h3>
              <span className="text-brass/80">AT-{selectedId.padStart(3, "0")}</span>
            </div>

            <div className="grid gap-8 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] md:items-center md:gap-10">
              <ClipReveal delay className="archive-feature-art min-w-0 md:order-2">
                <figure>
                  <motion.div
                    ref={previewRef}
                    layoutId={!isModalOpen ? `piece-image-${selectedId}` : undefined}
                    className={`archive-preview ${imageState} group relative aspect-[4/5] bg-ink`}
                  >
                    <div className="artifact-stage absolute" onPointerMove={trackSpecularLight}>
                      <motion.div className="absolute inset-[-20px]" style={{ y: artifactY }}>
                        {product.images?.length ? (
                          <>
                            <Image
                              src={product.images[0]}
                              alt={copy.title}
                              fill
                              sizes="(max-width: 767px) 90vw, 48vw"
                              className="archive-image-primary absolute inset-0 object-cover"
                            />
                            {product.images[1] && (
                              <Image
                                src={product.images[1]}
                                alt=""
                                fill
                                sizes="(max-width: 767px) 90vw, 48vw"
                                className="archive-image-secondary absolute inset-0 object-cover"
                              />
                            )}
                          </>
                        ) : product.icon ? (
                          <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-ink2 via-ink to-ink">
                            <svg
                              aria-hidden="true"
                              className="h-16 w-16 text-brass"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="0.8"
                              dangerouslySetInnerHTML={{ __html: product.icon }}
                            />
                          </div>
                        ) : null}
                      </motion.div>
                      <span className="artifact-specular pointer-events-none absolute inset-0 z-[5]" aria-hidden="true" />
                      <button
                        type="button"
                        onClick={() => onOpen(selectedId)}
                        aria-label={`${t.archive_open}: ${copy.title}`}
                        className="archive-preview-trigger absolute inset-0 z-10 focus-visible:outline-none"
                      />
                    </div>
                    <span className="artifact-pedestal absolute" aria-hidden="true" />
                  </motion.div>
                  <figcaption className="archive-caption mt-5 border-t border-hairline/50 pt-4">
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-serif text-2xl leading-tight rtl:font-serifAr md:text-[28px]">
                        {copy.shortTitle}
                      </h4>
                      <span className="shrink-0 pt-1 font-mono text-[9px] tracking-[0.08em] text-ivorydim/70">
                        AT-{selectedId.padStart(3, "0")}
                      </span>
                    </div>
                    <p className="mt-2 truncate text-xs leading-5 text-ivorydim">
                      {materials} <span aria-hidden="true">·</span> {copy.era}
                    </p>
                  </figcaption>
                </figure>
              </ClipReveal>

              <div className="archive-feature-copy min-w-0 md:order-1">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-brass">
                  {t.archive_notes}
                </p>
                <p className="mb-8 text-sm leading-7 text-ivorydim md:text-base md:leading-8">
                  {copy.desc}
                </p>

                <dl className="mb-8 border-y border-hairline/45">
                  {[
                    { label: t.archive_origin, value: readSpec("origin") ?? copy.era },
                    { label: t.archive_materials, value: materials },
                    { label: t.archive_craft, value: craft },
                  ].map(({ label, value }) => (
                    <div key={label} className="border-b border-hairline/30 py-3 last:border-b-0">
                      <dt className="mb-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ivorydim">
                        {label}
                      </dt>
                      <dd className="text-xs leading-5 text-ivory">{value}</dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={() => onOpen(selectedId)}
                  className="inline-flex min-h-10 items-center gap-3 border-b border-brass/60 pb-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ivory transition-colors hover:text-brass focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-4"
                >
                  <span>{t.archive_open}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
