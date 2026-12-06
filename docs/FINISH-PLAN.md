# Finish plan: the rest of the Dutch site

Written 2026-12-05 by Account B (working alone since issue #9). This plan covers what is left of the translation after the lessons, the glossary and the Review page. When something here is done, tick it here, and add a line to the Account B resume note in [TASKS.md](../TASKS.md). Background and decisions: [DUTCH-PLAN.md](DUTCH-PLAN.md). Terms: [nl/TERMEN.md](nl/TERMEN.md). Style: [nl/STIJL.md](nl/STIJL.md).

## Where things stand (2026-12-05)

| Part | State |
|---|---|
| Lessons and problem sets | All 835 in Dutch. `content:check` gives 0 warnings, so no Dutch page is behind its English page. |
| Glossary of difficult words | Every word has a Dutch version (`data/glossary-nl/`). `/nl/glossary` is indexed. |
| Review page, About, Privacy, Accessibility, Offline | In Dutch. |
| Maths in summaries, quizzes, choices, flashcards, mistake hints | In `$…$` in every course, in both languages. |
| **Course and year texts** | **English on /nl.** Course titles, descriptions, lecture lists, chapters and themes (28 `_course.json`), plus the year titles and subtitles (6 `_year.json`). Because of this, `/nl`, `/nl/courses`, `/nl/highschool` and every `/nl/courses/<course>` page have `noindex`. |
| **Symbol meanings** | **English on /nl.** `data/symbols-nl.json` holds only the Dutch names of 89 Greek letters and no meanings. `data/symbols.json` has 4,497 symbols with 28,154 meanings (25,608 different texts, about 322,000 words). The tap-to-explain popups and "Symbols on this page" show English, and `/nl/symbols` and its year pages are English copies with `noindex`. |
| **Dutch read-aloud of symbols** | The code exists (`lib/speech-nl.ts`). For a symbol without a Dutch `spoken` name, it puts the English name into Dutch word by word. 3,114 symbols have a spoken name that differs from their written name, and none of these has been checked in Dutch. |

## Phase 1: course and year texts

**Goal:** every text of the course and year pages in Dutch. Then `/nl`, `/nl/courses`, `/nl/highschool` and the course pages lose `noindex` and go into the sitemap with their English pair.

**Size:** about 5,500 words.
- 28 course titles and descriptions.
- 641 lecture titles.
- 62 chapter titles.
- 32 themes (title and blurb).
- Course notes, and 6 years (title, description, `short`).

One window.

**1a. Format and loader (code).**
- A Dutch overlay file next to each English one: `content-nl/<year>/<course>/_course.json` and `content-nl/<year>/_year.json`. It holds only what is translated:
  ```json
  {
    "translatedFrom": "<hash of the English file's texts>",
    "title": "…", "description": "…", "notes": "…",
    "syllabus": { "<lecture>": "<Dutch title>" },
    "chapters": { "<English chapter `from`>": "<Dutch title>" },
    "themes": [{ "title": "…", "blurb": "…" }]
  }
  ```
- Ids, slugs, lecture numbers, URLs, instructors, terms and theme lecture lists are never copied. They always come from English, so a Dutch file cannot break the structure.
- `lib/content-nl.ts` gets `localCourse(course, lang)` and `localYear(year, lang)`, used by `CoursePage`, `ProgrammeView`, `HomeView`, the High School overview, the header and phone menu (year `short`), the footer, link bars and search (`/nl/search-index.json`).
- `content:check` rules:
  - every syllabus key is a real lecture of the course, and every chapter and theme index exists;
  - a missing Dutch title is a warning;
  - a stale `translatedFrom` (hash over the English titles and texts) is a warning, as for lessons;
  - no em dash;
  - `$…$` in a title must equal the English (parity).
- An `npm run nl:hash` mode for course files (`-- course 8.286`).

**1b. Translate.**
- One Opus agent per group of courses: High School; Year I; Year II; Years III to V. At most 2 at once.
- Each agent reads TERMEN, STIJL and the course's Dutch lessons, so lecture titles match the Dutch page titles where a lecture has one page with the same title. MIT's lecture titles that are names of lectures, not pages, are translated freely.
- Course names keep their MIT number ("8.286 Het vroege heelal").
- An independent Opus reviewer per group writes `reviews-nl/courses/<course>.md` (one file per course, findings table as for lessons). Then fix the findings and add a Resolution section.

**1c. Open to search engines.**
- Remove `noindex` from `app/nl/page.tsx`, `app/nl/courses/page.tsx`, `app/nl/highschool/page.tsx` and `components/course/CoursePage.tsx`, and remove the `lang="en"` marks on course texts.
- Add hreflang pairs in their metadata and in `app/sitemap.ts`.
- `/nl/courses` gets a Dutch title ("Het programma").

**1d. Done when:**
- no English course or year text is left on `/nl` (check one page per year in the browser at 375 px and 1400 px);
- `content:check` has 0 errors and 0 warnings;
- `npm run build` passes;
- the sitemap lists the Dutch course pages;
- the merge into `main` is pushed.

## Phase 2: symbol meanings and the symbol pages

**Goal:** a Dutch reader sees every symbol meaning in Dutch: popups, "Symbols on this page", `/nl/symbols` and its year pages. Then the symbol pages lose `noindex`.

**Size:** about 25,600 different meaning texts, about 322,000 words. Most are short and many are near repeats (the same letter scoped to many pages). This is the largest job left: estimate 4 to 6 windows.

**2a. Format first (code, before any translation).**
- [x] **Done 2026-12-05.** `data/symbols-nl.json` holds only `name`/`spoken`; meanings in `data/symbols-nl/<course>.json` (`general.json` for unscoped ones), read by `lib/symbols-nl-meanings.ts`; an optional Dutch `unit` where the English unit has words. Shape in DUTCH-PLAN.md §3.7 point 4. `data/symbols-nl/` is in `outputFileTracingIncludes` (next.config.ts), since Dutch symbol pages are built on first visit.
- `lib/symbols-nl.ts` imports `data/symbols-nl.json` into the browser bundle (for the spoken names). With 25,000 meanings in the same file the bundle would grow by several MB.
- So split the file:
  - `data/symbols-nl.json` keeps only `name` and `spoken` per entry (browser);
  - the meanings move to `data/symbols-nl/<course>.json` (server only, read by `lib/symbols-nl-meanings.ts`).
- The key stays the first 8 hex of the SHA-1 of the English meaning text, so a changed English meaning shows as stale.
- A meaning without `pages` or `courses` goes in `data/symbols-nl/general.json`. A meaning scoped to several courses goes in the file of its first course.
- Update the shape in DUTCH-PLAN.md §3.7 point 4.

**2b. Wire it up (code).**
- [x] **Done 2026-12-05.** Lessons ("Symbols on this page", popups, unit line) use `symbolsOnPage(page, href, lang)` (`localSymbolText` in `lib/symbols.ts`): Dutch meaning, name, unit and spoken name where translated, else English marked `lang="en"`. `/nl/symbols` and `/nl/symbols/year-N` are Dutch pages (`components/symbols/SymbolsIndexView.tsx`, `SymbolsYearView.tsx`, `SymbolCard`, `GreekPrimer` and `UsedIn` take `lang`) with a progress note; their lesson lists load `/nl/symbols-usage.json` (Dutch titles, /nl addresses). `content:check` (`checkSymbolsNl`): stale key warning; wrong file, unknown id or field, TeX/`$`/backslash/em dash errors.
- **The tool:** `npm run -s symbols:nl -- <course>` (still to translate, tab-separated with key, English text, unit, name, spoken), `-- --all` (counts per file: 25,992 meanings in 29 files on 2026-12-05) and `-- --write <course> <tsv>` (merges `<entry id> TAB <key> TAB <Dutch text> [TAB <unit> [TAB <name> [TAB <spoken>]]]`, refuses the whole file on any wrong line, writes sorted, one meaning per line).
- **2e is automatic:** `/nl/symbols/year-N` is `noindex`, out of the sitemap and disallowed in robots.txt until every meaning on it is complete (`dutchYearProgress`), then indexed with an hreflang pair; `/nl/symbols` follows once all years are (`dutchSymbolPages`). Only left for 2e: consider prerendering the Dutch year pages once they are Dutch (`generateStaticParams` in `app/nl/symbols/[year]/page.tsx` returns none today).
- `components/PageSymbols.tsx`, the symbol popups (`lib/symbols.ts`), the `unit` line and `/nl/symbols` (+ `[year]`) use the Dutch meaning where there is one.
- They show the English one, marked `lang="en"`, where there is none.
- `/symbols-usage.json` gets a Dutch twin like `/nl/glossary-usage.json` if the year pages need Dutch lesson titles.
- `content:check`:
  - warns on stale Dutch meanings (already there: `checkSymbolsNl`);
  - errors on a Dutch meaning with TeX, `$` or an em dash;
  - a new tool `npm run -s symbols:nl -- <course>` lists the meanings still to translate with their keys, as `glossary:nl` does.

**2c. Translate, course by course, in reading order.** [x] Done 2026-12-05.

**Progress (Account B, 2026-12-05):** done, each with an independent review in `reviews-nl/symbols/<course>.md` (findings fixed): High School (hs-0 to hs-8), Year I (8.01, 18.01, 8.02, 18.02), Year II (8.03, 18.03, 8.033, 18.06, 8.04), Year III (8.044, 8.05, 8.06), Year IV (8.286, 8.07, 8.08, 8.09), Year V (8.902, Ferreras, 8.962) and `general.json`: **all 25,992 meanings, 2c done.** Known limit: one Dutch unit serves every English meaning with the same text, so where two pages share a text but not a unit (r-vmax, lambda-obs, m), the unit with words shows on both; give one English text its own wording if that matters. Method that worked: the briefs in docs/nl/SYMBOLS-BRIEFS.md (their rules are summed up in "Shared choices" below); one Opus translator per course, then one Opus reviewer who fixes through `--write`; about 0.5 % of the weekly limit per course.

**Shared choices settled by the reviews** (use them for the rest; the reviews have the details): "the cosmology note" = "het kosmologiekader"; speed = "snelheid", "baansnelheid" only where the Dutch lesson of that page says it; weight = "zwaartekracht"; −GMm/r = "gravitatie-energie", mgh = "zwaarte-energie"; Hubble's law = "de wet van Hubble"; "bij t = 0"; rate of change = "de veranderingssnelheid", a 1/s decay or growth rate = "de vervalconstante" / "groeiconstante", spatial fall-off = "de afnameconstante", "tempo" only in "uitdijingstempo" and TERMEN's own "-tempo" rows; "het magnetisch veld" (never "magneetveld"); "de azimutale hoek" (never "azimuthoek"); "vierdemachts-" (never "kwartisch"); "de elektrische / magnetische veldconstante"; "Gausseenheden"; quiz distractor = "een verkeerd antwoord in de quiz"; "zonder pijl zijn grootte" for a vector letter written alone; kick = "de tik"; "Dirachaakjes"; "de linker / rechter singuliere vector"; target = "trefplaat" (8.04, 8.044) or "doelwit" (8.033, 8.06); statistics rms = "de wortel uit het gemiddelde kwadraat (rms)", AC rms = "effectief (rms)".

**Found and fixed on the way:** five 8.03 English meanings had been cut off at a "|" (lambda, psi, Gamma, I-1-loop, I-2-loop), restored; Dutch read-aloud fell back to "t index i" for t_i: `pageSpoken(page, "nl")` now puts the English per-page spoken name into Dutch ("t begin"), and the "In woorden" panels pass the language.
1. High School.
2. Year I (8.01, 18.01, 8.02, 18.02).
3. Year II.
4. Year III.
5. Year IV.
6. Year V.
7. Finally `general.json`.

How to work:
- One Opus translator and one independent Opus reviewer per course (Sonnet is enough for the reviewer on the High School and Year I, where meanings are short and plain).
- At most 2 agents at once on this PC.
- Rules for the meanings:
  - plain Dutch text with Unicode symbols, never TeX;
  - units stay SI symbols;
  - decimal comma in prose;
  - the term from TERMEN, and the same wording as the Dutch lesson where the meaning paraphrases it.
- Reviews go to `reviews-nl/symbols/<course>.md`.
- Commit one course at a time; the hook runs `content:check` and `calc:test`.
- Merge into `main` once per window.

**2d. Spoken names.** [x] Done 2026-12-06 (Account B), differently from the plan below: `dutchName` (lib/speech-nl.ts) already puts about 1,930 of the 3,114 English spoken names into correct Dutch word by word, and most of the rest differ only by Greek letters or written subscript abbreviations (vac, rec, dec, eff), which Dutch says as written. The 54 symbols whose fallback left a real English word now have a Dutch `spoken` in `data/symbols-nl.json` (rightleftharpoons "is in evenwicht met", binom "boven", T-rt "T heen en terug", M-TO "M afbuig" and so on), following TERMEN; English loan terms TERMEN keeps (reheating, free-streaming) stay. Reproduce the check: run `dutchName` over every entry's `spoken` without a Dutch one and list words left unchanged that are not Greek, abbreviations or names. Not done: a spot check of read-aloud in a browser (Phase 4, real voices).
- With the meanings of each course, the translator fills the Dutch `spoken` name for every symbol of that course whose English `spoken` differs from its `name` (3,114 in all), following the Dutch rules of DUTCH-PLAN.md §3.7 ("H nul", "a punt", "hoofdletter R").
- `speechGaps(tex, "nl")` and the unit-letter check must stay clean.
- Spot-check read-aloud on three Dutch lessons per year in the browser (Linux has only espeak; the owner checks real voices, see Phase 4).

**2e. Open to search engines.** Remove `noindex` from `app/nl/symbols/page.tsx` and `app/nl/symbols/[year]/page.tsx`, and add them to the sitemap with their English pair.

**2f. Done when:**
- no symbol on a Dutch lesson shows an English meaning;
- `npm run -s symbols:nl` reports 0 to translate;
- `content:check` has 0 errors and 0 warnings;
- the build passes;
- the merge into `main` is pushed.

## Phase 3: checks and small leftovers

Each is a few tool calls to an hour; do them in any window with time left.

- [x] **Interface texts:** (read in full against STIJL.md 2026-12-06: `ex.after` was "Naar:" for "After:" (now "Na:"); the last lesson of each High School block is named "Op weg naar het heelal" as the Dutch lesson titles have it, not "Towards the universe"; "vóór de universiteit" for pre-university; "opgavenset" everywhere instead of "opgavenreeks"; "Woorden op deze pagina" and "Mijn woorden" as in the interface; out-of-date notes that word explanations are only in English removed; the "onderdeel/onderdelen" slashes rewritten. Left: the English and Dutch About both still say the High School lessons "are being written", which is out of date with 122 lessons; that is the owner's English wording. Flashcards: "flitskaarten" everywhere on the Dutch pages, as `lib/i18n/nl.ts` has it; the `#flashcards` anchor stays to match the English page; the full read against STIJL.md is still open) read `lib/i18n/nl.ts` once in full against STIJL.md (first drafts by Account A, never checked line by line). Same for `app/nl/about`, `app/nl/privacy`, `app/nl/accessibility` and `components/pages/OfflineView.tsx`. Privacy still says "flashcards" where the interface says "flitskaarten": choose one (TERMEN) and use it everywhere.
- [x] **`leadsTo` "why" texts:** (done 2026-12-06: the "where this leads" bars typeset `$…$` with `summaryHtml` (components/lesson/LessonPage.tsx; before this the 6 texts that already had `$…$` showed raw dollar signs); the 17 texts with TeX-like plain maths (`e^(λt)`, `k_BT`, `E_n`, `T_C/T_H`) are in `$…$` in both languages, Dutch hashes refreshed. Texts that only use readable Unicode (mc², m/s², S = k ln Ω) are left as they are. Not done: `content:check` does not yet check symbols or KaTeX in "why" texts) plain maths there (for example "A = LU", "c₁y₁ + c₂y₂") goes into `$…$` in both languages, as the summaries did. Check first that the "where this leads" bar renders TeX; if not, add it as `lib/summary.ts` does.
- [x] **18.06 summary symbols without a page meaning:** (done 2026-12-06: `pageTex` in lib/tex-scan.ts now reads the summary, which found 13 more pages in 8.01, 18.03, 8.03, 8.07, 8.08, 8.09 and 8.962; all have meanings now, new ones with Dutch text, and `V'''` is allowed as a form; a factorial after a command, `\ell!`, is now read "ell factorial" instead of leaving `\el`) change-of-basis-compression (j, v_j, λ_j), graphs-networks-incidence-matrices (k), projections-onto-subspaces (a_n), multiplication-and-inverse-matrices (a_ik, b_kj), solving-ax-b-complete-solution (U). Add the meanings. Then let `content:check` check summary symbols too, so this cannot happen again.
- [x] **Read-aloud of a transpose:** (done 2026-12-06: `^T`, `^{\mathsf T}`, `^\top` are "transpose" / "getransponeerd"; `^{T}` in braces stays a power because 8.05 writes S_z^{T} for the total, and integral limits `\int_0^T` stay "to T") `A^T` is read "A to the power tee". Add a rule in `lib/speech.ts` (and the Dutch twin) for `^T` and `^{\mathsf T}`: "A transpose" / "A getransponeerd".
- [x] **Tick the stale boxes in TASKS.md** (done 2026-12-06) that this plan replaces: the old Dutch Phase 1b lines (interface texts, read-aloud, glossary pages). Mark them done or point them here.

## Phase 4: only the owner can do these (also in OWNER-TODO.md)

- Phone checks of `/nl/review` and `/nl/glossary` (OWNER-TODO §16).
- After Phase 1: open `/nl` and two Dutch course pages on a phone and a laptop, and check that nothing English is left in the menu and the course lists.
- After Phase 2: Dutch read-aloud with a real Dutch voice (Windows "Frank", macOS or iOS "Xander"/"Claire") on three lessons with many formulas. The screen-reader checklist (docs/SCREEN_READER_TESTS.md) once in Dutch.
- Deploy `main` by hand after each phase.

## Order and time

| Phase | Windows (estimate) | Depends on |
|---|---|---|
| 1. Course and year texts | 1 | nothing |
| 2a–2b. Symbol format and wiring | 1 | nothing (can follow Phase 1 in the same window) |
| 2c–2d. Symbol meanings and spoken names | 4 to 6 | 2a–2b |
| 3. Checks and leftovers | spread over the windows above | nothing |
| 4. Owner checks | after each phase | the deploy |

Rules for every window:
- Branch `nl/b`, one commit per reviewed batch, never `--no-verify`.
- Before the merge: `content:check`, `calc:test`, `test:answers`, `test:parity` and `npx tsc --noEmit`. No local `npm run build` on the 8 GB Linux PC (owner decision 2026-12-06): Vercel builds when the owner deploys, and a failed build leaves the live site on its last good version. Build locally only after risky code changes (next.config.ts, routes, new components).
- Then push `nl/b` to `main`.
- Stop at about 90% of the usage window with a resume note in TASKS.md.
