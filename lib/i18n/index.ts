import type { Locale } from "../report/types";
import type { ReportCopy } from "./dictionary";
import { id } from "./id";
import { en } from "./en";

const dictionaries: Record<Locale, ReportCopy> = { id, en };

export function getCopy(locale: Locale): ReportCopy {
  return dictionaries[locale];
}

export type { ReportCopy } from "./dictionary";
