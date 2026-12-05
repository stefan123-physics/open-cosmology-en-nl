import Link from "@/components/ui/Link";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { getDutch } from "@/lib/content-nl";
import { langMark, localCourse, localYear } from "@/lib/course-nl";
import { DutchSuggestion } from "@/components/DutchSuggestion";
import { getSite, HIGHSCHOOL_YEAR, isLesson, orderedPages, yearHref } from "@/lib/content";
import { LinkBar } from "@/components/LinkBar";
import { HeroImage } from "@/components/HeroImage";
import { ContinueCard } from "@/components/progress/ContinueCard";
import { pathSets } from "@/lib/path-sets";
import { dictionary, fill, localYearName } from "@/lib/i18n/dict";
import type { DictKey } from "@/lib/i18n/en";

/** The page in one language: app/page.tsx passes "en", app/nl/page.tsx passes "nl" (docs/DUTCH-PLAN.md §3.1a). */
export function HomeView({ lang }: { lang: Lang }) {
  const href = (h: string) => localHref(h, lang);
  const t = dictionary(lang);
  // The page's own texts follow the language; course and year texts are Dutch where translated (lib/course-nl.ts),
  // and an English one on /nl is marked so.
  const mark = (l: Lang) => langMark(lang, l);
  const unitsWord = (u: string) => (`units.${u}` in t ? t[`units.${u}` as DictKey] : `${u.toLowerCase()}s`);
  const site = getSite();
  const dutch = lang === "nl" ? getDutch(site) : null;
  const cosmologyCourses = site.courses.filter((c) => c.role === "cosmology").map((c) => localCourse(c, lang));
  /** A lesson's title in the page's language where it has one; `lang` set where it differs. */
  const pageTitle = (p: { slug: string; title: string }) => {
    const nl = dutch?.bySlug.get(p.slug)?.fm.title;
    return { title: nl ?? p.title, lang: nl ? undefined : mark("en") };
  };
  // "The Early Universe": the 8.286 course title, in the page's language where translated.
  const early = site.courseById.get("8.286");
  const earlyLocal = early ? localCourse(early, lang) : undefined;
  // One card per theme title: a later course's theme with a title already shown (8.902's
  // "Structure formation" after 8.286's) would repeat the same pages.
  const seenTitles = new Set<string>();
  const themes = cosmologyCourses
    .flatMap((c) => c.themes.map((t, i) => ({ course: c, theme: t, themeLang: c.textLang.themes[i], key: site.courseById.get(c.id)!.themes[i].title })))
    // Compared by the English title, so a translation cannot change which cards are shown.
    .filter(({ key }) => !seenTitles.has(key) && seenTitles.add(key));
  const first = orderedPages(site).find((p) => p.yearNumber >= 1);
  const highSchool = site.years.find((y) => y.number === HIGHSCHOOL_YEAR);
  const yearsBack = [...site.years].reverse();

  return (
    <div className="home">
      {lang === "en" && <DutchSuggestion />}
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">{t["home.eyebrow"]}</p>
          <h1>{t["home.title"]}</h1>
          <p className="lead">{t["home.lead"]}</p>
          <div className="hero-cta">
            <a href="#cosmology" className="button">
              {t["home.explore"]}
            </a>
            {first && (
              <Link href={href(first.href)} className="button secondary">
                {t["home.beginYear1"]}
              </Link>
            )}
          </div>
        </div>
        <HeroImage
          name="deep-field"
          alt={t["home.heroAlt"]}
          title="The Hubble eXtreme Deep Field"
          source="https://esahubble.org/images/heic1214a/"
          credit="NASA, ESA, G. Illingworth, D. Magee, and P. Oesch (University of California, Santa Cruz), R. Bouwens (Leiden University), and the HUDF09 Team"
        />
      </section>

      {highSchool && (
        <section className="home-section home-highschool" aria-label={t["year.highSchool"]}>
          <LinkBar
            href={href(yearHref(HIGHSCHOOL_YEAR))}
            kicker={t["home.newToPhysics"]}
            title={t["course.startHs"]}
            sub={t["home.startHsSub"]}
          />
        </section>
      )}

      <ContinueCard
        pages={orderedPages(site).filter(isLesson).map((p) => ({ slug: p.slug, title: dutch?.bySlug.get(p.slug)?.fm.title ?? p.title, href: href(p.href), course: p.course, prerequisites: p.prerequisites.filter((s) => site.pageBySlug.has(s)) }))}
        sets={pathSets(site, orderedPages(site)).map((s) => ({ ...s, href: href(s.href) }))}
      />

      <section id="cosmology" className="home-section">
        <h2>{t["home.destination"]}</h2>
        <p className="muted">
          {(() => {
            const [before, after] = t["home.destinationNote"].split("{course}");
            return (
              <>
                {before}
                <em lang={earlyLocal ? mark(earlyLocal.textLang.title) : mark("en")}>{earlyLocal?.title ?? "The Early Universe"}</em>
                {after}
              </>
            );
          })()}
        </p>
        <div className="theme-grid">
          {themes.map(({ course, theme, themeLang }) => {
            const pages = [
              ...course.pages.filter((p) => theme.lectures.includes(p.lecture)),
              ...theme.pages.map((s) => site.pageBySlug.get(s)).filter((p) => p !== undefined),
            ];
            const lectures = course.syllabus.filter((s) => theme.lectures.includes(s.lecture));
            // A theme whose pages all come from other courses (8.286 "Dark matter") links to the
            // course most of its pages come from, not to its own course.
            let target = course as ReturnType<typeof localCourse>;
            if (lectures.length === 0 && pages.length > 0 && pages.every((p) => p.course !== course.id)) {
              const counts = new Map<string, number>();
              for (const p of pages) counts.set(p.course, (counts.get(p.course) ?? 0) + 1);
              const top = [...counts.entries()].reduce((a, b) => (b[1] > a[1] ? b : a))[0];
              const other = site.courseById.get(top);
              target = other ? localCourse(other, lang) : course;
            }
            const targetName = target.kind === "textbook" ? target.title : target.id;
            return (
              <div key={course.id + theme.title} className="theme-card cosmology">
                <h3 lang={mark(themeLang.title)}>{theme.title}</h3>
                <p lang={mark(themeLang.blurb)}>{theme.blurb}</p>
                {pages.length > 0 ? (
                  <ul>
                    {pages.slice(0, 4).map((p) => (
                      <li key={p.slug}>
                        <Link href={href(p.href)} lang={pageTitle(p).lang}>
                          {pageTitle(p).title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted small">
                    {lectures.length > 0
                      ? fill(t["home.pagesComingLectures"], { course: course.id, units: unitsWord(course.unit), list: lectures.map((l) => l.lecture).join(", ") })
                      : t["home.pagesComing"]}
                  </p>
                )}
                <Link className="small" href={href(target.href)}>
                  {(() => {
                    const [before, after] = t["home.overview"].split("{name}");
                    return (
                      <>
                        {before}
                        <span lang={target.kind === "textbook" ? mark(target.textLang.title) : undefined}>{targetName}</span>
                        {after}
                      </>
                    );
                  })()}
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="home-section">
        <h2>{t["home.backwards"]}</h2>
        <p className="muted">
          {t["home.backwardsNote"]}
        </p>
        <ol className="path-back">
          {yearsBack.map((year) => localYear(year, lang)).map((y) => {
            const courses = y.courses.map((c) => localCourse(c, lang));
            const needs = courses.filter((c) => c.cosmologyNeeds);
            return (
            <li key={y.number} className={`path-year y${y.number}`}>
              <div className="py-label">
                <span className="year-num">{localYearName(y.number, lang)}</span>
                <strong lang={mark(y.textLang.title)}>{y.title}</strong>
              </div>
              <div className="py-courses">
                {courses.map((c) => (
                  <Link key={c.id} href={href(c.href)} className={`chip ${c.role}`}>
                    {c.ocwNumber} <span lang={mark(c.textLang.title)}>{c.title}</span>
                    {c.pages.length > 0 && <span className="chip-count">{c.pages.length}</span>}
                  </Link>
                ))}
              </div>
              {needs.length > 0 && (
                <p className="py-needs muted small">
                  {needs.map((c, i) => (
                    <span key={c.id} lang={mark(c.textLang.cosmologyNeeds)}>
                      {i > 0 && " "}
                      {c.cosmologyNeeds}
                    </span>
                  ))}
                </p>
              )}
            </li>
            );
          })}
        </ol>
      </section>

      <section className="home-section how">
        <h2>{t["home.how"]}</h2>
        <ul className="feature-list">
          {([1, 2, 3, 4, 5] as const).map((n) => (
            <li key={n}>
              <strong>{t[`home.f${n}Title`]}</strong> {t[`home.f${n}`]}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
