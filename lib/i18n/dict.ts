import { en, type Dict } from "./en";
import { nl } from "./nl";
import type { Lang } from "./lang";

/** The interface texts of a language (docs/DUTCH-PLAN.md §3.6). */
export const dictionary = (lang: Lang): Dict => (lang === "nl" ? nl : en);

/** A text with its {placeholders} filled: fill(t["lesson.fullPath"], { n: 14 }). */
export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** A course's unit ("Lecture", "Section", …) as a word in running text: "Lecture" / "college". */
export function localUnit(unit: string, lang: Lang): string {
  const key = `unit.${unit}` as keyof Dict;
  const t = dictionary(lang);
  return key in t ? t[key] : unit;
}

/** A syllabus or chapter label from _course.json in the page's language: "Chapter I" / "Hoofdstuk I", "Unit 2" / "Deel 2".
 *  Only the first word is translated; a label whose first word has no entry stays as it is. */
export function localLabel(label: string, lang: Lang): string {
  if (lang === "en") return label;
  const [first, ...rest] = label.split(" ");
  const key = `label.${first}` as keyof Dict;
  const t = dictionary(lang);
  return key in t ? [t[key], ...rest].join(" ") : label;
}

/** "Year II" / "Jaar II", or the High School's name for year 0 (lib/roman.ts yearName in English). */
export function localYearName(n: number, lang: Lang): string {
  const t = dictionary(lang);
  if (n === 0) return t["year.highSchool"];
  const r = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"][n] ?? String(n);
  return `${t["year.prefix"]} ${r}`;
}
