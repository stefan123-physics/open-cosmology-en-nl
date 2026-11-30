"use client";
import { useEffect, useRef, useState } from "react";
import { singleKeysOn } from "@/lib/reading-options";
import { useLang, useT } from "@/lib/i18n/use-lang";
import type { DictKey } from "@/lib/i18n/en";

/** The keys and what they do (the text from lib/i18n, in the page's language). */
const SHORTCUTS: [string, DictKey][] = [
  ["?", "sc.help"],
  ["/  or  Ctrl K (⌘ K)", "sc.search"],
  ["n", "sc.next"],
  ["p", "sc.prev"],
  ["j  /  k", "sc.section"],
  ["w  /  Shift W", "sc.word"],
  ["Alt +  /  Alt −", "sc.size"],
  ["Alt 0", "sc.normal"],
  ["Esc", "sc.esc"],
  ["Tab  /  Shift Tab", "sc.tab"],
];

/** The glossary marks that are shown as marked (the reading option decides, through CSS) and on screen. */
function visibleTerms(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>("#article-body a.term")].filter(
    (el) => el.getClientRects().length > 0 && getComputedStyle(el).pointerEvents !== "none"
  );
}

/** Moves focus to the next (1) or previous (-1) marked word in reading order; false when there is none. */
function moveToTerm(dir: 1 | -1): boolean {
  const marks = visibleTerms();
  if (!marks.length) return false;
  const active = document.activeElement;
  let i: number;
  if (active && active !== document.body && active !== document.documentElement) {
    // After (or before) whatever has focus now, a word or any other control.
    const after = (m: HTMLElement) => !!(active.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING) && !active.contains(m);
    i = dir === 1 ? marks.findIndex((m) => after(m)) : marks.findLastIndex((m) => m !== active && !after(m) && !m.contains(active));
  } else {
    // Nothing focused: start from what is on screen.
    i = dir === 1 ? marks.findIndex((m) => m.getBoundingClientRect().top >= 0) : marks.findLastIndex((m) => m.getBoundingClientRect().bottom <= window.innerHeight);
  }
  const target = marks[i];
  if (!target) return false;
  target.focus({ preventScroll: true });
  // Centred, so the slim bar at the top never covers it (WCAG 2.4.11).
  target.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
  return true;
}

/** Global keyboard shortcuts ("n"/"p" for next/previous lesson) and a "?" help panel. */
export function Shortcuts() {
  const t = useT();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t?.closest?.("input, textarea, select, [contenteditable]") || e.ctrlKey || e.metaKey || e.altKey) return;
      // Single-key shortcuts can be switched off in Reading options (WCAG 2.1.4); Escape always works.
      if (e.key !== "Escape" && !singleKeysOn()) return;
      if (e.key === "?") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      } else if (e.key.toLowerCase() === "w") {
        // Next / previous marked glossary word (docs/GLOSSARY-PLAN.md §9); the marks are not in the Tab order.
        if (moveToTerm(e.shiftKey ? -1 : 1)) e.preventDefault();
      } else if (e.key.toLowerCase() === "n" || e.key.toLowerCase() === "p") {
        // Next / previous lesson; quietly nothing on pages without one (and never while typing, see above).
        const link = document.querySelector<HTMLAnchorElement>(e.key.toLowerCase() === "n" ? "a.pn-next" : "a.pn-prev");
        if (link) {
          e.preventDefault();
          link.click();
        }
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-shortcuts", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-shortcuts", onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) closeBtn.current?.focus();
  }, [open]);

  if (!open) return null;
  return (
    <div className="search-overlay" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="search-panel shortcuts-panel" role="dialog" aria-modal="true" aria-labelledby="shortcuts-title" data-noread>
        <div className="ro-head">
          <h2 id="shortcuts-title">{t["sc.title"]}</h2>
          <button ref={closeBtn} type="button" className="secondary small" onClick={() => setOpen(false)}>
            {t["ro.close"]}
          </button>
        </div>
        {/* Scrolls on its own when the list is taller than the window; focusable so arrow keys can scroll it. */}
        <div className="shortcuts-body" tabIndex={0} role="region" aria-label={t["sc.list"]}>
        <table className="shortcuts-table">
          <tbody>
            {SHORTCUTS.map(([k, v]) => (
              <tr key={k}>
                <th scope="row">
                  <kbd>{lang === "nl" ? k.replace(" or ", " of ") : k}</kbd>
                </th>
                <td>{t[v]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted small">
          {t["sc.noteBefore"]} (<kbd>?</kbd> <kbd>/</kbd> <kbd>n</kbd> <kbd>p</kbd> <kbd>j</kbd> <kbd>k</kbd> <kbd>w</kbd>) {t["sc.noteAfter"]}
        </p>
        </div>
      </div>
    </div>
  );
}

/** Footer button that opens the shortcuts panel. */
export function ShortcutsButton() {
  const t = useT();
  return (
    <button type="button" className="linklike" onClick={() => window.dispatchEvent(new Event("open-shortcuts"))}>
      {t["sc.button"]}
    </button>
  );
}
