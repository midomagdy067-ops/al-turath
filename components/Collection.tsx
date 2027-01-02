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
  const previewRef = useRef<HTMLElement>(null);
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
    <section id="collection" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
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
          className="archive-chapters relative mb-5 flex flex-wrap gap-2 border-b border-hairline/40 pb-3"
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

        <div className="grid border border-hairline bg-ink2 md:grid-cols-[0.86fr_1.14fr]">
          <div className="border-b border-hairline md:border-b-0 md:border-e">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4 font-mono text-[10px] uppercase tracking-[0.12em] text-ivorydim">
              <span>{t.archive_list_label}</span>
              <span>
                {String(visibleIds.length).padStart(2, "0")} {t.archive_files}
              </span>
            </div>
            <ul>
              {visibleIds.map((id, index) => {
                const item = products[id];
                const itemCopy = item[lang];
                const extension = item.model ? "tsx" : "md";
                const filename = `piece-${id.padStart(2, "0")}.${extension}`;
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
                      className={`archive-file relative isolate flex min-h-[78px] w-full items-center gap-4 border-b border-hairline/60 px-5 py-4 text-start transition-colors last:border-b-0 hover:bg-ink focus-visible:z-10 ${
                        selected ? "bg-ink text-ivory" : "text-ivorydim"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="active-archive-item"
                          className="pointer-events-none absolute inset-0 z-0 bg-ink"
                          transition={{ type: "spring", stiffness: 420, damping: 38 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 grid h-7 min-w-7 place-items-center font-mono text-[11px] text-brass">
                        {selected && (
                          <motion.span
                            layoutId="active-archive-item-index"
                            className="absolute inset-0 rounded-full border border-brass/60 bg-brass/10"
                            transition={{ type: "spring", stiffness: 420, damping: 38 }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </span>
                      <span className="relative z-10 min-w-0 flex-1">
                        <span className="block truncate font-mono text-xs">{filename}</span>
                        <span className="mt-1 block truncate text-sm text-ivorydim">
                          {itemCopy.title}
                        </span>
                      </span>
                      <span aria-hidden="true" className="relative z-10 font-mono text-sm text-brass">
                        {selected ? "↳" : ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <article
            aria-labelledby="archive-inspector-title"
            className="archive-inspector-panel min-w-0 p-5 sm:p-7"
          >
            <div className="mb-5 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-ivorydim">
              <h3 id="archive-inspector-title" className="font-mono font-normal">
                {t.archive_inspector}
              </h3>
              <span className="text-brass">piece-{selectedId.padStart(2, "0")}</span>
            </div>

            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h4 className="font-serif text-3xl leading-tight rtl:font-serifAr md:text-4xl">
                  {copy.title}
                </h4>
                <p className="mt-2 font-mono text-[11px] text-brass">{copy.era}</p>
              </div>
              <span className="border border-hairline px-2.5 py-1 font-mono text-[10px] text-ivorydim">
                {product.model ? t.archive_model_type : t.archive_item_type}
              </span>
            </div>

            <ClipReveal delay className="mb-6">
              <motion.figure
                ref={previewRef}
                layoutId={!isModalOpen ? `piece-image-${selectedId}` : undefined}
                className={`archive-preview ${imageState} group relative aspect-[4/5] bg-ink`}
              >
                <div
                  className="artifact-stage absolute"
                  onPointerMove={trackSpecularLight}
                >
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
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/5" />
                  <span className="artifact-specular pointer-events-none absolute inset-0 z-[5]" aria-hidden="true" />
                  <div className="artifact-provenance pointer-events-none absolute inset-x-4 bottom-9 z-20">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-brass">
                      {t.archive_catalog_label} AT-{selectedId.padStart(3, "0")}
                    </span>
                    <span className="mt-1 block truncate text-[11px] text-white/90">
                      {copy.era} · {materials}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpen(selectedId)}
                    aria-label={`${t.archive_open}: ${copy.title}`}
                    className="archive-preview-trigger absolute inset-0 z-10 focus-visible:outline-none"
                  />
                  <span className="pointer-events-none absolute bottom-3 end-4 z-20 font-mono text-[10px] uppercase tracking-wide text-white">
                    {t.archive_preview}
                  </span>
                </div>
                <span className="artifact-pedestal absolute" aria-hidden="true" />
              </motion.figure>
            </ClipReveal>

            <dl className="mb-6 grid grid-cols-1 border-y border-hairline sm:grid-cols-3">
              {[
                { label: t.archive_origin, value: readSpec("origin") ?? copy.era },
                { label: t.archive_materials, value: materials },
                { label: t.archive_craft, value: craft },
              ].map(({ label, value }) => (
                <div key={label} className="border-b border-hairline/60 py-3 last:border-b-0 sm:border-b-0 sm:border-e sm:px-3 sm:first:ps-0 sm:last:border-e-0 sm:last:pe-0">
                  <dt className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ivorydim">
                    {label}
                  </dt>
                  <dd className="text-xs leading-5 text-ivory">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mb-6">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ivorydim">
                {t.archive_notes}
              </p>
              <p className="text-sm leading-7 text-ivorydim">{copy.desc}</p>
            </div>

            <button
              type="button"
              onClick={() => onOpen(selectedId)}
              className="inline-flex min-h-11 items-center gap-3 border border-brass bg-brass px-4 font-mono text-xs text-ink transition-colors hover:bg-[#dab63a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
            >
              <span>{t.archive_open}</span>
              <span aria-hidden="true">↗</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
