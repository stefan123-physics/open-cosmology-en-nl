"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n/use-lang";
import type { SymbolsUsage } from "@/lib/symbols-usage";

type Lessons = SymbolsUsage["lessons"];

// One download per language for the whole page, shared by every card, started the first time any list is opened.
const usage = new Map<string, Promise<SymbolsUsage>>();
const loadUsage = (lang: "en" | "nl") => {
  let p = usage.get(lang);
  if (!p) {
    // Dutch: /nl/symbols-usage.json, with Dutch lesson titles and /nl addresses (lib/symbols-usage.ts).
    p = fetch(lang === "nl" ? "/nl/symbols-usage.json" : "/symbols-usage.json").then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<SymbolsUsage>;
    });
    usage.set(lang, p);
    p.catch(() => usage.delete(lang)); // allow a retry after a failure (offline, say)
  }
  return p;
};

const TEXT = {
  en: {
    used: (n: number) => `Used in ${n} ${n === 1 ? "lesson" : "lessons"} this year`,
    failed: "The list could not be loaded. Close and open it again to retry.",
    loading: "Loading the list of lessons…",
  },
  nl: {
    used: (n: number) => `Gebruikt in ${n} ${n === 1 ? "les" : "lessen"} dit jaar`,
    failed: "De lijst kon niet worden geladen. Sluit hem en open hem opnieuw om het nog eens te proberen.",
    loading: "De lijst met lessen wordt geladen…",
  },
};

/**
 * "Used in N lessons" on a /symbols card. The lesson list is loaded on demand from /symbols-usage.json rather than
 * written into the page, which keeps the glossary pages small.
 */
export function UsedIn({ id, year, count }: { id: string; year: number; count: number }) {
  const lang = useLang();
  const t = TEXT[lang];
  const [lessons, setLessons] = useState<Lessons | null>(null);
  const [failed, setFailed] = useState(false);

  const onToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    if (!e.currentTarget.open || lessons) return;
    setFailed(false);
    loadUsage(lang)
      .then((u) => setLessons((u.usedIn[id] ?? []).map((i) => u.lessons[i]).filter((l) => l[3] === year)))
      .catch(() => setFailed(true));
  };

  return (
    <details className="sym-used" onToggle={onToggle}>
      <summary>{t.used(count)}</summary>
      {lessons ? (
        <ul>
          {lessons.map(([href, title, course]) => (
            <li key={href}>
              <a href={href}>{title}</a> <span className="muted">({course})</span>
            </li>
          ))}
        </ul>
      ) : failed ? (
        <p className="muted" role="status">
          {t.failed}
        </p>
      ) : (
        <p className="muted" role="status">
          {t.loading}
        </p>
      )}
    </details>
  );
}
