"use client";
import { saveWords, useSavedWords } from "@/lib/saved-words";
import { showToast } from "@/components/ui/Toast";
import { useT } from "@/lib/i18n/use-lang";
import { fill } from "@/lib/i18n/dict";

/** "Save all new words" at the end of "Words on this page": saves the words this lesson explains to My words. */
export function SaveAllWords({ ids }: { ids: string[] }) {
  const saved = new Set(useSavedWords().map((w) => w.id));
  const left = ids.filter((id) => !saved.has(id)).length;
  const t = useT();
  return (
    <p className="pt-save-all">
      <button
        type="button"
        className="secondary small"
        disabled={left === 0}
        onClick={() => {
          const n = saveWords(ids);
          showToast(n ? (n === 1 ? t["sw.allToastOne"] : fill(t["sw.allToastMany"], { n })) : t["sw.allAlready"]);
        }}
      >
        {left === 0 ? t["sw.allDone"] : fill(t["sw.all"], { n: ids.length })}
      </button>
    </p>
  );
}
