"use client";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Crest } from "./Crest";
import { LanguageButton } from "./LanguageButton";
import { englishPath, langOfPath, localHref } from "@/lib/i18n/lang";
import { dictionary, localYearName } from "@/lib/i18n/dict";
import type { DictKey } from "@/lib/i18n/en";

/**
 * The site header: masthead (brand + tools), the main navigation row, and on phones (≤ 700px) a one-row header
 * with a menu button that opens a full-height, scrollable menu holding the four tools and every link.
 *
 * The tools (reading options, search, read-aloud, theme) exist once: in the masthead on wider screens, at the top
 * of the menu on phones. Two copies would mean two search shortcuts and two reading-option panels.
 */

/** `short`: the year's one-line subtitle, `shortNl` its Dutch version where translated (lib/course-nl.ts). `href`: the
 *  phone menu's target; `rowHref`: the link row's. Both are English addresses; the header puts them under /nl on Dutch
 *  pages. */
export type NavYear = { number: number; short: string; shortNl?: string; href: string; rowHref: string };
/** `id`: the tool's dictionary key ("tool.reading"), for its label in the phone menu. */
export type Tool = { id: DictKey; node: ReactNode };

const PHONE = "(max-width: 700px)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(PHONE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
/** True on phones. False on the server and in the first render, so hydration matches; CSS hides the masthead
 *  tools on phones until then, so nothing jumps. */
function useIsPhone() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(PHONE).matches, () => false);
}

type NavLink = { href: string; key: DictKey };
const ROW_BEFORE: NavLink[] = [
  { href: "/", key: "nav.home" },
  { href: "/courses", key: "nav.programme" },
];
const ROW_AFTER: NavLink[] = [
  { href: "/courses/8-286", key: "nav.cosmology" },
  { href: "/symbols", key: "nav.symbols" },
  { href: "/glossary", key: "nav.glossary" },
  { href: "/review", key: "nav.review" },
  { href: "/about", key: "nav.about" },
  { href: "/wonder", key: "nav.wonder" },
];
// The phone menu has no separate "Cosmology" item: Year IV is the cosmology course and links straight to it.
// Accessibility and People are in the phone menu and the footer; the desktop link row has no room left for them on one line.
const MENU_AFTER = [
  ...ROW_AFTER.filter((l) => l.href !== "/courses/8-286").flatMap((l) => (l.href === "/glossary" ? [l, { href: "/people", key: "nav.people" as DictKey }] : [l])),
  { href: "/accessibility", key: "nav.accessibility" as DictKey },
];

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, [tabindex]:not([tabindex="-1"])';

export function SiteHeader({ years, tools }: { years: NavYear[]; tools: Tool[] }) {
  const pathname = usePathname();
  // The page's language comes from its address (docs/DUTCH-PLAN.md §3.1a): links and labels follow it. /wonder has
  // no Dutch page (D13), so its link keeps the English address.
  const lang = langOfPath(pathname);
  const t = dictionary(lang);
  const here = (href: string) => (href === "/wonder" ? href : localHref(href, lang));
  const yearLabel = (n: number) => localYearName(n, lang);
  // The year's subtitle is English content; on a Dutch page it is marked as English for screen readers.
  const enLang = lang === "en" ? undefined : "en";
  const isPhone = useIsPhone();
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(0);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = useCallback((refocus: boolean) => {
    setOpen(false);
    if (refocus) toggle.current?.focus();
  }, []);

  // Close on navigation, and when the screen grows past phone width.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!isPhone) setOpen(false);
  }, [isPhone]);

  // The menu starts where the header ends (the header can grow with the text size); the page behind stays still.
  useLayoutEffect(() => {
    if (!open || !header.current) return;
    const measure = () => setTop(Math.max(0, Math.round(header.current!.getBoundingClientRect().bottom)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(header.current);
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    root.dataset.menuOpen = "true";
    return () => {
      ro.disconnect();
      root.style.overflow = before;
      delete root.dataset.menuOpen;
    };
  }, [open]);

  // Focus moves into the menu when it opens.
  useEffect(() => {
    if (open) panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
  }, [open]);

  // Escape closes (after any dialog opened from the menu has closed itself); Tab stays inside the menu and its button.
  useEffect(() => {
    if (!open) return;
    const dialogOpen = () => !!document.querySelector(".ro-panel, .search-overlay");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (dialogOpen()) return;
        close(true);
        return;
      }
      if (e.key !== "Tab" || dialogOpen() || !panel.current || !toggle.current) return;
      const items = [toggle.current, ...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null || el === toggle.current,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      // The search dialog and the reading options are rendered on <body>: a tap inside them is not "outside the menu".
      if ((t as Element).closest?.(".search-overlay, .ro-panel")) return;
      if (!panel.current?.contains(t) && !header.current?.contains(t)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  const current = (href: string) => (href === pathname ? ("page" as const) : undefined);
  // Release the menu's scroll lock at once, before the next page renders, so the page can scroll to the top
  // (some browsers, Safari in particular, ignore scrolling while the root has overflow: hidden).
  const onLink = () => {
    document.documentElement.style.overflow = "";
    setOpen(false);
  };

  return (
    <>
      <header className="masthead" ref={header}>
        <Link href={here("/")} className="brand" aria-label={t["brand.home"]}>
          <Crest />
          <span className="brand-words">
            <span className="brand-text">Open Cosmology</span>
            <span className="brand-motto">
              {englishPath(pathname).startsWith("/highschool") ? t["brand.mottoHighSchool"] : t["brand.motto"]}
            </span>
          </span>
        </Link>
        {!isPhone && (
          <div className="masthead-tools">
            {tools.map((tool) => (
              <span key={tool.id} className="tool-slot">
                {tool.node}
              </span>
            ))}
            {/* The language button sits with the tools: the link row is full in Dutch (docs/DUTCH-PLAN.md §3.2). */}
            <span className="tool-slot">
              <LanguageButton className="masthead-lang" />
            </span>
          </div>
        )}
        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={t["nav.menu"]}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X aria-hidden="true" focusable="false" strokeWidth={1.75} /> : <Menu aria-hidden="true" focusable="false" strokeWidth={1.75} />}
        </button>
      </header>

      <nav className="main-nav" aria-label={t["nav.main"]}>
        {/* Two groups: on wide screens they flow as one line (display: contents); on tablets each becomes its own
            centred row (the programme, then the extras), instead of a long line with two stray links below. */}
        <div className="nav-row">
          <span className="nav-group">
            {ROW_BEFORE.map((l) => (
              <Link key={l.href} href={here(l.href)} aria-current={current(here(l.href))}>
                {t[l.key]}
              </Link>
            ))}
            {years.map((y) => (
              <Link key={y.number} href={here(y.rowHref)} className="nav-year" aria-current={y.number === 0 ? current(here(y.rowHref)) : undefined}>
                {yearLabel(y.number)}
              </Link>
            ))}
          </span>
          <span className="nav-group">
            {ROW_AFTER.map((l) => (
              <Link key={l.href} href={here(l.href)} aria-current={current(here(l.href))} lang={l.href === "/wonder" ? enLang : undefined}>
                {t[l.key]}
              </Link>
            ))}
          </span>
        </div>
      </nav>

      {/* Not `hidden` when closed but invisible (CSS), so the search dialog, which lives here on phones, can still
          open from its keyboard shortcut with the menu closed. */}
      <div id="site-menu" ref={panel} className="site-menu" data-open={open ? "true" : "false"} style={{ top }}>
        {isPhone && (
          <div className="menu-tools">
            {tools.map((tool) => (
              <div key={tool.id} className="menu-tool">
                {tool.node}
                <span className="menu-tool-label" aria-hidden="true">
                  {t[tool.id]}
                </span>
              </div>
            ))}
          </div>
        )}
        <nav aria-label={t["nav.main"]}>
          <ul className="menu-list">
            {ROW_BEFORE.map((l) => (
              <li key={l.href}>
                <Link href={here(l.href)} className="menu-item" aria-current={current(here(l.href))} onClick={onLink}>
                  {t[l.key]}
                </Link>
              </li>
            ))}
            {years.map((y) => (
              <li key={y.number}>
                <Link href={here(y.href)} className="menu-item menu-year" aria-current={current(here(y.href))} onClick={onLink}>
                  <span>{yearLabel(y.number)}</span>
                  <span className="menu-sub" lang={lang === "nl" && y.shortNl ? undefined : enLang}>
                    {lang === "nl" && y.shortNl ? y.shortNl : y.short}
                  </span>
                </Link>
              </li>
            ))}
            {MENU_AFTER.map((l) => (
              <li key={l.href}>
                <Link href={here(l.href)} className="menu-item" aria-current={current(here(l.href))} onClick={onLink} lang={l.href === "/wonder" ? enLang : undefined}>
                  {t[l.key]}
                </Link>
              </li>
            ))}
            <li>
              <LanguageButton className="menu-item menu-lang" />
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
