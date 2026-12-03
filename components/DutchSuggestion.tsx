"use client";
import Link from "@/components/ui/Link";
import { useEffect, useState } from "react";
import { LANGUAGE_KEY } from "./LanguageButton";

/**
 * "Liever in het Nederlands?" on the English homepage (docs/DUTCH-PLAN.md §3.2, D11): only when the browser's
 * language is Dutch and the reader has not chosen a language yet. Never a redirect. "Nee, English" remembers the
 * choice (site-language, on the Privacy page), so the bar does not come back. Shown after loading only, because the
 * server cannot know the browser's language without making the page dynamic.
 */
export function DutchSuggestion() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let chosen: string | null = null;
    try {
      chosen = localStorage.getItem(LANGUAGE_KEY);
    } catch {}
    const dutch = (navigator.languages ?? [navigator.language]).some((l) => /^nl\b/i.test(l));
    setShow(dutch && !chosen);
  }, []);
  if (!show) return null;
  const remember = (lang: "nl" | "en") => {
    try {
      localStorage.setItem(LANGUAGE_KEY, lang);
    } catch {}
  };
  return (
    <aside className="lang-suggest" lang="nl" aria-label="Taal">
      <span>Liever in het Nederlands?</span>
      <Link href="/nl" hrefLang="nl" onClick={() => remember("nl")}>
        Naar de Nederlandse site
      </Link>
      <button
        type="button"
        className="secondary small"
        lang="en"
        onClick={() => {
          remember("en");
          setShow(false);
        }}
      >
        No, English
      </button>
    </aside>
  );
}
