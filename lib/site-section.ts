import { englishPath, langOfPath } from "./i18n/lang";

/** Pages of the High School get its own colours (app/theme-highschool.css, docs/HIGHSCHOOL-THEME.md), in both languages. */
export const isHighSchoolPath = (path: string) => {
  const p = englishPath(path);
  return p === "/highschool" || p.startsWith("/highschool/");
};

/** Inline script for the <head>, before the first paint:
 *  - `data-site="highschool"` on High School pages (the same test as isHighSchoolPath, /nl included);
 *  - `lang="nl"` on /nl pages (docs/DUTCH-PLAN.md §3.1a, point 5), marked with `data-lang-path` so that only a lang
 *    set from the address is ever put back to "en"; a browser translator's own lang on an English page is left alone.
 *  components/SiteSection.tsx keeps both in step on client-side navigation. */
export const SITE_SECTION_SCRIPT = `try{var d=document.documentElement,p=location.pathname,n=p==='/nl'||p.indexOf('/nl/')===0;if(n){p=p.slice(3)||'/';d.setAttribute('lang','nl');d.setAttribute('data-lang-path','')}if(p==='/highschool'||p.indexOf('/highschool/')===0)d.setAttribute('data-site','highschool')}catch(e){}`;

/** The same as the script, for client-side navigation. */
export function applySiteSection(path: string) {
  const root = document.documentElement;
  if (isHighSchoolPath(path)) root.setAttribute("data-site", "highschool");
  else root.removeAttribute("data-site");
  if (langOfPath(path) === "nl") {
    root.setAttribute("lang", "nl");
    root.setAttribute("data-lang-path", "");
  } else if (root.hasAttribute("data-lang-path")) {
    root.setAttribute("lang", "en");
    root.removeAttribute("data-lang-path");
  }
}
