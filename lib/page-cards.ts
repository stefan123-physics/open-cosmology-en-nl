import type { Page } from "./content";
import { cardId } from "./flashcards";
import { renderInlineTex } from "./tex";

/** A page's flashcards (from its frontmatter, or derived from its quiz), rendered to HTML, each with a stable id. */
export function pageCards(page: Page, dutch?: { english: Page }): { id: string; front: string; back: string }[] {
  const raw = rawCards(page);
  // A Dutch card keeps the id of the English card in its place (docs/DUTCH-PLAN.md §3.9): the reader's schedule is
  // shared between the languages. Its maths is drawn with decimal commas.
  const ids = (dutch ? rawCards(dutch.english) : raw).map((c) => cardId(page.slug, c.key));
  const opts = { dutch: !!dutch };
  return raw.map((c, i) => ({ id: ids[i], front: renderInlineTex(c.front, opts), back: renderInlineTex(c.back, opts) }));
}

/** `key` is what the card id is made from: the old front text when a front was changed (`key:` in the frontmatter), else the front. */
function rawCards(page: Page): { front: string; back: string; key: string }[] {
  return (
    page.flashcards?.map((c) => ({ ...c, key: c.key ?? c.front })) ??
    page.quiz.map((q) => ({
      front: q.question,
      key: q.key ?? q.question,
      // "Answer. Explanation" (no full stop added if the answer already ends with one).
      back: q.choices[q.answer] + (q.explanation ? (/[.!?]$/.test(q.choices[q.answer].trim()) ? " " : ". ") + q.explanation : ""),
    }))
  );
}
