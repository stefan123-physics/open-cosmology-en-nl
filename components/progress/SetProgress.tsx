"use client";
import { useT } from "@/lib/i18n/use-lang";
import { fill } from "@/lib/i18n/dict";
import { useEffect, useState } from "react";
import { recordVisit, resetProblems, scoreSet, setDone, type ScoreUnit } from "@/lib/progress";
import { unitsOnPage } from "@/components/exercise/units";
import { useConfirm } from "@/components/ui/ConfirmDialog";
import { useProgress } from "./useProgress";

const fmt = (n: number) => String(Math.round(n * 10) / 10);

/**
 * On a problem set, in place of "Mark as studied": the score so far and whether the set is done (75% of the points
 * of the non-optional problems, the same rule as the lesson quiz). The points come from the page's own exercises.
 */
export function SetProgress({ slug, href, title }: { slug: string; href: string; title: string }) {
  const t = useT();
  const p = useProgress();
  const [units, setUnits] = useState<ScoreUnit[] | null>(null);
  const [ask, dialog] = useConfirm();
  useEffect(() => {
    recordVisit(slug, href, title);
    setUnits(unitsOnPage());
  }, [slug, href, title]);

  const entries = p?.problems[slug];
  const score = units ? scoreSet(units, entries) : null;
  const marked = !!p?.done[slug];
  useEffect(() => {
    if (score && score.total > 0 && p && score.done !== marked) setDone(slug, score.done);
  }, [score?.done, score?.total, marked, slug, p]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p || !score || score.total === 0) return null;
  const started = !!entries && Object.keys(entries).length > 0;
  return (
    <div className="set-progress" data-noread>
      <span className="set-score" role="status" aria-live="polite">
        {fill(t["set.score"], { earned: fmt(score.earned - score.extra), total: fmt(score.total) })}
        {score.extra > 0 && fill(t["set.extra"], { n: fmt(score.extra) })}
      </span>
      {score.done ? <span className="set-done">{t["set.done"]}</span> : <span className="muted small">{t["set.doneAt"]}</span>}
      {started && (
        <button
          type="button"
          className="secondary small"
          onClick={async () => {
            if (await ask({ title: t["set.againTitle"], message: t["set.againText"], confirmLabel: t["set.again"], destructive: true }))
              resetProblems(slug);
          }}
        >
          {t["set.again"]}
        </button>
      )}
      {dialog}
    </div>
  );
}
