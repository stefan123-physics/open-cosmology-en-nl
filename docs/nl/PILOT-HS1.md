# Pilot: High School Block 1 in Dutch (Account B, 2026-11-30)

DUTCH-PLAN.md Phase 2 says: translate a pilot, measure the cost per page, let the owner read a sample, adjust the guide, and redo the plan's estimates with real numbers. This is Account B's half of the pilot (Account A's half is 8.286 Lectures 1 to 3).

## What was done

All 12 pages of High School Block 1 (`content-nl/year-0/hs-1/`): the 11 lessons (1.1 to 1.11, including "Towards the universe") and the practice set. 40,954 English words with formulas and YAML, about 3,400 per page (the site's average is about 4,000).

Per batch of three pages: one translator agent (Opus) writes the drafts; a stand-in parity script (below) and `content:check` run; an independent reviewer agent (Opus, fresh session) reads English and Dutch side by side and writes `reviews-nl/year-0/hs-1/<slug>.md`; the translator applies the review; the script and `content:check` run again; `status: reviewed`, commit, push. Never more than two agents at a time on this PC (one translating, one reviewing or fixing).

## What it cost (measured)

| | Batch 1 (1.1-1.3) | Batch 2 (1.4-1.6) | Batch 3 (1.7-1.9) | Batch 4 (1.10, 1.11, practice set) |
|---|---|---|---|---|
| Translator, tokens | 149,000 | 162,000 | 177,000 | 194,000 |
| Reviewer, tokens | 150,000 | 163,000 | 179,000 | 176,000 |
| Fixes after review, tokens | 48,000 (two rounds: a term change, then the review) | 29,000 | 18,000 | 18,000 (plus capitals in all 12 pages) |
| Translator, minutes | 5 | 5 | 6 | 7 |
| Reviewer, minutes | 3 | 3 | 3 | 3 |

- **About 120,000 agent tokens per page** for translation, review and fixes together (57,000 translating, 56,000 reviewing, 10,000 fixing).
- **Usage limits:** the 5-hour limit went from 13 % to 28 % for all 12 pages, including the orchestration in the main session: **about 1.2 % of a 5-hour window per page**. The weekly limit went from 58 % to 60 %: **about 0.15 % of the weekly limit per page.** So, unlike the plan's guess, the 5-hour limit sets the pace, not the weekly one.
- **Time:** the 12 pages took about 85 minutes of wall-clock time with two agents in parallel, about 7 minutes per page. On this PC the agents never strained memory; `content:check` (80 seconds) ran only between batches.

## What the reviews found

| | Errors (meaning, physics, numbers) | Minor (language, terms, style) |
|---|---|---|
| Batch 1 | 1 | 30 |
| Batch 2 | 1 | 34 |
| Batch 3 | 1 | 35 |
| Batch 4 | 0 | 35 |

- **No number or formula error reached a review:** the parity script found none after the translators' own checks. The three errors were all wording that changed the physics: acceleration called an amount of change instead of a rate, "5,0 m hoog" for "5.0 m up the ramp", and a negative velocity "die groter wordt" (which, for a negative number, means towards zero).
- **The most common minor findings:** the English term in brackets missing at first use; calques of English phrasing; abbreviations; "hetzelfde bedrag"; the gender of pronouns; capitals of the Earth, Moon and Sun. Each one that came back went into STIJL.md §5a, and later batches had fewer of them.
- **Every review finding was fixed** except one, declined with a reason (a neuter "het" that is correct Dutch).

## What changed in the guide because of the pilot

- **Decision 8, speed and velocity:** "both snelheid" could not carry lesson 1.2, which is about the difference. Now velocity is "de snelheid" (with a sign or direction) and speed is "de baansnelheid" where the English contrasts them; loose uses and a galaxy's recession speed stay "snelheid".
- **Words in formulas:** English words in a stand-alone `\text{}` (and written-out unit words like "light-year") are translated, so a Dutch page shows no English formula; unit symbols and subscript labels never. Account A's parity check needs the same exception (change request in TASKS.md).
- **STIJL.md §5a**, a list of mistakes the reviews found more than once; plus rules for number lists (semicolons), moments in time ("bij t = 14 s"), "Galilei", feminine forms, celestial bodies with capitals, "omlooptijd" and "periode".
- **New terms** chosen in the pilot (de worp, de werpsnelheid, de plaats-tijdgrafiek, de remweg, het relativiteitsprincipe van Galilei and about 80 more) are in TERMEN.md's "Account B additions" (38 rows) for the owner to check.

## The stand-in parity check

Until Account A's parity check is in `content:check`, a script outside the repository compared each Dutch page with its English page: every component and its fixed attributes (Formula tex, cite, at; Plot expressions, domains, parameters, coordinates; Answer values, tolerances, variables), inline maths, `##` headings, quiz counts, and every number in the prose and in the translated frontmatter fields (thousands separators removed, a Dutch decimal comma read as a point). It caught nothing in the final pages, but during the pilot it needed four fixes of its own (number lists, a decimal comma read as a thousands separator, source titles in the frontmatter, a four-letter word taken for a unit).

## Not checked yet

- **The pages have not been seen rendered.** The `/nl` routes return 404 in `next dev` on `nl/b` (change request to Account A). `content:check` and the script check structure, not how the MDX compiles or how the longer Dutch graph labels fit on a phone (`test:labels`).
- **The owner's spot check** (D7: about 1 page in 20). Suggested: lesson 1.2 (speed and velocity, where decision 8 matters most) and the practice set.
- **Dutch read-aloud** on these pages, once the routes and A's player change (Phase 0 change request) are in.

## What this means for the estimate (DUTCH-PLAN.md §8)

High School pages are a little shorter and simpler than university pages; the estimate below scales the pilot by about 1.3 for the university years.

| | Plan (before the pilot) | From the pilot |
|---|---|---|
| Cost per page | about 45,000 tokens, 1.3 % of a 5-hour window | about 120,000 agent tokens, but only about 1.2 % of a 5-hour window (High School), about 1.6 % (university) |
| Pages per 5-hour window, Account B | about 20 | about 40 (time: 7 minutes per page with two agents; usage would allow about 60) |
| Account B's 314 pages | 12 to 24 windows | about 8 to 10 windows |
| Weekly limit | expected to set the pace | about 0.15 % per page (about 50 % of a week for Account B's 314 pages): it matters over a week, but each 5-hour window fills first |

Account A should measure its own half (8.286, with three agents and the cheaper-translator comparison of D10) before the plan's §8 is rewritten.
