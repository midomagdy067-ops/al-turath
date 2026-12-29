import { Lang, translations } from "@/lib/i18n";
import { WA_NUMBER } from "@/lib/products";

export default function Footer({
  lang,
  onReplayIntro,
}: {
  lang: Lang;
  onReplayIntro: () => void;
}) {
  const t = translations[lang];

  return (
    <footer id="contact" className="border-t border-hairline py-12">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-6 px-7 text-[13px] text-ivorydim">
        <div>
          <span className="mb-2 block font-serif text-lg text-ivory rtl:font-serifAr">Al-Turath</span>
          <span>{t.foot_addr}</span>
        </div>
        <div>{t.foot_hours}</div>
        <div>© 2026 Al-Turath. {t.foot_rights}</div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onReplayIntro}
            className="min-h-10 border border-brasssoft px-4 py-2 text-ivorydim transition-colors hover:border-brass hover:text-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
          >
            {t.intro_replay}
          </button>
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.foot_whatsapp_message)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 border border-sage px-4 py-2 text-ivory transition-colors hover:bg-sage focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass"
          >
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.6a8.5 8.5 0 1 1 16.3-3.9Z" />
              <path d="M8.5 8.5c.3 2.7 2.3 4.7 5 5" />
            </svg>
            {t.foot_whatsapp_label}
          </a>
        </div>
      </div>
    </footer>
  );
}
