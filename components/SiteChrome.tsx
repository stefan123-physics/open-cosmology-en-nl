"use client";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { Crest } from "./Crest";
import { ShortcutsButton } from "./a11y/Shortcuts";
import { langOfPath, localHref } from "@/lib/i18n/lang";
import { AUTHOR_URL, SocialIcons } from "@/components/SocialIcons";
import { dictionary, localYearName } from "@/lib/i18n/dict";
import { BUILD_VERSION } from "@/lib/offline";

/**
 * The parts of the root layout around every page (skip link, top band, footer) in the page's language
 * (docs/DUTCH-PLAN.md §3.1a, point 4). Client components, because the root layout does not re-render when the reader
 * moves between an English and a Dutch page; the language comes from the address, so it is right in the
 * prerendered HTML too.
 */
function usePageLang() {
  const lang = langOfPath(usePathname() ?? "/");
  return { lang, t: dictionary(lang), here: (href: string) => (href.startsWith("/wonder") ? href : localHref(href, lang)) };
}

export function SiteTopBand() {
  const { t, here } = usePageLang();
  return (
    <>
      <a className="skip" href="#main">
        {t["skip.content"]}
      </a>
      <div className="top-band">
        <span>
          <Link className="top-band-beta" href={here("/about#review")} title={t["band.betaTitle"]}>
            {t["band.beta"]}
          </Link>
        </span>
        <span>{t["band.free"]}</span>
        <span className="hide-sm">{t["band.rewritten"]}</span>
        <span>CC BY-NC-SA 4.0</span>
      </div>
    </>
  );
}

/** `title`: the year's title from its _year.json, `titleNl` its Dutch version where translated (lib/course-nl.ts);
 *  `href`: its English address. */
export type FooterYear = { number: number; title: string; titleNl?: string; href: string };

export function SiteFooter({ years }: { years: FooterYear[] }) {
  const { lang, t, here } = usePageLang();
  const enLang = lang === "en" ? undefined : "en";
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col footer-about">
          <div className="footer-brand">
            <Crest size={34} />
            <span>Open Cosmology</span>
          </div>
          <p>{t["footer.about"]}</p>
          <p>
            {t["footer.madeBy"]}{" "}
            <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer">
              Stefan
            </a>
          </p>
          <SocialIcons lang={lang} />
        </div>
        <div className="footer-col">
          <h2>{t["footer.programme"]}</h2>
          <ul>
            {years.map((y) => (
              <li key={y.number}>
                <Link href={here(y.href)}>
                  {localYearName(y.number, lang)} ·{" "}
                  <span lang={lang === "nl" && y.titleNl ? undefined : enLang}>{lang === "nl" && y.titleNl ? y.titleNl : y.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h2>{t["footer.information"]}</h2>
          <ul>
            <li>
              <Link href={here("/about")}>{t["footer.aboutProgramme"]}</Link>
            </li>
            <li>
              <Link href={here("/symbols")}>{t["footer.symbols"]}</Link>
            </li>
            <li>
              <Link href={here("/glossary")}>{t["footer.glossary"]}</Link>
            </li>
            <li>
              <Link href={here("/people")}>{t["footer.people"]}</Link>
            </li>
            <li>
              <Link href="/wonder">{t["footer.wonder"]}</Link>
            </li>
            <li>
              <Link href={here("/about#sources")}>{t["footer.sources"]}</Link>
            </li>
            <li>
              <Link href={here("/about#licence")}>{t["footer.licence"]}</Link>
            </li>
            <li>
              <Link href={here("/privacy")}>{t["footer.privacy"]}</Link>
            </li>
            <li>
              <Link href={here("/accessibility")}>{t["footer.accessibility"]}</Link>
            </li>
            <li>
              <ShortcutsButton />
            </li>
            <li>
              <a href="https://ocw.mit.edu">MIT OpenCourseWare</a>
            </li>
          </ul>
        </div>
      </div>
      <p className="footer-colophon">
        {t["footer.colophonBefore"]} <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>
        {t["footer.colophonMiddle"]} <a href="https://ocw.mit.edu">MIT OpenCourseWare</a>
        {t["footer.colophonAfter"]}
      </p>
      <p className="footer-beta">
        {t["footer.beta"]} <Link href={here("/about#review")}>{t["footer.betaLink"]}</Link>
      </p>
      {/* The version this page was built from (next.config.ts): the root layout does not re-render on client
          navigation, so it is also the version of the code this tab or installed app is running. */}
      <p className="footer-version">
        {BUILD_VERSION.startsWith("local-") ? (
          t["footer.versionLocal"]
        ) : (
          <>
            {t["footer.version"]}{" "}
            <a href={`https://github.com/stefan123-physics/open-cosmology-en-nl/commit/${BUILD_VERSION}`}>
              <code>{BUILD_VERSION.slice(0, 7)}</code>
            </a>
          </>
        )}
      </p>
    </footer>
  );
}
