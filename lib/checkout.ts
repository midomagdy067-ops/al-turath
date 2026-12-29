import type { translations } from "@/lib/i18n";

export const paymentMethods = [
  { slug: "card", labelKey: "pay1" },
  { slug: "wallet", labelKey: "pay2" },
  { slug: "bank-transfer", labelKey: "pay3" },
  { slug: "installments", labelKey: "pay4" },
  { slug: "cash-on-delivery", labelKey: "pay5" },
] as const satisfies readonly { slug: string; labelKey: keyof typeof translations.en }[];

export type PaymentMethodSlug = (typeof paymentMethods)[number]["slug"];

export function isPaymentMethodSlug(value: string): value is PaymentMethodSlug {
  return paymentMethods.some((method) => method.slug === value);
}