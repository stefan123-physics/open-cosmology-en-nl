"use client";
import { toggleWord, useSavedWords } from "@/lib/saved-words";
import { showToast } from "@/components/ui/Toast";
import { useT } from "@/lib/i18n/use-lang";
import { fill } from "@/lib/i18n/dict";

/**
 * The ☆ / ★ toggle that saves a glossary word to "My words" (lib/saved-words.ts). `compact` shows only the star
 * (lists); otherwise the star and "Save to my words" / "Saved to my words".
 */
export function SaveWord({ id, term, compact = false, className = "" }: { id: string; term: string; compact?: boolean; className?: string }) {
  const saved = useSavedWords().some((w) => w.id === id);
  const t = useT();
  return (
    <button
      type="button"
      className={`save-word ${compact ? "save-word-compact" : ""} ${saved ? "on" : ""} ${className}`.trim()}
      aria-pressed={saved}
      aria-label={compact ? fill(t["sw.label"], { term }) : undefined}
      title={saved ? t["sw.titleOn"] : t["sw.titleOff"]}
      data-noread
      onClick={() => {
        const now = toggleWord(id);
        showToast(fill(now ? t["sw.toastOn"] : t["sw.toastOff"], { term }));
      }}
    >
      <span aria-hidden="true" className="save-word-star">
        {saved ? "★" : "☆"}
      </span>
      {!compact && <span>{saved ? t["sw.on"] : t["sw.off"]}</span>}
    </button>
  );
}
