import type { Locale } from "./report/types";

function intlLocale(locale: Locale): string {
  return locale === "id" ? "id-ID" : "en-US";
}

/** "Rp 1.001.824.200" (id) or "Rp 1,001,824,200" (en) — thousands separators follow locale, currency stays IDR. */
export function formatIDR(amountIDR: number, locale: Locale): string {
  return `Rp ${new Intl.NumberFormat(intlLocale(locale), {
    maximumFractionDigits: 0,
  }).format(Math.round(amountIDR))}`;
}

/** "9,6" (id) or "9.6" (en) — one decimal place, used for salary/payroll equivalents. */
export function formatMultiple(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

/** "75" — plain integer with locale thousands separators for headcounts. */
export function formatCount(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

/** "78%" — whole-percent share, language-agnostic. */
export function formatPct(value: number): string {
  return `${Math.round(value)}%`;
}

/** "5 Agustus 2026" (id) or "August 5, 2026" (en). */
export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}
