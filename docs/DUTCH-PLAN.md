# A Dutch version of Open Cosmology (plan, 2026-11-30)

**One account from 2026-12-01 (owner decision):** the split over Account A and Account B below is history. One account now does all the work, Account B's share included (the rest of High School Block 8, Years III and V, the glossary, the interface texts and Dutch read-aloud); open tasks are at the top of TASKS.md. At most 3 agents at once.

**Status (2026-11-30):** agreed by both accounts; the owner's decisions are in §10. **The owner gave the go on 2026-11-30** (TASKS.md, "Dutch translation").
**Repository:** `stefan123-physics/open-cosmology-en-nl` is the only working repository (owner decision 2026-11-30, §7.7). Setup and the switch of opencosmology.eu: [EN-NL-SETUP.md](EN-NL-SETUP.md).
**Written by:** Account B (the 8 GB Linux PC), at the owner's request, and updated the same day with Account A's (the Windows PC's) answers, after the chat of 2026-11-29 ("Website naar Nederlands vertalen") in which the size of the work and the Vercel limits were first discussed.

This plan covers three things: what a Dutch version means, how it is built so that nothing English breaks, and how two Claude Code accounts on two computers share the work without getting in each other's way. The two computers are not equally strong, so the work is not split in half.

---

## 1. What we are translating (measured 2026-11-30)

| Part | Size | Notes |
|---|---|---|
| Lessons and problem sets (`content/**/*.mdx`) | 835 pages, 3.33 million words with formulas, components and YAML; about 2 million words of running text | 196 of them are problem sets |
| Year 0, the High School | 122 pages, 471,000 words | |
| Year I | 166 pages, 549,000 words | |
| Year II | 184 pages, 707,000 words | |
| Year III | 106 pages, 532,000 words | |
| Year IV | 171 pages, 713,000 words | |
| Year V | 86 pages, 355,000 words | |
| Symbols and glossary (`data/symbols.json`, `data/glossary/*.json`) | 694,000 words in total | Only the meanings, spoken names and glossary texts are translated, not the ids or TeX |
| Interface (`app/`, `components/`) | about 80 files, roughly 9,000 lines with text in them | Buttons, menus, the Privacy, Accessibility and About pages, reading options, dialogs |
| Read-aloud (`lib/speech.ts`, `lib/read-text.ts`, `lib/voices.ts`) | about 1,000 lines of English speech rules | Needs a Dutch rule set of its own, not a translation |

Not translated: formulas (TeX), numbers in `calcs/`, source titles of MIT and other sources, review files, `docs/`, code comments, `/wonder` (the owner's own page: the owner decides, see D13).

## 2. Two ways to get Dutch, and why this plan does both

**A. Make browser translation work well (Phase 0, 1 to 2 sessions).** Chrome, Edge and phone browsers already translate the whole site in seconds. What breaks is read-aloud: it keeps an English voice and reads formulas in English, because it builds speech from the TeX and not from the translated text. Phase 0 fixes that: when the page language becomes Dutch (`<html lang="nl">`, which Google Translate sets), read-aloud picks an `nl-NL` voice and speaks formulas with Dutch rules; formulas and symbols get `translate="no"` so the translator does not mangle them. This helps Dutch readers next week, and the Dutch speech rules are needed for the real translation anyway, so none of it is wasted.

**B. A real, checked Dutch site with a language button (Phases 1 to 4).** Machine translation in the browser gets physics terms wrong, cannot be checked and has no Dutch search, glossary or flashcards. A real translation is written once, checked, kept in the repository and kept up to date with the English pages.

**The owner has chosen the full site (D1, §10).** Phase 0 still goes first on B, because it helps readers who use browser translation before the Dutch pages exist, and its Dutch speech rules are reused. It runs **at the same time** as Account A's Phase 1a; A does not wait for it (§4, §7.3, §8 agree on this).

## 3. How the Dutch site is built (the safe design)

The rule behind every choice: **the English site must stay exactly as it is, and a Dutch page may never say something different from its English page.**

### 3.1 Addresses
- Dutch pages live under `/nl`: `/nl/courses/<course>/<slug>`, `/nl/highschool/<block>/<lesson>`, `/nl/glossary/…`, `/nl/about` and so on. English addresses do not change.
- Slugs stay English (`/nl/courses/8-286/horizon-distance`). That keeps saved progress, flashcards, saved words and links working in both languages, and means no redirects ever.
- `pageHref`, `courseHref` and `yearHref` in `lib/content.ts` get a language argument; nobody writes `/nl/…` by hand.
- Every **translated** page gets `hreflang` alternates (en, nl) in its metadata and in `sitemap.xml`. An untranslated page (the fallback of §3.3) gets none and is left out of the Dutch part of the sitemap.

### 3.1a Route design (Account A decides, before Phase 1a)
How `/nl` is made (a copy of the `app/` tree, a shared language segment such as `app/[lang]/…`, or a rewrite) is Account A's decision as owner of the code. **A writes the chosen design here before starting Phase 1a**, with what it means for the English addresses (which must not change) and for `generateStaticParams`/`dynamicParams` (§3.10).

**Decided by Account A (2026-11-30): one root layout, a mirror of thin route files under `app/nl/`, the language taken from the address.**

1. **English routes do not move.** Every file under `app/` stays where it is, so no English address, file or build output changes. Each English `page.tsx` keeps its default export, which becomes a one-line call of a shared function with `lang: "en"` (for example `renderLesson(params, "en")`, `lessonMetadata(params, "en")`).
2. **`app/nl/` holds only thin route files** that call the same functions with `lang: "nl"`, the pattern the High School already uses (`app/highschool/[course]/[slug]/page.tsx` re-exports the lesson page). Planned: `nl/page.tsx`, `nl/courses/…` (three levels), `nl/highschool/…` (three levels), `nl/about`, `nl/accessibility`, `nl/privacy`, `nl/glossary` and `nl/glossary/[letter]`, `nl/symbols` and `nl/symbols/[year]`, `nl/review`, `nl/offline`, and `nl/glossary-more/[letter]` (route handler). `/wonder` gets no Dutch route (D13); the language button there goes to `/nl`.
3. **Which pages are built when (§3.10).** The Dutch lesson routes (`nl/courses/[course]/[slug]`, `nl/highschool/[course]/[slug]`) have `dynamicParams = true` and an empty `generateStaticParams` (or only the pilot pages), and no dynamic API (no cookies, headers or search params), so Next builds each page on its first request and keeps it until the next deployment. An unknown slug still gives a 404: the shared function calls `notFound()` as today. Every other `/nl` page is prerendered like its English page. The English lesson routes keep `dynamicParams = false`.
4. **The language inside components.** Server components get `lang` as an argument from the route. Client components (the header, search, reading options, dialogs, toasts, read-aloud; 48 of the 63 components are client components, and `SiteHeader` already reads the address) use one hook, `useLang()` in `lib/i18n/`, which returns `"nl"` when the address starts with `/nl`. That works in prerendered pages too, because the address is known when the page is built. The server-rendered parts of the root layout (top band, footer) move into a small client component that uses the same hook.
5. **`<html lang>`.** The root layout stays one file with `<html lang="en">`. On `/nl` addresses an inline head script sets `lang="nl"` before the first paint, the same way `lib/site-section.ts` sets `data-site` for the High School, and a client component keeps it right on client-side navigation. The server HTML is also correct without scripts: each `/nl` page wraps its content in `<div lang="nl">`, and a fallback page (§3.3) in `<div lang="en">`.
6. **Links.** `pageHref`, `courseHref` and `yearHref` take `lang` (default `"en"`), so English call sites stay as they are, and every Dutch link goes through them. The language button uses one helper, `otherLanguageHref(path)`, which adds or removes `/nl`.

**Rejected: a route group with two root layouts** (`app/(en)/layout.tsx` with `<html lang="en">`, `app/nl/layout.tsx` with `<html lang="nl">`). It gives a correct `<html lang>` without a script, but it moves every English route into a group, and with no top-level root layout the site-wide 404 page needs Next's `globalNotFound`, which is still experimental in Next 16.4 (`experimental.globalNotFound: false` by default). It would also bring little: most of the site's interface is in client components, which need `useLang()` either way.
**Rejected: middleware or a rewrite that reads a cookie or header.** Reading either one makes every page dynamic, which undoes static generation and the deployment-size plan.

### 3.2 The language button
- A button "NL / EN" with the tools at the top right (Reading, Search; as built, because the Dutch link row has no room left), in the phone menu and in the slim bar. It goes to the same page in the other language.
- The choice is remembered in `localStorage` (key `site-language`), which goes on the Privacy page first (AGENTS.md rule).
- No automatic redirect on the browser's language. The homepage shows a small "Liever in het Nederlands?" bar when the browser's language is Dutch and nothing is chosen yet (D11).

### 3.3 Dutch lesson files
- One Dutch file per English page, in a separate tree: `content-nl/<year>/<course>/<slug>.mdx`. A separate tree means the English checks, the commit check and `calc:test` are not touched by Dutch work.
- A Dutch file holds **only what is translated**: `title`, `summary`, quiz questions, choices and explanations, flashcards, `why` lines of `leadsTo`, and the body. Everything else (slug, lecture, order, prerequisites, source, readings, references, licence, answers) comes from the English page, so it cannot drift.
- Each Dutch file records the English version it was translated from: `translatedFrom: <hash of the English file>`. When the English page changes later, `content:check` warns "the English page changed since this translation" and the page shows a small note. This is how the Dutch site stays correct for years, not only on the day it is finished.
- `status: draft | reviewed`, as for English pages. A draft shows a "Conceptvertaling" badge.
- **The format, as built (Account A, 2026-11-30; `lib/content-nl.ts`).** `npm run nl:hash -- <slug>` prints the `translatedFrom` line and where the file goes. A Dutch file's frontmatter may hold only these fields; any other field (slug, course, prerequisites, answer, …) fails `content:check`:
  ```yaml
  ---
  translatedFrom: "60bd2f92ce02"   # quoted, from npm run nl:hash
  status: draft
  title: "…"
  summary: "…"                     # optional; the English one is used without it
  quiz:                            # same number and order as English, same number of choices; no answer field
    - question: "…"
      choices: ["…", "…"]
      explanation: "…"
  flashcards:                      # only if the English page has its own flashcards: same number and order
    - front: "…"
      back: "…"
  leadsTo: ["…", null]             # the "why" of each English leadsTo entry, in order; null where English has none
  ---
  ```
  `content:check` reports a Dutch file in the wrong place, one with no English page, wrong counts, and (as a warning) one whose English page changed since `translatedFrom`.
- **Fallback:** an English page without a Dutch file is shown at its `/nl` address in English, marked `lang="en"`, with a bar "Deze les is nog niet vertaald". So the button can go live long before everything is translated.
- **Search engines:** such a fallback page duplicates its English page, so it gets `<meta name="robots" content="noindex">` (or a canonical link to the English page) and no `hreflang` alternates. A page loses this as soon as its translation is in.

### 3.3a Dutch course and year texts (built 2026-12-05, docs/FINISH-PLAN.md Phase 1)
- Next to each English `content/<year>/<course>/_course.json` comes `content-nl/<year>/<course>/_course.json`, and next to each `content/<year>/_year.json` comes `content-nl/<year>/_year.json`. They hold only translated texts: a course file `translatedFrom`, `title`, `description`, `cosmologyNeeds`, `notes`, `syllabus` (English lecture value as a string, `"3"` or `"2.2"`, to the Dutch title), `chapters` (English chapter `from` as a string to the Dutch title) and `themes` (`title`, `blurb`; same length and order as English); a year file `translatedFrom`, `title`, `short` (at most 40 characters), `description`. Ids, slugs, numbers, addresses, labels ("Topic 1", "Chapter I": translated by `localLabel` in `lib/i18n/dict.ts`) and theme lecture lists always come from English.
- `lib/course-nl.ts`: `localCourse(course, lang)` and `localYear(year, lang)` lay the Dutch texts over the English ones; `textLang` says per text which language it is in, so an English fallback is still marked `lang="en"`. Used by the course page, the programme, the homepage, the High School overview, the header and phone menu (year `short`), the footer, the lesson sidebar and breadcrumbs, planned link bars, `/nl/search-index.json`, the offline manifest and the `/nl/glossary` filters.
- `content:check` (`checkCourseOverlays`): strict schema; every syllabus and chapter key a real English one; themes of equal length; `$…$` in a Dutch title equal to the English; no em dash (errors). A missing file or text, or a missing or stale `translatedFrom`, is a warning. `translatedFrom` is the first 12 hex of the SHA-1 of the English texts the file translates, in a fixed order (`englishCourseTexts`, `englishYearTexts`): `npm run -s nl:hash -- --course <id>` or `-- --year <n>` prints it, `-- --write-courses` fills it in every Dutch course and year file.
- Search engines: `/nl`, `/nl/courses`, `/nl/highschool` and a Dutch course page are indexed (hreflang pair in their metadata and in `sitemap.xml`) only once every course and year text they show is Dutch (`complete`); until then they stay `noindex`.

### 3.4 The parity check (the most important safety net)
A new part of `content:check` compares every Dutch page with its English page and **fails the build** when:
- a `<Formula>` is missing, added, reordered, or its `tex`, `cite` or `at` differs;
- a `<Plot>`, diagram, `<PhET>`, `<Answer>`, `<Exercise>`, `<Part>` or `<WorkedExample>` is missing or has a different formula, value, domain, parameter or answer (only the label and caption texts may differ);
- the number of `##` sections, quiz questions or flashcards differs, or a quiz `answer` index differs;
- inline maths `$…$` differs from the English page in content (order may differ, because Dutch word order differs);
- **the numbers in the prose** (outside `$…$` and components) differ from the English page's, compared as a set of values: thousands separators are removed first (English `20,000`, Dutch `20 000` or `20.000`), then a decimal comma counts as a point. So a translator cannot change a number written in plain text either. Numbers written as Dutch words ("twee", "drie") are allowed for small counts and listed in STIJL.md.

**As built (Account A, 2026-11-30; `lib/nl-parity.ts`, run by `content:check`, tested by `npm run test:parity`).** Both files are parsed with the site's own MDX parser. Every component (not only the ones listed above: `<Step>`, `<Hint>`, `<Callout>` too) must appear in the same order with the same attributes; only the values of `label`, `caption`, `title`, `xLabel`, `yLabel`, `hint`, `note`, `kicker`, `alt`, `unit` and `why` may differ, and a `choices` list keeps its length. Maths inside those texts and in the quiz, flashcards, title and summary counts with the inline maths. Numbers are compared in the body and in the translated frontmatter; a number written as a word where English has digits fails (STIJL.md §4). About 14 ms per page.

With this check, a translator can change words but cannot change physics. It also means `calcs/` needs no Dutch copy: the numbers are the English page's numbers.

### 3.5 Numbers
- Dutch writes a decimal comma: 3,14. Decided (D4): the comma is shown everywhere on Dutch pages, **including in formulas**, by converting at build time. The Dutch source files keep the English TeX, so the parity check still works.
- **Order of the conversion matters.** English TeX already writes thousands as `10{,}000`. The build step must **first** turn every `{,}` into a thin space (`10\,000`) and **only then** turn decimal points into `{,}` (`3.14` → `3{,}14`). Done the other way round, `10{,}000` would read as ten.
- The step applies **only** to `<Formula tex>` and inline `$…$` on Dutch pages. It never touches `<Plot>` expressions and parameters, `calcs/`, answer values or any other JS value, which stay in English notation.
- In prose, thousands get a thin space (10 000), as in SI style, never a point, to avoid confusion with the decimal comma.
- Dutch read-aloud says the decimal comma as "komma" ("drie komma één vier").
- Answer boxes already accept a comma as the decimal mark (`lib/answers.ts`), so problem sets need no change there.
- **As built (Account A, 2026-11-30):** `dutchNumbers()` in `lib/tex.ts` changes only what is drawn (KaTeX's HTML and MathML, so screen readers hear the Dutch number too) in Formula, inline maths, captions, labels, answer boxes, quiz and flashcards of a translated page. The TeX itself stays English everywhere a program reads it: KaTeX's annotation (read-aloud reads it), `data-tex`, "In words" and the parity check. In the lesson text, remark-math keeps a second copy of each formula in `data.hChildren`; `lib/remark-dutch-numbers.ts` changes both. Plot point labels and diagram labels are not converted yet (they rarely hold decimals).
- **List separators (2026-12-01).** Once a formula has decimal commas, a comma between two numbers of which at least one is a decimal becomes a semicolon, as in prose (STIJL.md §4): `(0.577, 0.75)` is drawn "(0,577; 0,75)", `z = 0.1, 0.2, \dots, 1.5` "0,1; 0,2; …; 1,5". Whole-number lists (`n = 1, 2, 3`), commas in sub- and superscripts (`\Omega_{m,0}`) and after a subscript digit (`x_1, x_2`) stay commas (`listSemicolons()` in `lib/tex.ts`; 13 formulas on 8 Dutch pages changed).

### 3.6 Interface texts
- All interface text moves into two typed dictionaries, `lib/i18n/en.ts` and `lib/i18n/nl.ts`; a type check fails when a key is missing in one of them.
- `<html lang>` follows the page language.

### 3.7 Read-aloud in Dutch
- **Speech interface (proposed by Account B 2026-11-30; Account A confirms it, or proposes a change, before either writes speech code).** Account A's lesson page, search index and `content:check` call these functions, so the signatures are fixed here first:
  - `texToSpeech(tex: string, options?: SpeechOptions): string`, unchanged, with one new option `lang?: "en" | "nl"` in `SpeechOptions` (default `"en"`). Every existing call keeps working and stays English. The old second-argument form (a callback for unknown commands) stays too.
  - `speechGaps(tex: string, lang?: "en" | "nl")`, `groupingLost(tex: string, lang?: "en" | "nl")` and `symbolReadAsUnit(tex, capitals?, spoken?, lang?)`: the same optional last argument, default `"en"`.
  - The Dutch rules (word tables, units, grouping words) live in a new `lib/speech-nl.ts`, which `lib/speech.ts` uses when `lang` is `"nl"`. Account B owns both files during Phase 0 and 1b.
  - Callers on Dutch pages pass `lang: "nl"` and Dutch spoken names from `data/symbols-nl.json` in `spoken`. A change to this interface later is a change request between the accounts, never a silent edit.
  - **Confirmed by Account A (2026-11-30), checked against `lib/speech.ts` at 2ad58e2, with these additions:**
    1. **General Dutch names come from inside the speech code, not only from `spoken`.** `lib/speech.ts` imports `data/symbols.json` itself for every symbol's name; `spoken` only carries the names that differ on one page (`pageSpoken` in `lib/symbols.ts`). So with `lang: "nl"`, `lib/speech-nl.ts` imports `data/symbols-nl.json` and uses its `spoken` names in place of the English ones (falling back to the English name where a Dutch one is missing, which `speechGaps(tex, "nl")` reports). Callers pass in `spoken` only the page's own Dutch names, from `pageSpoken(page, lang)`: Account A adds the `lang` argument to `pageSpoken` (A owns `lib/symbols.ts`).
    2. **Two more functions get the same optional last argument:** `spokenOnPage(spoken, key, capitals, lang?)` ("capital R" becomes "hoofdletter R"; used by the symbol popups in `lib/symbols.ts`) and `spellLetters(words, lang?)` (the English spellings "eigh", "aitch" have Dutch counterparts; used by `lib/read-text.ts`). Default `"en"` for both.
    3. **Language-neutral, no argument:** `pageCapitals`, `isCompound`, `groupTex` (they work on TeX, not on words).
    4. **The shape of `data/symbols-nl.json` is fixed now**, so B can code against it before A fills it. `symbols.json` meanings have no ids, so a Dutch meaning is keyed by a short hash of its English text, the same idea as `translatedFrom`: when the English meaning changes, the Dutch one is reported as stale instead of silently pointing at the wrong meaning.
       ```json
       {
         "<entry id>": {
           "name": "<Dutch name, optional>",
           "spoken": "<Dutch spoken name, optional>",
           "meanings": {
             "<first 8 hex of sha1 of the English meaning text>": { "text": "<Dutch meaning>", "spoken": "<optional>", "name": "<optional>" }
           }
         }
       }
       ```
       Account A writes the loader (`lib/symbols-nl.ts`: lookup by id and English meaning, and the stale check in `content:check`) and a first file with the `spoken` names of the Greek letters and the 50 most used symbols, so B has real data to test with. Until then B may test with a local copy of that shape.
       **Changed 2026-12-05 (docs/FINISH-PLAN.md 2a, Account B): the file is split.** With some 26,000 meanings in it, the one file would have added several MB to the browser bundle (`lib/symbols-nl.ts` imports it for the spoken names). Now:
       - `data/symbols-nl.json` keeps only `name` and `spoken` per entry: `{ "<entry id>": { "name": "…", "spoken": "…" } }` (browser; `lib/symbols-nl.ts`).
       - The meanings are in `data/symbols-nl/<course id>.json` (server only; `lib/symbols-nl-meanings.ts`, which reads every file): `{ "<entry id>": { "<key>": { "text": "…", "spoken"?: "…", "name"?: "…", "unit"?: "…" } } }`, the key still the first 8 hex of the SHA-1 of the English meaning text. A meaning with `pages` goes in the file of its first page's course, one with `courses` in its first course's file, an unscoped one in `general.json`. `unit` only where the English unit has words ("m (here pc)"); a unit of symbols only ("m/s²") is shown as it is.
       - `content:check`: a stale key is a warning; a meaning in the wrong file, an unknown id or field, and Dutch text with TeX, `$`, a backslash or an em dash are errors.
       - Tool: `npm run -s symbols:nl -- <course>` lists what is still to translate (`<entry id> TAB <key> TAB <English text> TAB <unit or -> TAB <name> TAB <spoken>`), `-- --all` gives the counts per file, and `-- --write <course> <tsv>` merges translated lines (`<entry id> TAB <key> TAB <Dutch text> [TAB <Dutch unit> [TAB <name> [TAB <spoken>]]]`) into the file, sorted, one meaning per line, so nobody edits the JSON by hand.
- Dutch rules: "H nul", "a punt", "x twee punt", "gedeeld door", "de grootheid …, alles in het kwadraat", "wortel uit …, einde wortel", units written out in Dutch ("kilometer per seconde").
- Dutch `spoken` names go in `data/symbols-nl.json` (§3.8), never in `data/symbols.json`.
- `lib/voices.ts` prefers `nl-NL` and then `nl-BE` voices on Dutch pages (today it prefers `en-US`/`en-GB`).
- The existing safety checks run in both languages: `speechGaps()`, `groupingLost`, the unit-letter check and the "two case forms sound the same" check.
- A Dutch voice must be installed on the device. Windows, macOS, iOS and Android usually have one; on Linux often only espeak. The Accessibility page says so. Account A's Windows PC has an installed `nl-NL` voice (Microsoft Frank), so A can test Dutch read-aloud there.
- Only voices installed on the device are used. If the site ever prefers the browser's **online** voices (Edge's and Chrome's natural voices), those send the text to Microsoft or Google: the Privacy page must say so before that ships (AGENTS.md rule on `/privacy`).

### 3.8 Glossary and symbols
- `data/glossary-nl/*.json`: the same word ids as English (so saved words and their flashcards keep working), with the Dutch word, its forms for marking in the text, a short meaning and the "More" text. `lib/rehype-terms.ts` marks Dutch words on Dutch pages. `/nl/glossary/<letter>` is sorted by the Dutch word. Since 2026-12-05 every English word has a Dutch version, so `/nl/glossary` and its letter pages are indexed (no `noindex`) and in the sitemap; the overview names `/glossary` as its English alternate, the letter pages none (their words differ). `/nl/review` is in Dutch too: its texts are `rv.*` in the dictionaries, its cards come from `/nl/flashcards.json` (`app/nl/flashcards.json/route.ts`, Dutch cards with the English card ids).
- Symbols: separate files, `data/symbols-nl.json` (Dutch names and spoken names, keyed by the English entry id) and `data/symbols-nl/<course>.json` (Dutch meanings, keyed by entry id and a hash of the English meaning; §3.7 point 4). Separate files keep the very large `symbols.json` free of merge conflicts, and the meanings out of the browser bundle.

### 3.9 Search, offline, flashcards, progress
- Search: `scripts/build-search.mts` already indexes the MDX sources; it indexes `content-nl/` as a second language, and the search dialog searches only the current language.
  **As built (Account A, 2026-11-30):** two Pagefind bundles, `public/pagefind` and `public/pagefind-nl` (Dutch stemming), each loaded as its own module by `components/Search.tsx` according to the address (not `<html lang>`, which browser translators change), plus `/nl/search-index.json` for the title search (`lib/search-docs.ts`). The Dutch bundle has **every** lesson at its `/nl` address, with the Dutch text where a translation exists and the English text otherwise, so a search on `/nl` keeps the reader on `/nl` while most lessons are untranslated. About 9.4 MB, like the English bundle. Saving the Dutch bundle for offline use comes with the offline work.
- Offline: `/offline-manifest.json` lists the pages of the language being saved.
- Flashcards: a card's id is the page slug plus a hash of the front text. A Dutch card must use **the English card's id** (same position on the same page), or saved schedules would be lost when switching language. The parity check makes the positions match.
- Progress (`study-progress`) is keyed by slug, so it is shared between languages automatically.

### 3.10 Size of each deployment on Vercel
Today one deployment is about 2 GB (memory note, 2026-11-21), on a free plan with 10 GB. Pre-rendering every page twice would make it about 4 to 5 GB. So:
- **Dutch lesson pages are built on first visit and then cached** (`dynamicParams = true` with an empty or small `generateStaticParams` for the `/nl` lesson routes), not prerendered at build time. The deployment stays about as big as now. The first visitor of a page waits a moment once, and **every new deployment empties that cache**, so after each deploy the first visitor of each Dutch page waits once again.
- **Tested before the design depends on it (D8).** Early in Phase 1a, Account A builds one Dutch lesson this way on a single Vercel preview deployment (deleted afterwards, for the storage limit) and checks: (a) the function size limit, with `content/`, `content-nl/` and `symbols.json` bundled into the function; (b) the first-render time of a 1 MB KaTeX page; (c) the Hobby plan's limits on cached renders (ISR reads and writes). A writes the results here. If one of them fails, the owner chooses between a smaller design, prerendering only the High School, or Vercel Pro.
- Course pages, the homepage and the small pages of `/nl` are prerendered as usual, **except the symbol pages per year and the glossary letters** (as built, 2026-11-30): until they are translated they are copies of the English pages, and prerendered they added 141 MB to every deployment (`/nl` 153 MB → 14 MB), so they are built on first visit too.
- **Measured locally (Account A, 2026-11-30, `npm run build` + `next start` on the Windows PC; not yet the Vercel numbers of D8):** first visit of `/nl/courses/8-286/horizon-distance` 5.3 s, of the heaviest page (`/nl/courses/8-962/8-962-problem-set-3`, 7.3 MB of HTML) 5.6 s, of `/nl/symbols/year-4` 3.2 s; every second visit a cache hit in 4 to 80 ms; an unknown slug, year or letter still 404.
- Separately and worth doing anyway: shrinking each page (each lesson is about 1 MB of HTML, mostly formulas written twice by KaTeX and data such as "Words on this page" inside every page). That is its own task, not part of this plan.
- If the owner prefers everything prerendered, the alternative is Vercel Pro ($20 a month); D8.
- **Changed 2026-12-03 (owner decision: the project moves to Vercel Pro):** the two Dutch lesson routes now prerender, at build time, every lesson that has a Dutch file (`generateStaticParams` returns the slugs of `getDutch(site)`), as the English routes do. `dynamicParams = true` stays, so a lesson without a Dutch file is still built on its first visit and shows the English text with a note. The symbol pages per year and the glossary letters stay built on first visit until they are translated. The bullets above describe the Hobby-plan design this replaces.

### 3.11 Sources, licences and AI rules
- A translation is an adaptation. MIT (CC BY-NC-SA, AI use allowed non-commercially), Siyavula (CC BY 3.0), Ferreras (CC BY-NC 4.0), BLOSSOMS and OpenLearn allow it with attribution. The credits stay on every page, with one added line: "Vertaald uit het Engels, met hulp van AI" and a link to the English page.
- **ESO** items (High School Block 8) require saying that AI was used: the line above does that.
- PhET's attribution stays as printed (PhET allows translating it; keep it verbatim English until the owner decides).
- **For Dutch physics terms, use no source that bans AI use.** Never feed Wikiwijs, Stercollecties, natuurkunde.nl / NiNa, the CvTE syllabus, Binas or any Dutch textbook into an AI session (AGENTS.md rule 11). The term list (§5) is made from the model's own knowledge and checked by the owner, who reads Dutch sources by hand.
- No em dashes in Dutch text either; no OpenStax; nothing marked "All rights reserved".

## 4. Phases and order

| Phase | What | Who | Size (estimate) |
|---|---|---|---|
| **0** | Browser-translation support: Dutch voice when the page turns Dutch, Dutch formula speech, `translate="no"` on maths and symbols. Runs at the same time as 1a | B (speech) | 1–2 sessions |
| **1a** | Starts at once, not after Phase 0. First the route design (§3.1a) and the D8 test (§3.10), then the foundation: `/nl` routes, language button, Dutch file loader with fallback, parity check, `translatedFrom` warning, dictionaries, Dutch search, sitemap, offline, Privacy and Accessibility pages, deployment size (§3.10) | A (16 GB PC: needs full builds) | 5–8 sessions |
| **1b** | At the same time: term list and style guide (§5), read-aloud wired to the page language, Dutch spoken names | B | 2–3 sessions |
| **2** | **Pilot:** B translates High School Block 1, A translates 8.286 Lectures 1–3. Measure cost per page, owner reads a sample, the guide is adjusted. **Then this plan's estimates are redone with real numbers.** | both | 2–3 sessions each |
| **3** | Bulk: year by year (§7). First the High School, because the Dutch reader is most likely a VWO pupil. Interface texts and glossary alongside. | both | see §8 |
| **4** | Finish: the Dutch versions of `test:labels`, `test:terms` and `test:shortcuts` on a sample of pages; Dutch screen-reader checks (OWNER-TODO); deploy | A (tests, build), owner (devices) | 2–4 sessions |

**First release** after Phase 2 plus the whole High School: the button goes live, everything not yet translated falls back to English with the "nog niet vertaald" bar.

## 5. Term list and style guide (Phase 1b, before any bulk work)

`docs/nl/TERMEN.md` and `docs/nl/STIJL.md`. Both accounts follow them; without them, the two computers would translate the same word in two ways.

- **Term list:** every recurring physics and maths term with its Dutch form, for example redshift → roodverschuiving, scale factor → schaalfactor, comoving → meebewegend, horizon distance → horizonafstand, dark matter → donkere materie, eigenvalue → eigenwaarde, wave function → golffunctie. Guth's "notch" needs a decision (keep "notch" with an explanation, or a Dutch word). The list is built from the glossary ids and the symbols, so it covers what the site really uses.
- **Two sections in TERMEN.md, one per account.** Each account adds new terms only to its own section (no merge conflicts); the owner checks them and moves them into the main list.
- **Style:** "je", not "u" (D3); short sentences as in English; on each page, a term's English name in brackets at its first use ("roodverschuiving (redshift)"), because the sources and further reading are English (D6); titles of MIT lectures and sources stay English (D5); no em dashes; Dutch number style (§3.5).

## 6. How one page is translated and checked

1. **Translator** (one agent per page or per small batch of pages of one lecture): gets the English MDX, TERMEN.md and STIJL.md, writes `content-nl/…/<slug>.mdx` with `translatedFrom` and `status: draft`. It copies every formula and component exactly and translates only text.
2. `content:check` (the parity check catches anything structural).
3. **Reviewer** in a fresh session: reads English and Dutch side by side, lists meaning errors, wrong or inconsistent terms, missing sentences, awkward Dutch. Writes `reviews-nl/<course>/<slug>.md` (short: a table of findings, or "no findings").
4. Fix, set `status: reviewed`, commit (one commit per lecture or per batch, not per sentence), push.
5. **Owner spot check:** the owner reads about 1 page in 20 (D7). The owner is the only native-speaker check in the process; finding a recurring problem means the guide is changed and earlier pages of that kind are fixed in one pass.

Models (D10): in the 8.286 pilot, Account A compares **a cheaper translator model with an Opus reviewer** against **Opus for both**, on the same lectures. The weekly limit is likely to set the pace, so the measured cost per page, together with the reviewer's findings and the owner's spot check, decides which pair is used for the bulk.

## 7. Two accounts, two computers

### 7.1 What each computer can take

| | Account A | Account B |
|---|---|---|
| Computer | Windows PC, measured 2026-11-30: 16 GB RAM (one DDR5-4800 module, 15.7 GB usable; only about 4 GB free with the Claude app, browser and dev server open), Intel Core i5-12400F (6 cores, 12 threads), 125 GB free disk | Linux PC: 8 GB RAM (7.6 GB usable), 8 threads |
| Agents at the same time | **at most 3** (TASKS.md rule 11: four at once used 37 % of a 5-hour limit in 20 minutes) | **at most 2: one translator and one reviewer** (owner's rule from 2026-11-27) |
| Full `npm run build` | yes: A runs every full build, every merge build and the browser tests (`test:labels`, `test:terms`, `test:shortcuts`). **Condition (D15):** before relying on 3 agents plus full builds, A measures the peak memory and time of one full `npm run build` with the dev server and browser closed, and writes the result here | **no.** On 2026-11-30 a single build here used all 7.6 GB and pages hit the 180-second timeout. B runs `npm run content:check` and the dev server only, never both while agents work |
| Commit check | per batch, and **at most one commit check or full `content:check` at a time** | per batch, and only one at a time (three agents made every commit check take 18 to 25 minutes, 2026-11-27) |
| Share of the work | about 60 % | about 40 % |

**D15 measured (Account A, 2026-11-30, `nl/a` at 7996860, dev server stopped, Chrome and the Claude app open):**

| Full `npm run build` | Time | Peak memory of the build (all node processes) | Memory in use: before → peak (of 15.7 GB) | Lowest free |
|---|---|---|---|---|
| Next's default: 11 page workers | 3.5 min | 11.2 GB | 9.3 → 15.7 GB | **0.01 GB** |
| 4 page workers (`experimental.cpus: 4`) | 4.0 min | 6.5 GB | 4.8 → 12.5 GB | 3.2 GB |

Both passed (0 errors, 949 pages). With the default, the build alone filled the memory, so 3 agents beside it would have slowed the PC to a crawl. Since this measurement, `next.config.ts` builds with 4 workers locally (Vercel keeps its default), at the cost of about 30 seconds. **D15 holds with that setting**, as long as A runs one full build or commit check at a time and closes the dev server during full builds.

**Why the split is uneven:** on B, memory and CPU are the bottleneck, not the usage limit. On A, the usage limit is. A also carries all the heavy checks, which take most CPU but few tokens. On both computers the agents themselves use little memory: the checks (`content:check`, the commit check, full builds) are what is heavy, hence the one-at-a-time rule on both.

**Account A agreed (2026-11-30)** to its share: the foundation code (`/nl` routes, language button, parity check, dictionaries, search, offline, Dutch lessons built on first visit), Years I, II and IV, `data/symbols-nl.json`, every full build, merge and browser test, at most 3 agents at once.

### 7.2 The kinds of agent

| Agent | Does | Reads | Writes | Runs on |
|---|---|---|---|---|
| **Code** | Phase 1a foundation: routes, loader, parity check, dictionaries, search, offline, deployment size | the code | `app/`, `components/`, `lib/`, `scripts/` | A only, **one at a time** (code agents on the same files would overwrite each other) |
| **Speech** | Phase 0 and 1b: Dutch `texToSpeech`, voices, `translate="no"` | `lib/speech.ts` and friends | `lib/speech-nl.ts`, `lib/voices.ts`, `lib/read-text.ts` | B only, one at a time |
| **Terms** | builds and extends `docs/nl/TERMEN.md` from the glossary ids and symbols | `data/glossary/`, `data/symbols.json` | its own account's section of TERMEN.md | either, once at the start, then rarely |
| **Translator** | one lecture, or a batch of 5 to 10 short High School lessons | the English `.mdx`, TERMEN.md, STIJL.md | `content-nl/…`, then runs `content:check` on its pages | both |
| **Reviewer** | fresh session, English and Dutch side by side (§6 step 3) | both files, TERMEN.md, STIJL.md | `reviews-nl/…` | both |
| **Fixer** | applies a review's findings, sets `status: reviewed` | the review and the page | the page | A only (on B the translator fixes its own batch, so B stays at two agents) |

### 7.3 How many agents each account runs, phase by phase

| Phase | Account A (max 3) | Account B (max 2) |
|---|---|---|
| 0 and 1a, at the same time | 1 code agent on Phase 1a (route design, D8 test, foundation), plus 1 translator on the pilot pages once the loader is in (2 in total) | 1 speech agent on Phase 0; dev server open to listen to it |
| 1b Terms and speech | | 1 terms agent, then 1 speech agent (1 at a time; the dev server may run) |
| 2 Pilot | 1 translator + 1 reviewer (2): keep it small so the numbers are clean | 1 translator + 1 reviewer (2) |
| 3 Bulk | **2 translators + 1 reviewer**, or 1 translator + 1 reviewer + 1 fixer when reviews pile up (3) | **1 translator + 1 reviewer** (2); the dev server closed while they work |
| 4 Finish | 1 code/test agent and the browser tests (1 to 2) | 1 reviewer for leftover pages (1) |

Rules for the agent loop in Phase 3:
- A reviewer never reviews a batch its own session translated (fresh session, as in rule 10).
- Each translator owns one lecture or batch; two translators never touch the same course at once, so they never edit the same file.
- On A, a translator that finishes starts the next batch at once; the reviewer works one batch behind. On B, translator and reviewer leapfrog the same way.
- One commit per reviewed batch, then push (TASKS.md rule 4). On B, wait for the commit check to finish before the next commit.

### 7.4 How much one window gets done (estimate, to be measured in the pilot)

Measured in the problem-set run (TASKS.md, 2026-11-27): about **34,000 tokens per 1 % of the 5-hour limit** (two Opus writers, 305,000 tokens, 9 %), and the rule is to stop at 85 %.

An average English page is about 4,000 words including formulas and YAML (3.33 million words / 835 pages), about 6,000 tokens.

| Step per page | Tokens (estimate) |
|---|---|
| Translator: English page, share of TERMEN/STIJL, Dutch output, `content:check` output | about 25,000 |
| Reviewer: both pages, guides, review file | about 20,000 |
| **Per page** | **about 45,000, roughly 1.3 % of a 5-hour limit** |

| | Account A | Account B |
|---|---|---|
| Pages a window could take on tokens alone (85 % / 1.3 %) | about 60 | about 60 |
| Realistic, after fixes, re-runs, coordination | **about 30** (the usage limit sets the pace) | **about 20** (the CPU sets the pace: only two agents and slow commit checks) |

The pilot (Phase 2) replaces these guesses with measured tokens per page and minutes per commit check on B. The weekly limit is likely to bite before the 5-hour limit: record each account's weekly percentage at the end of every window in TASKS.md.

### 7.5 Who owns what (no file is edited by both)

| Area | Owner |
|---|---|
| All code: `app/`, `components/`, `lib/` (except below), `scripts/`, `next.config.ts`, `.githooks/`, `package.json` | A |
| Read-aloud code: `lib/speech.ts`, `lib/read-text.ts`, `lib/voices.ts` and a new `lib/speech-nl.ts` (Phase 0 and 1b only; after that, changes are a change request to A) | B |
| `lib/i18n/nl.ts` (interface texts, after A has made the dictionary in 1a) | B translates, A owns the file's structure |
| `docs/nl/TERMEN.md`, `docs/nl/STIJL.md` | B writes them; each account adds terms only in its own section |
| `data/symbols-nl.json` | A |
| `data/glossary-nl/` | B |
| `content-nl/year-0/` (High School), `content-nl/year-3/`, `content-nl/year-5/` and their `reviews-nl/` | B |
| `content-nl/year-1/`, `content-nl/year-2/`, `content-nl/year-4/` and their `reviews-nl/` | A |
| Merging into `main`, deploying | A (as now) |

| | Account A | Account B |
|---|---|---|
| Pages | **521** (Year I 166, Year II 184, Year IV 171) | **314** (High School 122, Year III 106, Year V 86) |
| Words | 1.97 million | 1.36 million |
| Other work | all foundation code, symbols, merges, builds, browser tests | speech, term list, style guide, glossary, interface texts |

If the pilot shows B is faster or slower than expected, move one year. Year V is the easiest to move: it is small and self-contained.

### 7.6 How they coordinate
Exactly as in the problem-set run: each account on its own branch (`nl/a` and `nl/b`), the `TASKS.md` status board and "Change requests", pull before work, push after every commit, A merges into `main`. A new section "Dutch translation" goes into TASKS.md when the owner approves this plan, with one checklist line per lecture or High School block.

**Order between the two:** at the owner's go, A starts Phase 1a and B starts Phase 0 and then 1b, at the same time. Before either writes speech code, both confirm the speech interface of §3.7. B's first translations (Phase 2) need A's Phase 1a loader and parity check; until A has pushed those, B works on the term list, the glossary and the interface dictionary.

**Each window, both accounts:**
1. `git pull`, `git fetch origin`, read TASKS.md (rules 1 and 2). Note the 5-hour and weekly percentages at the start.
2. Mark the batches you are starting as `- [~]` and push.
3. Run the agent loop of §7.3 with no more agents than your computer's limit.
4. Commit and push each reviewed batch.
5. Stop starting new batches at 85 % of the 5-hour or weekly limit. Write a "Resume here" note (pages done, tokens per page this window, minutes per commit check on B), commit, push.

### 7.7 The old repository is frozen (owner decision 2026-11-30)
- `stefan123-physics/open-cosmology-en-nl` is the only working repository, for English and Dutch work alike. English fixes are made here.
- **Nothing more is pushed to the old `stefan123-physics/open-cosmology`, by either account.** Both computers have its push address set to `DISABLED`. The owner may archive it on GitHub, but **not before the switch**: the live site's "Report a mistake on this page" link opens an issue there, and an archived repository takes no new issues.
- Its branch `run/b-806-8962` received copies of the two `main` commits of 2026-11-30 at 10:31 (back-to-top button, this plan). No pull request is opened from it. Account B's one-time check (EN-NL-SETUP.md) found one file on it that is not here: `audits/reviews/fable-re-review-plan.md` (2026-11-28); at the owner's request it was copied here the same day, so nothing on the old repository is missing here.
- opencosmology.eu keeps serving the old Vercel project's last deployment until the switch. The switch comes early: as soon as Phase 1a is merged and the English site is unchanged (EN-NL-SETUP.md, "The switch").

## 8. How long (rough, to be redone after the pilot)

| | Account A | Account B |
|---|---|---|
| Foundation and checks (Phases 1a, 4) | 7–12 windows | |
| D8 test: one Dutch lesson built on first visit on a preview (§3.10) | 1 window | |
| Speech and term list (Phases 0, 1b) | | 4–7 windows |
| Symbols: `data/symbols-nl.json` (meanings and spoken names; most of the 694,000 words of symbols and glossary) | 4–8 windows | |
| Glossary: `data/glossary-nl/` (about 173,000 words) | | 2–4 windows |
| Interface texts: `lib/i18n/nl.ts` (about 80 files of text; A makes the dictionary structure inside 1a) | | 1–2 windows |
| Pages (§7.4: about 30 a window on A, 20 on B) | 521 pages: 16–30 windows | 314 pages: 12–24 windows |
| **Total** | **28–51 windows** | **19–37 windows** |

About **47 to 88 five-hour windows in total**. The estimate of 2026-11-29 (40 to 80) left out the symbols and glossary, which together are about a fifth of all the words (694,000 of about 3.3 million), the interface texts and the D8 test (pointed out by Account A, 2026-11-30).

The order of work, stage by stage (both accounts work at the same time):

| Stage | Account A | Account B |
|---|---|---|
| 1 | Route design (§3.1a), D8 test, then Phase 1a foundation | Phase 0 (browser-translation speech), then 1b (terms, style guide, Dutch speech) |
| 2 | Finish 1a; pilot 8.286 Lectures 1–3; owner reads the pilot | Pilot High School Block 1; glossary and interface texts; owner reads the pilot |
| 3 | Redo this estimate; switch opencosmology.eu to this project once 1a is merged (§7.7); symbols; Year IV starts | Rest of the High School (first release: button live) |
| 4 | Year IV, Year I | Year III |
| 5 | Year II | Year V; then help A if ahead |
| 6 | Phase 4: tests on a sample, deploy | Leftover reviews; Dutch screen-reader checks with the owner |

At two to three windows a day per account that is about 2 to 4 weeks, but only if the weekly usage limit allows that many windows; it is more likely to set the pace than the 5-hour limit, so plan on longer. After the pilot, turn this into dates using the weekly percentage each window costs.

## 9. Risks and how this plan meets them

| Risk | What prevents it |
|---|---|
| A translation changes a formula, number or answer | The parity check (§3.4) fails the build |
| The two computers translate the same term differently | Term list first, one owner per section, owner merges terms |
| English pages are corrected later and the Dutch page stays wrong | `translatedFrom` hash and the "English changed" warning |
| Deployment too big for Vercel's free plan | Dutch lessons built on first visit (§3.10) |
| Saved progress lost when switching language | Same slugs, English card ids, same glossary ids |
| This PC freezes or the commit check crawls | At most 2 agents, no full builds on B, larger commit batches |
| An AI-banned Dutch source gets into a session | Term list made without them; owner reads Dutch sources by hand |
| Dutch reads like a translation | Style guide, reviewer, owner spot check, guide improved after the pilot |

## 10. Decisions (decided by the owner 2026-11-30)

Decided as recommended unless the line says otherwise.

- **D1** Do Phase 0 only, or the full Dutch site? **The full site**, with Phase 0 first on B and Phase 1a at the same time on A (§2). (Confirmed by the owner's go, 2026-11-30.)
- **D2** Addresses: **`/nl/…` with English slugs** (or Dutch slugs, which break shared progress and need redirects).
- **D3** **"je"** or "u".
- **D4** Decimal comma: **comma in text and formulas on Dutch pages, thin space for thousands**, with Account A's refinement: `{,}` becomes a thin space before decimal points become commas, only in `<Formula tex>` and inline `$…$`, read aloud as "komma" (§3.5).
- **D5** Titles of MIT lectures and sources: **stay English**.
- **D6** English term in brackets at first use on a page: **yes**.
- **D7** Checking: **AI reviewer on every page, owner reads 1 in 20**.
- **D8** Vercel: **Dutch lessons built on first visit**, on condition that Account A's test early in Phase 1a passes (function size, first-render time, ISR limits; §3.10). Otherwise the owner chooses again. **Replaced 2026-12-03:** on Vercel Pro, translated Dutch lessons are prerendered at build time (§3.10).
- **D9** Dutch PhET simulations (PhET publishes `_nl` versions; about 130 MB more): **later, after the High School is translated**.
- **D10** Models for translator and reviewer: **measured in the 8.286 pilot**: a cheaper translator with an Opus reviewer against Opus for both; the cost per page and the quality decide (§6).
- **D11** Homepage hint for Dutch browsers: **yes, a small bar, no automatic redirect**.
- **D12** Glossary in Dutch: **yes** (it is where VWO readers will look up words).
- **D13** `/wonder`: **the owner translates it, or it stays English**.
- **D14** The split 60/40 and the year assignment of §7.5: **as proposed, revisited after the pilot**.
- **D15** Account A's computer runs the 3 agents and every full build: **yes** (16 GB RAM, measured, §7.1), on one condition: A first measures the peak memory and time of one full `npm run build` with the dev server and browser closed.
- **D16** Agents per account (§7.3): **A at most 3 (2 translators + 1 reviewer), B at most 2 (1 translator + 1 reviewer)**, the same limits as the problem-set run.
