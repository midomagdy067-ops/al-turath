"use client";


import { createElement, useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import Provenance from "@/components/Provenance";
import Reviews from "@/components/Reviews";
import Payments from "@/components/Payments";
import Footer from "@/components/Footer";
import TrustBar from "@/components/TrustBar";
import ProductModal from "@/components/ProductModal";
import IntroOverlay from "@/components/IntroOverlay";
import { Lang } from "@/lib/i18n";
import { ProductId } from "@/lib/products";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [openProduct, setOpenProduct] = useState<ProductId | null>(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [introReplay, setIntroReplay] = useState(0);
  const interfaceShiftTimeout = useRef<number | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("al-turath-lang");
    if (saved === "ar" || saved === "en") setLang(saved);
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem("al-turath-lang", lang);
    } catch {
      // storage unavailable, ignore
    }
  }, [lang]);

  useEffect(
    () => () => {
      if (interfaceShiftTimeout.current !== null) {
        window.clearTimeout(interfaceShiftTimeout.current);
      }
    },
    [],
  );

  function signalInterfaceShift() {
    const root = document.documentElement;
    root.dataset.interfaceShift = "true";
    if (interfaceShiftTimeout.current !== null) {
      window.clearTimeout(interfaceShiftTimeout.current);
    }
    interfaceShiftTimeout.current = window.setTimeout(() => {
      delete root.dataset.interfaceShift;
      interfaceShiftTimeout.current = null;
    }, 240);
  }

  function toggleLanguage() {
    signalInterfaceShift();
    setLang((currentLang) => (currentLang === "en" ? "ar" : "en"));
  }

  function toggleTheme() {
    signalInterfaceShift();
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    try {
      window.localStorage.setItem("al-turath-theme", nextTheme);
    } catch {
      // The selected theme remains active until the page is reloaded.
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="turath-storefront">
        <>
          <Header
            lang={lang}
            onToggleLang={toggleLanguage}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
          <IntroOverlay lang={lang} replaySignal={introReplay} />
          <Hero lang={lang} />
          {createElement("hr", { className: "border-t border-hairline" })}
          <Collection
            lang={lang}
            onOpen={setOpenProduct}
            isModalOpen={openProduct !== null}
          />
          {createElement("hr", { className: "border-t border-hairline" })}
          <Provenance lang={lang} />
          {createElement("hr", { className: "border-t border-hairline" })}
          <Reviews lang={lang} />
          {createElement("hr", { className: "border-t border-hairline" })}
          <Payments lang={lang} />
          <Footer lang={lang} onReplayIntro={() => setIntroReplay((count) => count + 1)} />
          <TrustBar lang={lang} />
          <AnimatePresence>
            {openProduct && (
              <ProductModal
                key={openProduct}
                lang={lang}
                productId={openProduct}
                onClose={() => setOpenProduct(null)}
              />
            )}
          </AnimatePresence>
        </>
      </LayoutGroup>
    </MotionConfig>
  );
}
