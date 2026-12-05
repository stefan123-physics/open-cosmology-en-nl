import Link from "@/components/ui/Link";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { getSite, HIGHSCHOOL_YEAR, isLesson, yearHref, type Course } from "@/lib/content";
import { dictionary, fill, localYearName } from "@/lib/i18n/dict";
import type { DictKey } from "@/lib/i18n/en";
import { CourseProgress } from "@/components/progress/ProgressTick";
import { getDutch } from "@/lib/content-nl";
import { langMark, localCourse, localYear } from "@/lib/course-nl";

const lessonsOf = (c: Course) => c.pages.filter(isLesson);
const setsOf = (c: Course) => c.pages.length - lessonsOf(c).length;


/** The page in one language: app/courses/page.tsx passes "en", app/nl/courses/page.tsx passes "nl" (docs/DUTCH-PLAN.md §3.1a). */
export function ProgrammeView({ lang }: { lang: Lang }) {
  const href = (h: string) => localHref(h, lang);
  const site = getSite();
  const t = dictionary(lang);
  // Year and course texts in the page's language (lib/course-nl.ts); an English one on /nl is marked so.
  const mark = (l: Lang) => langMark(lang, l);
  const dutch = lang === "nl" ? getDutch(site) : null;
  const unitsWord = (u: string) => (`units.${u}` in t ? t[`units.${u}` as DictKey] : `${u.toLowerCase()}s`);
  const [leadBefore, leadAfter] = t["prog.lead"].split("{link}");
  return (
    <div className="page-narrow">
      <header>
        <p className="eyebrow">{t["prog.eyebrow"]}</p>
        <h1>{t["prog.title"]}</h1>
        <p className="lead">
          {leadBefore}
          <Link href={href(yearHref(HIGHSCHOOL_YEAR))}>{t["year.highSchool"]}</Link>
          {leadAfter}
        </p>
      </header>
      <ol className="year-list">
        {site.years.map((year) => localYear(year, lang)).map((y) => (
          <li key={y.number} className="year" id={`year-${y.number}`}>
            <h2>
              <span className="year-num">{localYearName(y.number, lang)}</span> <span lang={mark(y.textLang.title)}>{y.title}</span>
            </h2>
            <p className="muted" lang={mark(y.textLang.description)}>{y.description}</p>
            {y.number === HIGHSCHOOL_YEAR && (
              <p>
                <Link href={href(yearHref(y.number))}>{t["prog.hsLink"]}</Link>
              </p>
            )}
            <div className="course-grid">
              {y.courses.map((course) => localCourse(course, lang)).map((c) => (
                <Link key={c.id} href={href(c.href)} className={`course-card ${c.role}`}>
                  <span className="cc-num">{c.ocwNumber}</span>
                  <span className="cc-title" lang={mark(c.textLang.title)}>{c.title}</span>
                  {c.level === "graduate" && <span className="cc-level">{t["prog.graduate"]}</span>}
                  <span className="cc-meta">
                    {lessonsOf(c).length === 1 ? t["prog.pageOne"] : fill(t["prog.pages"], { n: lessonsOf(c).length })}
                    {setsOf(c) > 0 && (setsOf(c) === 1 ? t["prog.setOne"] : fill(t["prog.sets"], { n: setsOf(c) }))}
                    {fill(t[c.kind === "highschool" ? "prog.planned" : c.kind === "textbook" ? "prog.inBook" : "prog.atMit"], { n: c.syllabus.length, units: unitsWord(c.unit) })}
                  </span>
                  <CourseProgress slugs={lessonsOf(c).map((p) => p.slug)} />
                  {c.pages.length > 0 && (
                    <span className="cc-first">
                      {(() => {
                        // A lesson's Dutch title where it has one, else its English title, marked so.
                        const nlTitle = dutch?.bySlug.get(c.pages[0].slug)?.fm.title;
                        const [before, after] = t["prog.start"].split("{title}");
                        return (
                          <>
                            {before}
                            <span lang={nlTitle ? undefined : mark("en")}>{nlTitle ?? c.pages[0].title}</span>
                            {after}
                          </>
                        );
                      })()}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
