"use client";


import { createElement, useEffect, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import Provenance from "@/components/Provenance";
import Reviews from "@/components/Reviews";
import Payments from "@/components/Payments";
import Footer from "@/components/Footer";
import TrustBar from "@/components/TrustBar";
import ProductModal from "@/components/ProductModal";
import ElephantModel from "@/components/ElephantModel";
import { Lang } from "@/lib/i18n";
import { ProductId } from "@/lib/products";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [openProduct, setOpenProduct] = useState<ProductId | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("al-turath-lang");
    if (saved === "ar" || saved === "en") setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem("al-turath-lang", lang);
    } catch {
      // storage unavailable, ignore
    }
  }, [lang]);

  return (
    <>
      <Header lang={lang} onToggleLang={() => setLang(lang === "en" ? "ar" : "en")} />
      <Hero lang={lang} />
      {createElement("hr", { className: "border-t border-hairline" })}
      <Collection lang={lang} onOpen={setOpenProduct} />
      {createElement("hr", { className: "border-t border-hairline" })}
      <Provenance lang={lang} />
      {createElement("hr", { className: "border-t border-hairline" })}
      <Reviews lang={lang} />
      {createElement("hr", { className: "border-t border-hairline" })}
      <Payments lang={lang} />
      <Footer lang={lang} />
      <TrustBar lang={lang} />
      <ProductModal lang={lang} productId={openProduct} onClose={() => setOpenProduct(null)} />
    </>
  );
}
