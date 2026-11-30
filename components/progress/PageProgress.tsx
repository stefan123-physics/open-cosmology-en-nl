"use client";
import { useT } from "@/lib/i18n/use-lang";
import { fill } from "@/lib/i18n/dict";
import { useEffect } from "react";
import { recordVisit, setDone } from "@/lib/progress";
import { useProgress } from "./useProgress";

/** On every lesson: remembers the visit, and lets the reader mark the page as studied. */
export function PageProgress({ slug, href, title }: { slug: string; href: string; title: string }) {
  const p = useProgress();
  const t = useT();
  useEffect(() => {
    recordVisit(slug, href, title);
  }, [slug, href, title]);
  if (!p) return null;
  const done = !!p.done[slug];
  const quiz = p.quiz[slug];
  return (
    <div className="page-progress" data-noread>
      <button type="button" className={done ? "pp-done" : "secondary"} aria-pressed={done} onClick={() => setDone(slug, !done)}>
        {done ? t["progress.done"] : t["progress.mark"]}
      </button>
      {quiz && (
        <span className="muted small">
          {fill(t["progress.bestQuiz"], { best: quiz.best, total: quiz.total })}
        </span>
      )}
    </div>
  );
}
