Reviewer: Opus. Pair: content/year-N/_year.json / content-nl/year-N/_year.json (N = 0 to 5)

Compared: title, short, description of all six years. Structure: no extra keys; every `short` is at most 40 characters (longest: year 2, 39); no em dash.

| # | field | level | finding | suggested Dutch |
|---|---|---|---|---|
| 1 | year 0 title | error | "Physics and maths before university" became "... voor de universiteit": without the accent "voor" reads as "for" (physics for university), not "before". The `short` of the same file writes "Vóór Jaar I" correctly. | "Natuurkunde en wiskunde vóór de universiteit" |
| 2 | year 0 description | error | Same problem: "Pre-university physics" became "Natuurkunde voor de universiteit", which says "physics for university". | "Natuurkunde ter voorbereiding op de universiteit, op ongeveer vwo-niveau, van ..." |
| 3 | year 2 description | minor | "speciale relativiteit": TERMEN has "de speciale relativiteitstheorie", and the Dutch lessons use that form 180 times against 1. | "Trillingen en golven, de speciale relativiteitstheorie en ..." |
| 4 | year 3 title | minor | "Statistische en gevorderde quantumfysica" reads as statistical quantum physics; the English means statistical physics and advanced quantum physics (8.044/8.08 and 8.05/8.06). | "Statistische fysica en gevorderde quantumfysica" |
| 5 | year 3 short | minor | Same ambiguity in "Statistische en quantumfysica" (fits in 40 characters with the fix: 36). | "Statistische fysica, quantumfysica" |
| 6 | year 5 title | minor | "algemene relativiteit": TERMEN "de algemene relativiteitstheorie" (266 uses in the Dutch lessons against 1); the description of the same file already writes "relativiteitstheorie". | "Masterjaar: astrofysica en algemene relativiteitstheorie" |

Not findings: "Graduate" as "Master"/"op masterniveau" matches TERMEN ("graduate (course level): op masterniveau"); "calculus" as "analyse" matches TERMEN and the course titles of 18.01 and 18.02; the `short` of year 5 may keep "relativiteit" for length.

Counts: 2 errors, 4 minor.

## Resolution (2026-12-05, by the translator)

| # | what changed (or why not) |
|---|---|
| 1 | Year 0 title now "Natuurkunde en wiskunde vóór de universiteit" (decision 1). |
| 2 | Year 0 description now begins "Natuurkunde ter voorbereiding op de universiteit, op ongeveer vwo-niveau," (decision 1). |
| 3 | Year 2 description now "de speciale relativiteitstheorie". |
| 4 | Year 3 title now "Statistische fysica en gevorderde quantumfysica". |
| 5 | Year 3 short now "Statistische fysica, quantumfysica" (34 characters). |
| 6 | Year 5 title now "Masterjaar: astrofysica en algemene relativiteitstheorie". |
| extra | Decision 2: year 2 title now "Golven, relativiteitstheorie, het quantum en de wiskunde erachter". The `short` of years 2 and 5 keep "relativiteit": with "relativiteitstheorie" they would be 47 and 41 characters, over the 40-character limit. |
