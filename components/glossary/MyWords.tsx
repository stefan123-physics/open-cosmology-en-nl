"use client";
import { useEffect, useState } from "react";
import Link from "@/components/ui/Link";
import { removeWord, useSavedWords } from "@/lib/saved-words";
import { loadGlossaryData, type GlossaryData } from "@/lib/glossary-client";
import { showToast } from "@/components/ui/Toast";
import { useLang, useT } from "@/lib/i18n/use-lang";
import { fill } from "@/lib/i18n/dict";
import { localHref } from "@/lib/i18n/lang";

/**
 * "My words" on /glossary: the words saved with ☆ (lib/saved-words.ts, only in this browser), newest first, each
 * opening the word panel, with a remove button. They are reviewed as flashcards on /review.
 */
export function MyWords() {
  const saved = useSavedWords();
  const t = useT();
  const lang = useLang();
  const review = localHref("/review", lang);
  const [words, setWords] = useState<GlossaryData["words"] | null>(null);
  useEffect(() => {
    if (saved.length && !words)
      loadGlossaryData(lang)
        .then((d) => setWords(d.words))
        .catch(() => {});
  }, [saved.length, words, lang]);

  return (
    <section className="gl-mywords" aria-labelledby="my-words-title" data-noread>
      <h2 id="my-words-title" tabIndex={-1}>
        {t["mw.title"]}
      </h2>
      {saved.length === 0 ? (
        <p className="muted">
          {t["mw.emptyBefore"]} <Link href={review}>{t["mw.review"]}</Link>
          {t["mw.emptyAfter"]}
        </p>
      ) : (
        <>
          <p className="muted">
            {saved.length === 1 ? t["mw.countOne"] : fill(t["mw.countMany"], { n: saved.length })} <Link href={review}>{t["mw.review"]}</Link>
            {t["mw.kept"]}
          </p>
          <ul>
            {[...saved].reverse().map(({ id, at }) => {
              const w = words?.[id];
              const term = w?.[0] ?? id.replace(/-/g, " ");
              return (
                <li key={id}>
                  <a href={w?.[2] ?? localHref("/glossary", lang)} data-open-term={id} lang={w?.[6] ? "en" : undefined}>
                    {term}
                  </a>
                  <span className="gl-mw-short" lang={w?.[6] ? "en" : undefined}>
                    {w ? w[1] : ""}
                  </span>
                  <span className="muted small">{fill(t["mw.saved"], { at })}</span>
                  <button
                    type="button"
                    className="secondary small"
                    onClick={() => {
                      removeWord(id);
                      showToast(fill(t["sw.toastOff"], { term }));
                      document.getElementById("my-words-title")?.focus();
                    }}
                  >
                    {t["mw.remove"]}<span className="sr-only"> {term}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
