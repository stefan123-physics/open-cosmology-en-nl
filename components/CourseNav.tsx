import Link from "@/components/ui/Link";
import type { Course, Site } from "@/lib/content";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { CollapseOnMobile } from "./CollapseOnMobile";
import { dictionary, fill, localUnit, localYearName } from "@/lib/i18n/dict";
import { ProgressTick } from "./progress/ProgressTick";
import { localPage } from "@/lib/content-nl";
import { localCourse } from "@/lib/course-nl";

/** Sidebar generated from the content folder: every page in the course, grouped by lecture. */
export function CourseNav({ site, course: english, current, lang = "en" }: { site: Site; course: Course; current?: string; lang?: Lang }) {
  // Course texts in the page's language (lib/course-nl.ts). The nav may sit inside an untranslated (lang="en") lesson,
  // so on a Dutch page every course text names its language.
  const course = localCourse(english, lang);
  const href = (h: string) => localHref(h, lang);
  const groups = new Map<number, typeof course.pages>();
  for (const p of course.pages) groups.set(p.lecture, [...(groups.get(p.lecture) ?? []), p]);
  const year = site.years.find((y) => y.number === course.year);
  const t = dictionary(lang);
  // On a Dutch page the unit word is Dutch ("Hoofdstuk 1").
  const unitWord = lang === "en" ? course.unit : localUnit(course.unit, lang).replace(/^./, (c) => c.toUpperCase());
  const mark = (l: Lang | undefined) => (lang === "en" ? undefined : (l ?? "en"));
  return (
    <nav className="course-nav" aria-label={fill(t["cnav.label"], { course: course.id })}>
      <details data-collapse-mobile>
        <summary>
          <span className="cn-course">{course.ocwNumber}</span> <span lang={mark(course.textLang.title)}>{course.title}</span>{" "}
          <span className="cn-mobile-label">· {fill(t["cnav.count"], { n: course.pages.length })}</span>
        </summary>
        <ol>
          {[...groups.entries()].map(([lecture, pages]) => {
            const entry = course.syllabus.find((s) => s.lecture === lecture);
            return (
              <li key={lecture}>
                <div className="cn-lecture">
                  {unitWord} {lecture}
                  {entry && (
                    <>
                      : <span lang={mark(course.textLang.syllabus.get(entry.lecture))}>{entry.title}</span>
                    </>
                  )}
                </div>
                <ul>
                  {pages.map((p) => {
                    // On a Dutch page, a translated lesson shows its Dutch title; an untranslated one keeps the English.
                    const local = lang === "en" ? null : localPage(site, p, lang);
                    const title = local?.translated ? local.page.title : p.title;
                    return (
                      <li key={p.slug}>
                        <Link
                          href={href(p.href)}
                          aria-current={p.slug === current ? "page" : undefined}
                          lang={local ? local.lang : undefined}
                        >
                          {title}
                          <ProgressTick slug={p.slug} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ol>
        <Link className="cn-index" href={href(course.href)}>
          {t["cnav.overview"]}
        </Link>
      </details>
      <CollapseOnMobile />
      {year && (
        <div className="cn-year">
          <div className="cn-year-title">{localYearName(year.number, lang)}</div>
          <ul>
            {year.courses.map((y) => localCourse(y, lang)).map((c) => (
              <li key={c.id}>
                <Link href={href(c.href)} aria-current={c.id === course.id ? "true" : undefined}>
                  {c.ocwNumber} <span lang={mark(c.textLang.title)}>{c.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
