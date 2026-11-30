# Pilot: 8.286 Lectures 1 to 3 in Dutch, two translator models (Account A, 2026-11-30)

DUTCH-PLAN.md D10 and §6: Account A compares **a cheaper translator with an Opus reviewer** against **Opus for both**, on the same pages, before the bulk of the university years. This is Account A's half of the Phase 2 pilot (Account B's half: [PILOT-HS1.md](PILOT-HS1.md)).

## What was done

The four lessons of 8.286 Lectures 1 to 3: `inflation-overview`, `eternal-inflation` (Lecture 1), `anthropic-multiverse` (Lecture 2), `doppler-effect` (Lecture 3). 8,709 English words with formulas and YAML, about 2,200 per page. Problem Set 1 (Lecture 3) was left for later.

- **Arm S:** one Sonnet agent translated all four pages. **Arm O:** one Opus agent translated the same four pages, at the same time, with the same brief (docs/nl/tools/TRANSLATOR.md plus an 8.286 note), the same term extract (TERMEN.md decisions, the 180 glossary terms that occur in the four pages, both accounts' additions) and the same parity runner (`scripts/nl-parity-dir.mts`).
- Each set was reviewed by its own **Opus reviewer in a fresh session**, with docs/nl/tools/REVIEWER.md. The reviewer was **not told which model translated**.
- Both sets passed the parity check (components, formulas, inline maths, sections, every number) before review.

## Result

| | Arm S (Sonnet translator) | Arm O (Opus translator) |
|---|---|---|
| Translator, tokens | 159,700 | 162,700 |
| Translator, minutes | 3.8 | 5.4 |
| Reviewer (Opus), tokens | 181,900 | 177,600 |
| Reviewer, minutes | 4.7 | 3.6 |
| **Errors** (meaning, physics, numbers) | **3** | **0** |
| **Minor** (language, terms, brackets, calques) | **53** | **25** |

- **The Sonnet translator saves almost nothing:** 2 % fewer tokens, because the agent's cost is mostly reading the guides, the term extract and the English page, which is the same for both models.
- **Its three errors all changed the physics:** "in time" (soon enough) became "in de tijd" (over time), which removes the point of the horizon argument; "like masses attract" became "gelijke massa's" (equal masses) instead of masses of the same sign; the universe "coasting" on the Big Bang's momentum became "uitgleiden". A cheaper translator would need a second review round, which costs more than it saves.
- **Arm O's 25 minor findings** were calques, pronoun gender, brackets and compound spelling. All 25 were fixed by the same translator agent (about 13,000 tokens, 1 minute), none declined.
- **Usage:** both arms together (two translations, two reviews, the fixes and the orchestration) took the weekly limit from 89 % to 90 % and the 5-hour window from 11 % to 17 %. For one arm alone: about **0.1 % of the weekly limit and 0.75 % of a 5-hour window per page**, close to Account B's High School figures (0.15 % and 1.2 %).

**Decision for the bulk (D10): Opus translates and Opus reviews.** The owner may overrule it.

## Terms settled in the pilot

Added to Account A's section of TERMEN.md: de Hubbleparameter for "Hubble expansion rate" (decision 16, not "uitdijingstempo van Hubble"), de kanteling (tilt) for the spectral tilt, gestreept (dashed) and gestippeld (dotted) in captions, de topquark, de quantumzwaartekracht, de voorgeschiedenis (prequel), inflerend / infleren, de Dopplerverschuiving, de verklaring als laatste redmiddel, de halveringstijd, de verdubbelingstijd, het stelsel (frame).

## Not checked yet

- **The owner's spot check** (D7). Suggested: `inflation-overview` (the longest, with Guth's two "wonders" and the later developments).
- Problem Set 1 (Lecture 3) and the pages' Dutch read-aloud.

## The bulk run that followed (2026-11-30, same day)

With the owner's go, Account A translated the other 39 lessons of 8.286 (Lectures 4 to 23) the same way: Opus translators in batches of three or four lessons, up to three agents at a time, a blind Opus reviewer per batch, the translator applying the review, one commit per batch. **All 44 lessons of 8.286 are now in Dutch and reviewed.** The reviews found **6 errors** in the 39 lessons (a quiz choice that said the opposite, a right answer made stronger, "no single" made absolute, "fun to talk about" turned into "entertaining", a standing-wave condition garbled, "in the first place" read as "first and foremost"), all fixed, and about 200 minor findings (missing English brackets, calques, pronouns, bracket chains, "met" for a factor), all fixed or declined with a reason. Terms decided along the way are in Account A's section of TERMEN.md. Cost: the weekly limit went from 90 % to 94 % for the 39 lessons, about 0.1 % per page with Opus for both; the 5-hour window from 17 % to 48 %, about 0.8 % per page.

Lessons for the next courses: give every batch the decisions of the earlier batches (TERMEN.md, Account A additions); the reviewer must check that a sentence reworded to pass the parity check kept its meaning; the parity check now accepts an English bracket term with a digit ("(3-sphere)").
