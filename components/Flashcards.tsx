"use client";
import { useEffect, useMemo, useState } from "react";
import { isDue, loadSchedule, rate, saveSchedule, type CardState, type Rating, type Schedule } from "@/lib/flashcards";
import { useT } from "@/lib/i18n/use-lang";
import { fill } from "@/lib/i18n/dict";
import type { DictKey } from "@/lib/i18n/en";

/** `lang`: the language of the card's text when it differs from the page's (an untranslated lesson's card on /nl/review). */
export type Card = { id: string; front: string; back: string; lang?: string; source?: { title: string; href: string } };

const RATINGS: { r: Rating; label: DictKey }[] = [
  { r: "again", label: "fc.again" },
  { r: "hard", label: "fc.hard" },
  { r: "good", label: "fc.good" },
  { r: "easy", label: "fc.easy" },
];

/**
 * Flip-card deck with spaced repetition (lib/flashcards.ts). Cards that are due come first; after turning a card over,
 * rate it Again, Hard, Good or Easy to set when it comes back. Progress stays in this browser.
 * Used on every lesson (cards from the frontmatter or the quiz) and on /review (due cards from the whole site).
 */
export function Flashcards({
  cards,
  title,
  emptyText,
}: {
  cards: Card[];
  title?: string;
  emptyText?: string;
}) {
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [queue, setQueue] = useState<Card[]>(cards);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [note, setNote] = useState("");
  const t = useT();
  const heading = title ?? t["fc.title"];
  /** When a card comes back after this rating: "tomorrow", "in 4 days" (lib/flashcards.ts nextInWords, in either language). */
  const when = (s: CardState | undefined, r: Rating) => {
    const n = rate(s, r).interval;
    return n === 0 ? t["fc.today"] : n === 1 ? t["fc.tomorrow"] : fill(t["fc.inDays"], { n });
  };

  // Load the schedule in the browser, and put due cards first (keeping the page's order otherwise).
  useEffect(() => {
    const s = loadSchedule();
    setSchedule(s);
    setQueue([...cards.filter((c) => isDue(s.cards[c.id])), ...cards.filter((c) => !isDue(s.cards[c.id]))]);
    setI(0);
    const update = () => setSchedule(loadSchedule());
    window.addEventListener("flashcards-change", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("flashcards-change", update);
      window.removeEventListener("storage", update);
    };
  }, [cards]);

  const due = useMemo(() => (schedule ? queue.filter((c) => isDue(schedule.cards[c.id])).length : null), [schedule, queue]);

  if (!queue.length)
    return emptyText ? (
      <section className="flashcards" data-noread aria-labelledby="fc-title">
        <h2 id="fc-title">{heading}</h2>
        <p>{emptyText}</p>
      </section>
    ) : null;

  const card = queue[Math.min(i, queue.length - 1)];
  const state = schedule?.cards[card.id];
  const go = (d: number) => {
    setFlipped(false);
    setNote("");
    setI((v) => (v + d + queue.length) % queue.length);
  };
  const onRate = (r: Rating) => {
    const s = loadSchedule();
    s.cards[card.id] = rate(s.cards[card.id], r);
    saveSchedule(s);
    setSchedule(s);
    setNote(fill(t["fc.rated"], { rating: t[RATINGS.find((x) => x.r === r)!.label].toLowerCase(), when: when(state, r) }));
    setFlipped(false);
    if (r === "again") {
      // Show it again at the end of this session.
      setQueue((q) => [...q.filter((c) => c.id !== card.id), card]);
    } else {
      setI((v) => (v + 1) % queue.length);
    }
  };

  return (
    <section className="flashcards" data-noread aria-labelledby="fc-title">
      <h2 id="fc-title">{heading}</h2>
      <p className="fc-status" aria-live="polite">
        {due === null ? "" : due > 0 ? fill(t[queue.length === 1 ? "fc.dueOne" : "fc.dueMany"], { due, total: queue.length }) : t["fc.nothingDue"]}
        {note && <span className="fc-note"> · {note}</span>}
      </p>
      <button
        className={`flashcard ${flipped ? "flipped" : ""}`}
        onClick={() => setFlipped((f) => !f)}
        aria-label={flipped ? t["fc.showQuestion"] : t["fc.showAnswer"]}
      >
        <span className="fc-side">{flipped ? t["fc.answer"] : t["fc.question"]}</span>
        <span className="fc-text" aria-live="polite" lang={card.lang} dangerouslySetInnerHTML={{ __html: flipped ? card.back : card.front }} />
        <span className="fc-hint">{flipped ? t["fc.clickQuestion"] : t["fc.clickAnswer"]}</span>
      </button>
      {card.source && (
        <p className="fc-source">
          {t["fc.from"]} <a href={card.source.href}>{card.source.title}</a>
        </p>
      )}
      {flipped && (
        <div className="fc-rate" role="group" aria-label={t["fc.howWell"]}>
          {RATINGS.map(({ r, label }) => (
            <button key={r} type="button" className={`secondary fc-${r}`} onClick={() => onRate(r)}>
              <span className="fc-rate-label">{t[label]}</span>
              <span className="fc-rate-when">{when(state, r)}</span>
            </button>
          ))}
        </div>
      )}
      <div className="fc-nav">
        <button className="secondary" onClick={() => go(-1)} aria-label={t["fc.prev"]}>
          ←
        </button>
        <span>
          {Math.min(i, queue.length - 1) + 1} / {queue.length}
        </span>
        <button className="secondary" onClick={() => go(1)} aria-label={t["fc.next"]}>
          →
        </button>
      </div>
    </section>
  );
}
