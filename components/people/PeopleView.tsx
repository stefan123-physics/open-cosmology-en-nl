import Link from "@/components/ui/Link";
import { getSite } from "@/lib/content";
import { getDutch } from "@/lib/content-nl";
import { localHref, type Lang } from "@/lib/i18n/lang";
import { lessonsMentioning, lifespan, loadPeople, TOPICS, type Person, type Topic } from "@/lib/people";
import { normalizeSearch } from "@/lib/people-search";
import { PeopleFilter } from "@/components/people/PeopleFilter";

/**
 * /people and /nl/people (docs/PLAN.md §8, owner decisions 2026-12-10). Server-rendered only: no script, nothing
 * stored, and every portrait comes from this site (public/people/), so opening the page contacts no other host.
 * Living people are shown with their professional work and an initial, never a photo or a birth year.
 */
const TEXT = {
  en: {
    title: "People",
    lead: "The people behind the ideas in this programme, from Newton to the discovery of dark energy.",
    intro: (n: number) =>
      `Each card gives a short account of what the person found, written for this site, and the lessons that mention them. The list starts with ${n} people and will grow.`,
    eras: { early: "Before 1850", classic: "Born 1850 to 1899", modern: "Born in 1900 or later", living: "Scientists of today" },
    livingNote:
      "For present-day scientists we describe only their published, professional work. They are shown with an initial, not a photograph, and without dates or personal details.",
    request: { before: "If you are listed here and would like something corrected or removed, please ", link: "open an issue on GitHub", after: "; we will act on it." },
    mentioned: (n: number) => (n === 1 ? "Mentioned in 1 lesson" : `Mentioned in ${n} lessons`),
    notMentioned: "Not yet mentioned in a lesson.",
    photo: "Picture",
    source: "source",
    changes: "cropped and resized",
    keepsLicence: "this picture keeps its own licence",
    aboutTitle: "About the pictures",
    about: [
      "Every picture is public domain or under an open licence, which we checked on its own file page before using it; the credit and licence are given under each one. People for whom we found no such picture have an initial instead.",
      "The pictures are copies kept on this site, so opening this page does not contact Wikimedia or any other site. Nothing about your visit is stored.",
    ],
    biographies: "The texts are our own and are licensed with the rest of the site under CC BY-NC-SA 4.0. Dates were checked against Wikidata.",
    filter: {
      label: "Search people",
      placeholder: "A name, or what they found: Cepheids, dark matter…",
      topicsLabel: "Topics",
      all: "All",
      clear: "Clear",
      count: "{shown} of {total} people",
      none: "No one matches. Try another word or topic.",
    },
    topics: {
      expansion: "Expanding universe",
      "early-universe": "Big Bang and early universe",
      "dark-matter": "Dark matter",
      gravity: "Gravity and relativity",
      "stars-galaxies": "Stars and galaxies",
      "light-heat": "Light and heat",
      quantum: "Quantum physics",
    } satisfies Record<Topic, string>,
    topicsOf: "Topics",
  },
  nl: {
    title: "Mensen",
    lead: "De mensen achter de ideeën in dit programma, van Newton tot de ontdekking van donkere energie.",
    intro: (n: number) =>
      `Elke kaart vertelt kort wat iemand ontdekte, geschreven voor deze site, met de lessen waarin die persoon voorkomt. De lijst begint met ${n} mensen en wordt nog langer.`,
    eras: { early: "Vóór 1850", classic: "Geboren tussen 1850 en 1899", modern: "Geboren in 1900 of later", living: "Wetenschappers van nu" },
    livingNote:
      "Over wetenschappers van nu beschrijven we alleen hun gepubliceerde, professionele werk. Ze staan er met een initiaal, zonder foto en zonder jaartallen of persoonlijke gegevens.",
    request: { before: "Sta je hier zelf en wil je iets laten verbeteren of weghalen? ", link: "Meld het op GitHub", after: "; we passen het aan." },
    mentioned: (n: number) => (n === 1 ? "Komt voor in 1 les" : `Komt voor in ${n} lessen`),
    notMentioned: "Komt nog in geen enkele les voor.",
    photo: "Afbeelding",
    source: "bron",
    changes: "bijgesneden en verkleind",
    keepsLicence: "deze afbeelding houdt haar eigen licentie",
    aboutTitle: "Over de afbeeldingen",
    about: [
      "Elke afbeelding is publiek domein of valt onder een open licentie, die we op de eigen bestandspagina hebben gecontroleerd voordat we haar gebruikten; de naamsvermelding en licentie staan onder elke afbeelding. Wie we zo'n afbeelding niet vonden, heeft een initiaal.",
      "De afbeeldingen zijn kopieën op deze site, dus deze pagina openen maakt geen contact met Wikimedia of een andere site. Er wordt niets over je bezoek bewaard.",
    ],
    biographies: "De teksten zijn van onszelf en vallen met de rest van de site onder CC BY-NC-SA 4.0. De jaartallen zijn gecontroleerd met Wikidata.",
    filter: {
      label: "Zoek mensen",
      placeholder: "Een naam, of wat ze ontdekten: cepheïden, donkere materie…",
      topicsLabel: "Onderwerpen",
      all: "Alles",
      clear: "Wissen",
      count: "{shown} van {total} mensen",
      none: "Niemand gevonden. Probeer een ander woord of onderwerp.",
    },
    topics: {
      expansion: "Uitdijend heelal",
      "early-universe": "Oerknal en vroeg heelal",
      "dark-matter": "Donkere materie",
      gravity: "Zwaartekracht en relativiteit",
      "stars-galaxies": "Sterren en sterrenstelsels",
      "light-heat": "Licht en warmte",
      quantum: "Kwantumfysica",
    } satisfies Record<Topic, string>,
    topicsOf: "Onderwerpen",
  },
} as const;

type Era = keyof (typeof TEXT)["en"]["eras"];
const eraOf = (p: Person): Era => (p.living ? "living" : p.born! < 1850 ? "early" : p.born! < 1900 ? "classic" : "modern");

function Monogram({ name }: { name: string }) {
  const parts = name.split(" ");
  const initials = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return (
    <div className="person-monogram" aria-hidden="true">
      {initials}
    </div>
  );
}

/** How a listed person asks for a correction or removal (no form, no e-mail address collected here). */
function Request({ t }: { t: (typeof TEXT)[Lang] }) {
  return (
    <>
      {t.request.before}
      <a href="https://github.com/stefan123-physics/open-cosmology-en-nl/issues/new" rel="noopener">
        {t.request.link}
      </a>
      {t.request.after}
    </>
  );
}

export function PeopleView({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const site = getSite();
  const dutch = lang === "nl" ? getDutch(site) : undefined;
  const people = [...loadPeople()].sort((a, b) => (a.living === b.living ? (a.born ?? 0) - (b.born ?? 0) : a.living ? 1 : -1));
  const eras = (Object.keys(t.eras) as Era[]).map((era) => ({ era, list: people.filter((p) => eraOf(p) === era) })).filter((e) => e.list.length);

  return (
    <div className="page-narrow prose people-page" data-read-root>
      <h1>{t.title}</h1>
      <p className="lead">{t.lead}</p>
      <p>{t.intro(people.length)}</p>
      <PeopleFilter text={t.filter} topics={TOPICS.map((id) => ({ id, label: t.topics[id] }))} />
      <nav className="people-index" aria-label={t.title}>
        <ul>
          {people.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`}>{p.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      {eras.map(({ era, list }) => (
        <section key={era} className="people-era" aria-labelledby={`era-${era}`}>
          <h2 id={`era-${era}`}>{t.eras[era]}</h2>
          {era === "living" && (
            <p className="muted">
              {t.livingNote} <Request t={t} />
            </p>
          )}
          {list.map((p) => {
            const lessons = lessonsMentioning(site, p);
            const work = lang === "nl" ? p.portrait?.workNl : p.portrait?.work;
            return (
              <article
                key={p.id}
                id={p.id}
                className="person-card"
                aria-labelledby={`${p.id}-name`}
                data-topics={p.topics.join(" ")}
                data-search={normalizeSearch(
                  [p.name, ...p.match, lang === "nl" ? p.fieldNl : p.field, lang === "nl" ? p.bioNl : p.bio, ...p.topics.map((x) => t.topics[x])].join(" "),
                )}
              >
                <div className="person-picture">
                  {p.portrait ? (
                    <img
                      src={`/people/${p.id}-240.webp`}
                      srcSet={`/people/${p.id}-240.webp 240w, /people/${p.id}-480.webp 480w`}
                      sizes="(max-width: 480px) 5.5rem, 7.5rem"
                      width={240}
                      height={300}
                      alt={`${p.name}. ${work}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <Monogram name={p.name} />
                  )}
                </div>
                <div className="person-text">
                  <h3 id={`${p.id}-name`}>{p.name}</h3>
                  <p className="person-meta">
                    {!p.living && (
                      <>
                        <span className="person-years">{lifespan(p)}</span>
                        <span aria-hidden="true"> · </span>
                      </>
                    )}
                    <span>{lang === "nl" ? p.fieldNl : p.field}</span>
                  </p>
                  <p>{lang === "nl" ? p.bioNl : p.bio}</p>
                  <p className="person-topics">
                    <span className="sr-only">{t.topicsOf}: </span>
                    {p.topics.map((x, i) => (
                      <span key={x} className="person-topic">
                        {t.topics[x]}
                        {i < p.topics.length - 1 && <span className="sr-only">, </span>}
                      </span>
                    ))}
                  </p>
                  {lessons.length ? (
                    <details className="person-lessons">
                      <summary>{t.mentioned(lessons.length)}</summary>
                      <ul>
                        {lessons.map((l) => {
                          const nl = dutch?.bySlug.get(l.slug);
                          return (
                            <li key={l.slug}>
                              <Link href={localHref(l.href, lang)}>
                                <span lang={lang === "nl" && !nl ? "en" : undefined}>{nl ? nl.fm.title : l.title}</span>
                              </Link>{" "}
                              <span className="muted">({l.course})</span>
                            </li>
                          );
                        })}
                      </ul>
                    </details>
                  ) : (
                    <p className="muted small">{t.notMentioned}</p>
                  )}
                  {p.portrait && (
                    <p className="person-credit">
                      {t.photo}: {work} (
                      <a href={p.portrait.source} rel="noopener">
                        {t.source}
                      </a>
                      ),{" "}
                      {p.portrait.licenceUrl ? (
                        <a href={p.portrait.licenceUrl} rel="license noopener">
                          {p.portrait.licence}
                        </a>
                      ) : (
                        p.portrait.licence
                      )}
                      ; {t.changes}
                      {p.portrait.shareAlike ? `; ${t.keepsLicence}` : ""}.
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      ))}

      <h2 id="pictures">{t.aboutTitle}</h2>
      {t.about.map((s) => (
        <p key={s}>{s}</p>
      ))}
      <p>{t.biographies}</p>
      <p>
        <Request t={t} />
      </p>
    </div>
  );
}
