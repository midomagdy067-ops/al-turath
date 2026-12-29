import { Lang, translations } from "@/lib/i18n";

type TrustIconName = "package" | "inspect" | "delivery";

function TrustIcon({ name }: { name: TrustIconName }) {
  const paths = {
    package: (
      <>
        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v9M8 5.3l8 4.5" />
      </>
    ),
    inspect: (
      <>
        <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="m16.5 17 2 2 3-3" />
      </>
    ),
    delivery: (
      <>
        <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7.5" cy="18" r="1.5" />
        <circle cx="17.5" cy="18" r="1.5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="mt-0.5 h-6 w-6 shrink-0 text-brass"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export default function TrustBar({ lang }: { lang: Lang }) {
  const t = translations[lang];
  const benefits = [
    { icon: "package", title: t.trust_packaging_title, description: t.trust_packaging_desc },
    { icon: "inspect", title: t.trust_inspect_title, description: t.trust_inspect_desc },
    { icon: "delivery", title: t.trust_delivery_title, description: t.trust_delivery_desc },
  ] as const;

  return (
    <section aria-label={t.trust_section} className="border-t border-hairline py-8">
      <ul className="mx-auto grid max-w-[1120px] grid-cols-1 gap-7 px-7 sm:grid-cols-3 sm:gap-6">
        {benefits.map((benefit) => (
          <li key={benefit.icon} className="flex items-start gap-3.5">
            <TrustIcon name={benefit.icon} />
            <div>
              <h2 className="mb-1 text-sm font-medium text-ivory">{benefit.title}</h2>
              <p className="text-[13px] leading-relaxed text-ivorydim">{benefit.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}