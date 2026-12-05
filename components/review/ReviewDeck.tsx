"use client";
import { useEffect, useMemo, useState } from "react";
import { Flashcards, type Card } from "@/components/Flashcards";
import { isDue, loadSchedule, resetSchedule, today, type Schedule } from "@/lib/flashcards";
import { loadProgress } from "@/lib/progress";
import { applyBackup, makeBackup, MAX_IMPORT_BYTES, readBackup } from "@/lib/backup";
import { useConfirm } from "@/components/ui/ConfirmDialog";
import { showToast } from "@/components/ui/Toast";
import { useSavedWords } from "@/lib/saved-words";
import { loadGlossaryData, type GlossaryData } from "@/lib/glossary-client";
import { useLang, useT } from "@/lib/i18n/use-lang";
import { fill } from "@/lib/i18n/dict";
import type { DictKey } from "@/lib/i18n/en";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** lib/backup.ts readBackup's error texts (English) → their keys in the dictionaries. */
const BACKUP_ERRORS: Record<string, DictKey> = {
  "This file is not a valid backup (it is not JSON).": "rv.err.notJson",
  "This file is not an Open Cosmology backup.": "rv.err.notBackup",
  "The study progress in this file is damaged; nothing was imported.": "rv.err.progress",
  "The flashcard progress in this file is damaged; nothing was imported.": "rv.err.cards",
  "The saved words in this file are damaged; nothing was imported.": "rv.err.words",
  "This file is too large to be an Open Cosmology backup.": "rv.tooLarge",
};

type SiteCard = Card & { slug: string; source: { title: string; href: string } };

/** The /review page: due flashcards from every lesson, plus export, import and reset of saved progress. */
export function ReviewDeck() {
  const lang = useLang();
  const t = useT();
  // "{n} lesson" / "{n} lessons": the one/many forms of a counted word.
  const count = (n: number, one: DictKey, many: DictKey) => fill(n === 1 ? t[one] : t[many], { n });
  const [all, setAll] = useState<SiteCard[] | null>(null);
  const [error, setError] = useState("");
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [studied, setStudied] = useState<Set<string>>(new Set());
  const [includeNew, setIncludeNew] = useState(false);
  const [message, setMessage] = useState("");
  // The deck is fixed when the page opens (or a setting changes), so rating a card does not reshuffle it.
  const [deckKey, setDeckKey] = useState(0);
  const [ask, dialog] = useConfirm();
  // Saved glossary words ("My words") are cards too: the word on the front, its short meaning on the back.
  const saved = useSavedWords();
  const [words, setWords] = useState<GlossaryData["words"] | null>(null);
  useEffect(() => {
    if (saved.length && !words)
      loadGlossaryData(lang)
        .then((d) => setWords(d.words))
        .catch(() => {});
  }, [saved.length, words, lang]);
  const wordCards: SiteCard[] = useMemo(
    () =>
      words
        ? saved.flatMap(({ id }) => {
            const w = words[id];
            return w ? [{ id: `term:${id}`, front: esc(w[0]), back: esc(w[1]), slug: `term:${id}`, source: { title: fill(t["rv.glossarySource"], { term: w[0] }), href: w[2] } }] : [];
          })
        : [],
    [saved, words]
  );

  useEffect(() => {
    fetch(lang === "nl" ? "/nl/flashcards.json" : "/flashcards.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { cards: SiteCard[] }) => setAll(d.cards))
      .catch(() => setError(t["rv.loadFailed"]));
    const update = () => {
      setSchedule(loadSchedule());
      setStudied(new Set(Object.keys(loadProgress().done)));
    };
    update();
    window.addEventListener("flashcards-change", update);
    window.addEventListener("progress-change", update);
    return () => {
      window.removeEventListener("flashcards-change", update);
      window.removeEventListener("progress-change", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const deck = useMemo(() => {
    if (!all || !schedule) return null;
    const day = today();
    const seenDue = all.filter((c) => schedule.cards[c.id] && isDue(schedule.cards[c.id], day));
    const fresh = includeNew ? all.filter((c) => !schedule.cards[c.id] && studied.has(c.slug)) : [];
    // Saved words: due ones, and new ones at once (saving a word is asking to learn it).
    const savedWords = wordCards.filter((c) => !schedule.cards[c.id] || isDue(schedule.cards[c.id], day));
    return [...seenDue, ...savedWords, ...fresh];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, includeNew, deckKey, schedule === null, wordCards.length]);

  const newAvailable = all && schedule ? all.filter((c) => !schedule.cards[c.id] && studied.has(c.slug)).length : 0;
  const tracked = schedule ? Object.keys(schedule.cards).length : 0;

  const exportFile = () => {
    const blob = new Blob([makeBackup()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `open-cosmology-progress-${today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMessage(t["rv.exported"]);
  };
  const importFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setMessage(t["rv.tooLarge"]);
      return;
    }
    const result = readBackup(await file.text());
    if (!result.ok) {
      const key = BACKUP_ERRORS[result.error];
      setMessage(key ? t[key] : result.error);
      return;
    }
    const n = Object.keys(result.progress.done).length;
    const m = Object.keys(result.flashcards.cards).length;
    const w = result.words?.length;
    const ok = await ask({
      title: t["rv.importTitle"],
      message: (
        <>
          <p>{t["rv.importAsk"]}</p>
          <p className="muted">
            {fill(w !== undefined ? t["rv.importHasWords"] : t["rv.importHas"], {
              lessons: count(n, "rv.lessonOne", "rv.lessonMany"),
              cards: count(m, "rv.cardOne", "rv.cardMany"),
              words: w !== undefined ? count(w, "rv.wordOne", "rv.wordMany") : "",
            })}
          </p>
        </>
      ),
      confirmLabel: t["rv.importConfirm"],
      destructive: true,
    });
    if (!ok) return;
    applyBackup(result.progress, result.flashcards, result.words);
    setDeckKey((k) => k + 1);
    setMessage("");
    showToast(fill(t["rv.imported"], { lessons: count(n, "rv.lessonOne", "rv.lessonMany"), cards: count(m, "rv.cardOne", "rv.cardMany") }));
  };
  const reset = async () => {
    const ok = await ask({
      title: t["rv.resetTitle"],
      message: (
        <>
          <p>{t["rv.resetAsk"]}</p>
          <p className="muted">{t["rv.resetTip"]}</p>
        </>
      ),
      confirmLabel: t["rv.resetConfirm"],
      destructive: true,
    });
    if (!ok) return;
    resetSchedule();
    setDeckKey((k) => k + 1);
    setMessage("");
    showToast(t["rv.resetDone"]);
  };

  return (
    <>
      {error && <p className="callout callout-warning">{error}</p>}
      {!error && !deck && <p className="muted">{t["rv.loading"]}</p>}
      {deck && (
        <>
          <Flashcards
            key={deckKey + (includeNew ? 1000 : 0)}
            cards={deck}
            title={t["rv.due"]}
            emptyText={tracked === 0 ? t["rv.emptyNone"] : t["rv.emptyDone"]}
          />
          {newAvailable > 0 && (
            <label className="review-new">
              <input type="checkbox" checked={includeNew} onChange={(e) => setIncludeNew(e.target.checked)} />{" "}
              {fill(newAvailable === 1 ? t["rv.newOne"] : t["rv.newMany"], { n: newAvailable })}
            </label>
          )}
        </>
      )}

      <section className="review-backup" aria-labelledby="backup-h">
        <h2 id="backup-h">{t["rv.progress"]}</h2>
        <p>{t["rv.progressText"]}</p>
        <div className="review-actions">
          <button type="button" className="secondary" onClick={exportFile}>
            {t["rv.export"]}
          </button>
          <label className="button secondary button-like">
            {t["rv.import"]}
            <input
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(e) => {
                const input = e.target;
                importFile(input.files?.[0]).finally(() => {
                  // Choosing the same file again must work too.
                  input.value = "";
                });
              }}
            />
          </label>
          <button type="button" className="secondary" onClick={reset}>
            {t["rv.resetTitle"]}
          </button>
        </div>
        <p className="muted small" role="status" aria-live="polite">
          {message}
        </p>
      </section>
      {dialog}
    </>
  );
}
