"use client";

import { usePathname } from "next/navigation";
import { langOfPath, type Lang } from "./lang";
import { dictionary } from "./dict";

/**
 * The language of the page the reader is on, from its address (docs/DUTCH-PLAN.md §3.1a, point 4): "nl" under /nl,
 * else "en". Known while a page is prerendered too, so client components render the right language from the start.
 * For the language the reader *hears* (a browser translation included) read-aloud uses useDocumentLang() instead.
 */
export function useLang(): Lang {
  return langOfPath(usePathname() ?? "/");
}

/** The interface texts of the page's language: `const t = useT(); t["nav.home"]`. */
export function useT() {
  return dictionary(useLang());
}
