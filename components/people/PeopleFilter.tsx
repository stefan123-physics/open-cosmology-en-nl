"use client";

import { useEffect, useId, useState } from "react";
import { normalizeSearch } from "@/lib/people-search";

/**
 * Search and topic filter for /people (components/people/PeopleView.tsx). The cards are rendered on the server, so the
 * page works without script; this only hides cards that do not match (their `data-search` text and `data-topics`).
 * Nothing is stored and nothing is sent anywhere: the search runs on the page itself.
 */
export type FilterText = {
  label: string;
  placeholder: string;
  topicsLabel: string;
  all: string;
  clear: string;
  /** "{shown} of {total} people" */
  count: string;
  none: string;
};

export function PeopleFilter({ text, topics }: { text: FilterText; topics: { id: string; label: string }[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [shown, setShown] = useState<number | null>(null);
  const [total, setTotal] = useState(0);
  const inputId = useId();

  useEffect(() => {
    const root = document.querySelector(".people-page");
    if (!root) return;
    const words = normalizeSearch(query).split(" ").filter(Boolean);
    const cards = [...root.querySelectorAll<HTMLElement>(".person-card")];
    let n = 0;
    for (const card of cards) {
      const hay = card.dataset.search ?? "";
      const ok = words.every((w) => hay.includes(w)) && (!topic || (card.dataset.topics ?? "").split(" ").includes(topic));
      card.hidden = !ok;
      if (ok) n++;
      const link = root.querySelector<HTMLElement>(`.people-index a[href="#${card.id}"]`)?.parentElement;
      if (link) link.hidden = !ok;
    }
    // An era heading with no card left is hidden too.
    for (const section of root.querySelectorAll<HTMLElement>(".people-era")) section.hidden = !section.querySelector(".person-card:not([hidden])");
    setShown(n);
    setTotal(cards.length);
  }, [query, topic]);

  const filtering = query.trim() !== "" || topic !== null;

  return (
    <div className="people-filter" role="search">
      <label htmlFor={inputId} className="people-filter-label">
        {text.label}
      </label>
      <div className="people-filter-row">
        <input
          id={inputId}
          type="search"
          value={query}
          placeholder={text.placeholder}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && query) {
              e.preventDefault();
              setQuery("");
            }
          }}
        />
        {filtering && (
          <button
            type="button"
            className="people-filter-clear"
            onClick={() => {
              setQuery("");
              setTopic(null);
              document.getElementById(inputId)?.focus();
            }}
          >
            {text.clear}
          </button>
        )}
      </div>
      <div className="people-topics" role="group" aria-label={text.topicsLabel}>
        <button type="button" className="chip" aria-pressed={topic === null} onClick={() => setTopic(null)}>
          {text.all}
        </button>
        {topics.map((t) => (
          <button key={t.id} type="button" className="chip" aria-pressed={topic === t.id} onClick={() => setTopic(topic === t.id ? null : t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      <p className="people-filter-count muted small" aria-live="polite">
        {shown === null || !filtering ? "" : shown === 0 ? text.none : text.count.replace("{shown}", String(shown)).replace("{total}", String(total))}
      </p>
    </div>
  );
}
