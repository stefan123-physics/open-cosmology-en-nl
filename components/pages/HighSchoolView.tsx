import Link from "@/components/ui/Link";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { getDutch } from "@/lib/content-nl";
import { langMark, localCourse } from "@/lib/course-nl";
import { dictionary, fill } from "@/lib/i18n/dict";
import { getSite, HIGHSCHOOL_YEAR, isLesson, orderedPages, yearHref } from "@/lib/content";
import { ContinueCard } from "@/components/progress/ContinueCard";
import { pathSets } from "@/lib/path-sets";
import { ProgressTick } from "@/components/progress/ProgressTick";
import { HeroImage } from "@/components/HeroImage";

/** The page's title and description in one language (metadata of app/highschool and app/nl/highschool). */
export const highSchoolTitle = (lang: Lang = "en") => dictionary(lang)["hs.metaTitle"];
export const highSchoolDescription = (lang: Lang = "en") => dictionary(lang)["hs.metaDescription"];

/** The High School (year 0): nine blocks before Year I, with their lesson lists (docs/HIGHSCHOOL-PLAN.md §4).
 *  In one language: app/highschool/page.tsx passes "en", app/nl/highschool/page.tsx "nl" (docs/DUTCH-PLAN.md §3.1a). */
export function HighSchoolView({ lang }: { lang: Lang }) {
  const href = (h: string) => localHref(h, lang);
  const site = getSite();
  const dutch = lang === "nl" ? getDutch(site) : null;
  const year = site.years.find((y) => y.number === HIGHSCHOOL_YEAR);
  const blocks = year?.courses ?? [];
  const ordered = orderedPages(site).filter((p) => p.yearNumber === HIGHSCHOOL_YEAR);
  const first = ordered.find(isLesson);
  const lessonCount = blocks.reduce((n, c) => n + c.syllabus.length, 0);
  const written = ordered.filter(isLesson).length;
  const t = dictionary(lang);
  // The blocks' texts (titles, descriptions, lesson lists) in the page's language (lib/course-nl.ts); an English one on
  // /nl is marked so.
  const mark = (l: Lang) => langMark(lang, l);

  return (
    <div className="home">
      <nav className="breadcrumbs" aria-label={t["lesson.breadcrumb"]}>
        <Link href={href("/courses")}>{t["nav.programme"]}</Link> › <span>{t["year.highSchool"]}</span>
      </nav>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">{t["hs.eyebrow"]}</p>
          <h1>{t["hs.title"]}</h1>
          <p className="lead">{t["hs.lead"]}</p>
          <div className="hero-cta">
            {first ? (
              <Link href={href(first.href)} className="button">
                {t["hs.startBlock0"]}
              </Link>
            ) : (
              <a href="#blocks" className="button">
                {t["hs.seeBlocks"]}
              </a>
            )}
            <Link href={href(yearHref(1))} className="button secondary">
              {t["hs.alreadyKnow"]}
            </Link>
          </div>
        </div>
        <HeroImage
          name="star-field"
          alt={t["hs.heroAlt"]}
          title="A slice of Sagittarius"
          source="https://esahubble.org/images/potw1703a/"
          credit="ESA/Hubble & NASA"
        />
      </section>

      {ordered.length > 0 && (
        <ContinueCard
          pages={ordered.filter(isLesson).map((p) => ({ slug: p.slug, title: dutch?.bySlug.get(p.slug)?.fm.title ?? p.title, href: href(p.href), course: p.course, prerequisites: p.prerequisites.filter((s) => site.pageBySlug.has(s)) }))}
          sets={pathSets(site, ordered).map((s) => ({ ...s, href: href(s.href) }))}
        />
      )}

      <section id="blocks" className="home-section">
        <h2>{t["hs.nineBlocks"]}</h2>
        <p className="muted">
          {fill(t["hs.inOrder"], { n: lessonCount })}
          {written === 0 ? t["hs.beingWritten"] : written < lessonCount ? fill(t["hs.writtenSoFar"], { n: written }) : null}
          {t["hs.eachLesson"]}
        </p>
        <ol className="block-list">
          {blocks.map((block) => localCourse(block, lang)).map((c) => (
            <li key={c.id} className="block-card" id={`block-${c.block}`}>
              <h3>
                <Link href={href(c.href)}>
                  <span className="block-num">{c.ocwNumber}</span> <span lang={mark(c.textLang.title)}>{c.title}</span>
                </Link>
              </h3>
              <p className="block-desc" lang={mark(c.textLang.description)}>{c.description}</p>
              <ol className="block-lessons">
                {c.syllabus.map((s, i) => {
                  const page = c.pages.find((p) => isLesson(p) && p.lecture === s.lecture);
                  const nlTitle = page && dutch?.bySlug.get(page.slug)?.fm.title;
                  // Found by the English title, whatever the language shown.
                  const towards = blocks.find((b) => b.id === c.id)!.syllabus[i].title.startsWith("Towards the universe");
                  return (
                    <li key={s.lecture} className={towards ? "towards" : undefined}>
                      <span className="sec-num">
                        {c.block}.{s.lecture}
                      </span>
                      {page ? (
                        <span>
                          <Link href={href(page.href)} lang={nlTitle ? undefined : mark("en")}>
                            {nlTitle ?? page.title}
                          </Link>
                          <ProgressTick slug={page.slug} />
                        </span>
                      ) : (
                        <span className="unwritten-title">
                          <span lang={mark(c.textLang.syllabus.get(s.lecture) ?? "en")}>{s.title}</span> <span className="muted small">{t["hs.coming"]}</span>
                        </span>
                      )}
                    </li>
                  );
                })}
                {c.pages
                  .filter((p) => !isLesson(p))
                  .map((p) => (
                    <li key={p.slug} className="practice">
                      <span className="sec-num">{c.block}.P</span>
                      <span>
                        <Link href={href(p.href)}>{fill(t["hs.practiceSet"], { title: dutch?.bySlug.get(p.slug)?.fm.title ?? p.title })}</Link>
                        <ProgressTick slug={p.slug} label="done" />
                      </span>
                    </li>
                  ))}
              </ol>
            </li>
          ))}
        </ol>
      </section>

      <section className="home-section uni-cta" aria-labelledby="uni-cta-h">
        <h2 id="uni-cta-h">{t["hs.ready"]}</h2>
        <p className="muted">
          {t["hs.readyText"]}
        </p>
        <p className="uni-cta-link">
          <Link href={href(yearHref(1))} className="button">
            {t["hs.goYear1"]}
          </Link>
        </p>
      </section>
    </div>
  );
}
