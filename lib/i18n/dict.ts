import { en, type Dict } from "./en";
import { nl } from "./nl";
import type { Lang } from "./lang";

/** The interface texts of a language (docs/DUTCH-PLAN.md §3.6). */
export const dictionary = (lang: Lang): Dict => (lang === "nl" ? nl : en);

/** "Year II" / "Jaar II", or the High School's name for year 0 (lib/roman.ts yearName in English). */
export function localYearName(n: number, lang: Lang): string {
  const t = dictionary(lang);
  if (n === 0) return t["year.highSchool"];
  const r = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][n] ?? String(n);
  return `${t["year.prefix"]} ${r}`;
}
