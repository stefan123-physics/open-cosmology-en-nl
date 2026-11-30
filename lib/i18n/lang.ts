/**
 * The site's languages (docs/DUTCH-PLAN.md §3.1, §3.1a). English lives at the plain addresses, Dutch under /nl with
 * the same (English) slugs, so saved progress, flashcards and saved words are shared between the two.
 * No Node or React imports here: server code, client code and scripts all use this file.
 */

export const LANGS = ["en", "nl"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "en";

export const NL_PREFIX = "/nl";

export const isLang = (s: unknown): s is Lang => s === "en" || s === "nl";

/** The language of an address: "nl" for /nl and everything under it, else "en". */
export function langOfPath(path: string): Lang {
  return path === NL_PREFIX || path.startsWith(NL_PREFIX + "/") || path.startsWith(NL_PREFIX + "#") || path.startsWith(NL_PREFIX + "?")
    ? "nl"
    : "en";
}

/** An English site address ("/courses/8-286/x", "/", "/courses#year-1") in the given language. */
export function localHref(href: string, lang: Lang): string {
  if (lang === "en" || !href.startsWith("/") || langOfPath(href) === "nl") return href;
  return href === "/" ? NL_PREFIX : NL_PREFIX + href;
}

/** The address without its language part: "/nl/about" → "/about", "/nl" → "/". */
export function englishPath(href: string): string {
  if (langOfPath(href) === "en") return href;
  const rest = href.slice(NL_PREFIX.length);
  return rest === "" ? "/" : /^[#?]/.test(rest) ? "/" + rest : rest;
}

/** The same page in the other language, for the language button. */
export const otherLanguageHref = (href: string): string =>
  langOfPath(href) === "nl" ? englishPath(href) : localHref(href, "nl");
