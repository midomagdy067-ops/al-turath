"use client";

import { useEffect, useState } from "react";
import { Lang, translations } from "@/lib/i18n";

export default function IntroOverlay({
  lang,
  replaySignal,
}: {
  lang: Lang;
  replaySignal: number;
}) {
  const [visible, setVisible] = useState(true);
  const t = translations[lang];

  useEffect(() => {
    const storageKey = "al-turath-intro-seen";
    try {
      if (replaySignal === 0 && window.sessionStorage.getItem(storageKey) === "1") {
        setVisible(false);
        document.documentElement.dataset.intro = "seen";
        return;
      }
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // The entrance still works when session storage is unavailable.
    }

    document.documentElement.dataset.intro = "new";
    setVisible(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 0 : 450;
    const fadeDuration = reducedMotion ? 0 : 350;
    let hideTimeout = 0;
    const timeout = window.setTimeout(() => {
      setVisible(false);
      hideTimeout = window.setTimeout(() => {
        document.documentElement.dataset.intro = "seen";
      }, fadeDuration);
    }, duration);

    return () => {
      window.clearTimeout(timeout);
      window.clearTimeout(hideTimeout);
    };
  }, [replaySignal]);

  function skip() {
    setVisible(false);
    document.documentElement.dataset.intro = "seen";
  }

  return (
    <div
      className="intro-overlay"
      data-visible={visible}
      aria-hidden={!visible}
      role="status"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="intro-card">
        <div className="mx-auto mb-7 h-px w-14 bg-brass" aria-hidden="true" />
        <p className="mb-3 font-serif text-5xl tracking-[0.08em] text-brass rtl:font-serifAr">
          {t.intro_title}
        </p>
        <p className="font-serif text-xl text-ivorydim rtl:font-serifAr">{t.intro_subtitle}</p>
        <button
          type="button"
          tabIndex={visible ? 0 : -1}
          onClick={skip}
          className="mt-9 border border-brasssoft px-4 py-2 text-xs tracking-wide text-ivorydim transition-colors hover:border-brass hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass focus-visible:outline-offset-2"
        >
          {t.intro_skip}
        </button>
      </div>
    </div>
  );
}
