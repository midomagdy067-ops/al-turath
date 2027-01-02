import type { Lang } from "@/lib/i18n";

export type ProductId = "1" | "2" | "3" | "4" | "5";
export type ProductSpecKey = "origin" | "materials" | "craft" | "condition" | "finish" | "form";

export interface ProductSpec {
  key: ProductSpecKey;
  value: Record<Lang, string>;
}

export interface ProductCopy {
  title: string;
  shortTitle: string;
  era: string;
  desc: string;
  shortDesc: string;
  price: string;
}

export interface Product {
  icon?: string; // inner SVG path markup, used when no photos exist
  images?: string[]; // paths under /public, used for photographed items
  model?: string; // GLB path under /public/models
  specs: ProductSpec[];
  en: ProductCopy;
  ar: ProductCopy;
}

export const products: Record<ProductId, Product> = {
  "1": {
    icon: '<path d="M4 20h16M6 20V9l6-5 6 5v11M9 20v-6h6v6"/>',
    specs: [
      { key: "origin", value: { en: "France", ar: "فرنسا" } },
      {
        key: "materials",
        value: {
          en: "Burl walnut veneer, solid oak, brass and tooled leather",
          ar: "قشرة جوز مُعرّق، بلوط صلب، نحاس وجلد محفور",
        },
      },
      {
        key: "craft",
        value: {
          en: "Ormolu fittings and hand-restored writing surface",
          ar: "تجهيزات أورمولو وسطح كتابة مُرمَّم يدوياً",
        },
      },
      {
        key: "condition",
        value: {
          en: "Structurally sound with light age patina",
          ar: "سليم إنشائياً مع أثر عمر خفيف",
        },
      },
    ],
    en: {
      title: "Louis Philippe Writing Desk",
      shortTitle: "Louis Philippe Desk",
      era: "Circa 1880 · France",
      shortDesc: "Burl walnut veneer, original brass fittings, restored leather top.",
      desc: "Burl walnut veneer over solid oak frame, original ormolu brass fittings, and a hand-restored tooled-leather writing surface. Structurally sound with light age patina consistent with 140 years of use.",
      price: "EGP 48,500",
    },
    ar: {
      title: "مكتب لويس فيليب الكتابي",
      shortTitle: "مكتب لويس فيليب",
      era: "حوالي 1880 · فرنسا",
      shortDesc: "قشرة خشب الجوز، تجهيزات نحاسية أصلية، سطح جلدي مُرمّم.",
      desc: "قشرة خشب الجوز فوق هيكل من البلوط الصلب، تجهيزات نحاسية أصلية مذهبة، وسطح كتابة جلدي مُجدَّد يدوياً. حالة إنشائية سليمة مع أثر عمر طبيعي يوافق 140 عاماً من الاستخدام.",
      price: "48,500 ج.م",
    },
  },
  "2": {
    icon: '<circle cx="12" cy="9" r="5"/><path d="M8 21c0-3 2-5 4-5s4 2 4 5"/>',
    specs: [
      { key: "origin", value: { en: "Cairo, Egypt", ar: "القاهرة، مصر" } },
      {
        key: "materials",
        value: { en: "Copper tray and walnut stand", ar: "صينية نحاسية وحامل من خشب الجوز" },
      },
      {
        key: "craft",
        value: {
          en: "Fully hand-engraved geometric motif",
          ar: "نقش هندسي محفور بالكامل يدوياً",
        },
      },
      {
        key: "condition",
        value: {
          en: "Minor surface oxidation",
          ar: "أكسدة سطحية طفيفة",
        },
      },
    ],
    en: {
      title: "Hand-Etched Copper Tray Table",
      shortTitle: "Copper Tray Table",
      era: "Circa 1930 · Egypt",
      shortDesc: "Cairo workshop piece, geometric engraving, walnut folding stand.",
      desc: "A Cairo workshop piece with a fully hand-engraved geometric motif across the copper tray top, set on a folding walnut stand. Minor surface oxidation typical of the era, adds to its character.",
      price: "EGP 12,900",
    },
    ar: {
      title: "طاولة صينية نحاسية محفورة",
      shortTitle: "طاولة صينية نحاسية",
      era: "حوالي 1930 · مصر",
      shortDesc: "صناعة يدوية قاهرية، نقش هندسي، حامل خشبي قابل للطي.",
      desc: "قطعة من ورشة قاهرية بنقش هندسي محفور بالكامل يدوياً على سطح الصينية النحاسية، على حامل خشبي قابل للطي. أكسدة سطحية طفيفة معتادة لعصرها تضيف لطابعها.",
      price: "12,900 ج.م",
    },
  },
  "3": {
    icon: '<path d="M5 3v18M19 3v18M5 8h14M5 16h14"/>',
    specs: [
      { key: "origin", value: { en: "Persia", ar: "بلاد فارس" } },
      {
        key: "materials",
        value: { en: "Silk with natural pigments", ar: "حرير بأصباغ طبيعية" },
      },
      {
        key: "craft",
        value: {
          en: "Hand-knotted with a botanical medallion",
          ar: "معقودة يدوياً بزخرفة نباتية",
        },
      },
      {
        key: "condition",
        value: {
          en: "Light even wear; professionally cleaned",
          ar: "تآكل خفيف ومتساوٍ؛ نُظفت باحترافية",
        },
      },
    ],
    en: {
      title: "Silk Tabriz Runner",
      shortTitle: "Tabriz Silk Runner",
      era: "Circa 1910 · Persia",
      shortDesc: "Hand-knotted, botanical medallion, natural dye palette.",
      desc: "Hand-knotted silk runner with a classic botanical medallion pattern, dyed with natural pigments. Vibrant color retention with light even wear across the pile, professionally cleaned.",
      price: "EGP 31,200",
    },
    ar: {
      title: "سجادة تبريز الحريرية",
      shortTitle: "سجادة حرير تبريز",
      era: "حوالي 1910 · بلاد فارس",
      shortDesc: "معقودة يدوياً، بزخارف نباتية، بألوان صبغ طبيعية.",
      desc: "سجادة حريرية معقودة يدوياً بزخرفة نباتية كلاسيكية، مصبوغة بأصباغ طبيعية. احتفاظ جيد بالألوان مع تآكل خفيف ومتساوٍ في الوبرة، تم تنظيفها باحترافية.",
      price: "31,200 ج.م",
    },
  },
  "4": {
    images: [
      "/products/elephant/1.jpg",
      "/products/elephant/2.jpg",
      "/products/elephant/3.jpg",
      "/products/elephant/4.jpg",
    ],
    model: "/models/elephant.glb",
    specs: [
      { key: "materials", value: { en: "Sandstone", ar: "حجر رملي" } },
      {
        key: "finish",
        value: { en: "Hand-finished matte charcoal texture", ar: "تشطيب يدوي بملمس فحمي مطفي" },
      },
      {
        key: "form",
        value: { en: "Open, arched silhouette", ar: "شكل مقوّس مفتوح" },
      },
    ],
    en: {
      title: "Minimalist Stone Elephant Sculpture",
      shortTitle: "Stone Elephant",
      era: "Contemporary · Handcrafted",
      shortDesc: "Hand-finished sandstone, matte charcoal texture, sculptural arched form.",
      desc: "A hand-finished sandstone elephant with a matte charcoal texture and an open, arched silhouette that reads as sculpture as much as ornament. Solid and substantial, yet pared back to pure form — equally at home on a console, shelf or side table.",
      price: "EGP 1,500",
    },
    ar: {
      title: "تمثال الفيل الحجري البسيط",
      shortTitle: "فيل حجري",
      era: "معاصر · صناعة يدوية",
      shortDesc: "حجر رملي مُشغّل يدوياً، ملمس أسود مطفي، شكل منحوت مقوّس.",
      desc: "تمثال فيل من الحجر الرملي مُشغّل يدوياً بملمس أسود مطفي وشكل مقوّس مفتوح يجمع بين النحت والزينة. قطعة صلبة وملموسة لكنها مبسّطة إلى شكلها الخالص — تناسب الكونسول أو الرف أو طاولة الجانب.",
      price: "1,500 ج.م",
    },
  },
  "5": {
    images: ["/products/rhinoceros/rhinoceros.jpg"],
    model: "/models/Rhinoceros.glb",
    specs: [
      { key: "materials", value: { en: "Stone composite finish", ar: "تشطيب مركب حجري" } },
      {
        key: "craft",
        value: { en: "Hand-finished sculptural form", ar: "شكل منحوت مُشغّل يدويًا" },
      },
      {
        key: "form",
        value: { en: "Standing silhouette with rich profile", ar: "هيئة واقفة بملامح غنية" },
      },
    ],
    en: {
      title: "Rhinoceros",
      shortTitle: "Rhinoceros",
      era: "Contemporary · Sculptural",
      shortDesc: "Statement sculptural rhino with a powerful silhouette.",
      desc: "A contemporary rhino sculpture with a bold standing silhouette and refined hand-finished surfaces. Designed to anchor a shelf, entry console, or gallery corner with presence and texture.",
      price: "EGP 2,400",
    },
    ar: {
      title: "وحيد القرن",
      shortTitle: "وحيد القرن",
      era: "معاصر · منحوت",
      shortDesc: "تمثال وحيد قرن بارز بقوة في الهيئة والمنحنى.",
      desc: "تمثال وحيد قرن معاصر بواجهة واقفة قوية وتشطيب يدوي متوازن. مصمم ليكون نقطة محورية على رف، طاولة مدخل، أو زاوية عرض فنية بلمسة فخمة.",
      price: "2,400 ج.م",
    },
  },
};

// Where orders are sent
export const WA_NUMBER = "201098661236";
export const ORDER_EMAIL = "magdymido67@gmail.com";
