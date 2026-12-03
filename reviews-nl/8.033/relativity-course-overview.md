Reviewer: Opus. Pair: content/year-2/8.033/relativity-course-overview.mdx / content-nl/year-2/8.033/relativity-course-overview.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the four leadsTo lines), every heading, the two Formula labels, the opening, the course road and lecture plan, the history slides, Einstein's 1905, the wave equation, both worked examples, the flashlight on the train, the key lessons, the later developments, the cosmology callout and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way; the dates (1678/1687, 1899/1879, 1905, 1916, 2015, 2019) and every number agree. Terms agree with the term extract and earlier Dutch pages: "de speciale/algemene relativiteitstheorie", "de ruimtetijd", "de gebeurtenis", "de impuls (momentum)" (decision 6), "het referentiestelsel (frame)" as the Dutch 8.01 and 8.03 pages, "de variatierekening", "de postulaten (postulates)" as the High School Block 8 pages, "de laplaciaan" (18.02), "de gammastraal", "de FRW-metriek", "de Schwarzschildmetriek" (decision 1), "het sterrenstelsel" (decision 12), "de oerknal" (decision 17), "Galilei-invariant" (TERMEN "de Galilei-invariantie"). No em dashes, no abbreviations, "de brownse beweging" and "het foto-elektrisch effect" spelled as the Woordenlijst has them; pronouns agree ("de vergelijking ... ze", "de ruimtetijd ... ze/haar", "het licht ... zijn snelheid", "de bal ... hem"). spotcheck.py: no hits.

Points the orchestrator asked about:
- "Galilei-*boost*" (third leadsTo line): accepted. *boost* is in italics as decision 21 asks, and the appositive "een overgang naar een stelsel dat met constante snelheid beweegt" is word for word the explanation the Dutch 8.286 page spacetime-interval gives at its first use ("een *boost*, de overgang naar een stelsel dat met constante snelheid beweegt"). The word does not occur in this page's body, so the leadsTo line is its first use and the explanation belongs there. The hyphen is needed to join a name to an italic English word. (Outside this pair: speed-of-light-michelson-morley has "Galilei-boost" without italics in a flashcard front and a Formula label; labels and fronts may not render italics, so that may be deliberate, but the owner may want one form.)
- Outer brackets removed from two asides: meaning unchanged in both. (1) "Dia 4 nummert het plan per bijeenkomst ... de zwarte gaten 23–26." The aside now reads as main text instead of a side note, a small change of emphasis only; it is needed because "het equivalentieprincipe (equivalence principle)" occurs nowhere else on the page and a term bracket may not stand inside a bracketed aside. (2) "Latere ontwikkelingen, na 2006: zwaartekrachtgolven (gravitational waves) ..." still labels the facts explicitly as later developments with their date (AGENTS.md rule 5), so the attribution survives without the brackets; again two first-use term brackets (gravitational waves, galaxy) forced it. Both accepted.
- "in de 17e eeuw" and "in de 18e eeuw" for "the 1600s" and "the 1700s": accepted and correct (the 1600s are the seventeenth century). STIJL §4's rule is about decades ("de jaren 1970"); for a century Dutch has no "de jaren 1600", and earlier Dutch pages already write "the 1800s" as "de 19e eeuw" (hs-4 entropy-and-the-second-law and ideal-gas-law, hs-7 thermal-radiation-and-photons, 8.286 black-body-radiation) and "the 1700s" as "de 18e eeuw" (hs-4 phase-changes). Digits where the English has digits, words where it has words: the same page writes "de negentiende eeuw" and "de twintigste eeuw" in words because the English does. Suggest adding this to STIJL §4.
- E&M written out: E&M does not occur on this page (the plan's item 4 is already written out in English); see the review of symmetry-galilean-invariance.
- "de elektriciteitsleer van het eerste jaar" for "first-year ... electricity": accepted. It is the usual Dutch name of the subject, and the English here says "electricity", not "E&M".
- "Galilei" (quiz 1 explanation, leadsTo): correct, STIJL §3.
- Slide quotes "jouw theorie hier" and "globaal uitdijende" are translated: right, they are not slips.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De weg door de cursus, plan item 1, "wat de lichtsnelheid (speed of light) doet bij een wisseling van stelsel" | minor | First body use of "stelsel" (frame) has no bracket; it comes only later at "referentiestelsel (frame)". "wisseling van stelsel" is also a little stiff. | "wat de lichtsnelheid (speed of light) doet bij een overgang naar een ander referentiestelsel (frame)", and drop "(frame)" in "Maar snelheid $c$ ten opzichte waarvan?" |
| 2 | De weg door de cursus, "Op deze site is de achtergrond colleges 2–3" | minor | "is" with a list of lecture ranges as predicate reads ungrammatically. | "Op deze site beslaat de achtergrond colleges 2–3, de kinematica 4–7, ..." |
| 3 | Geschiedenis, "de meeste vroege gemarkeerd met de MIT-cursussen" | minor | Elided noun and "gemarkeerd" read as a calque of "tagged". | "de meeste vroege stappen voorzien van de MIT-cursussen die ze behandelen" |
| 4 | Geschiedenis, "van de oude beschavingen (en wat hen beperkte)" | minor | "hen" is for persons; civilisations take "ze". | "(en wat ze beperkte)" |
| 5 | Aanwijzing, "In lege ruimte combineren de vergelijkingen van Maxwell (dia 9) tot een golfvergelijking" | minor | Intransitive "combineren tot" is not idiomatic. | "In lege ruimte laten de vergelijkingen van Maxwell (dia 9) zich combineren tot een golfvergelijking (wave equation)" |
| 6 | Aanwijzing, "Als snelheden gewoon optellen" | minor | Calque of "velocities add". | "Als snelheden gewoon bij elkaar worden opgeteld, zoals bij gegooide ballen, ..." |
| 7 | Aanwijzing, "De cursus zal vinden dat het het tweede is" | minor | "het het" is clumsy. | "De cursus zal laten zien dat het tweede het geval is: onze ideeën over ruimte en tijd." |
| 8 | Uitgewerkt voorbeeld 2, "en daarom vraagt de vraag om zorgvuldige experimenten" | minor | "vraagt de vraag" repeats the word awkwardly. | "en daarom zijn er zorgvuldige experimenten nodig om de vraag te beantwoorden" |
| 9 | Quiz 1, "Waarom was dit voor 1905 een raadsel" | minor | "voor 1905" can be read as "for 1905"; the English means "before". | "Waarom was dit vóór 1905 een raadsel voor natuurkundigen?" |
| 10 | Kernlessen, "klokken die snel bewegen lopen langzamer" | minor | Two finite verbs meet; Dutch wants a comma. | "klokken die snel bewegen, lopen langzamer" |
| 11 | Later developments, "rimpelingen van krommende ruimtetijd" | minor | Reads oddly; the ripples are in the curvature. | "rimpelingen in de kromming van de ruimtetijd" |
| 12 | Samenvatting, "worden in het midden betreden" | minor | Calque of "are entered in the middle". | "de algemene relativiteitstheorie en de kosmologie beginnen in het midden, via de FRW-metriek en de Schwarzschildmetriek" |

Overall: a faithful translation with no errors of meaning, physics or numbers; the history, the wave-equation puzzle, both worked examples, the key lessons and the later-development note say what the English says. The twelve findings are small points of idiom, one missing first-use bracket and one ambiguous "voor". English page: no maths as plain text in titles, labels or captions (the summary's plain "c" and "E = mc²" are frontmatter, as on every page). ("(spacetime)" is bracketed twice, after "gekromde ruimtetijd (curved spacetime)" in the plan; acceptable, since the English bolds spacetime as a key term there.)

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "wat de lichtsnelheid (speed of light) doet bij een overgang naar een ander referentiestelsel (frame)"; the later "(frame)" in "Volgens dia 9 verwijst de vergelijking naar geen enkel bepaald referentiestelsel." removed. |
| 2 | Applied: "Op deze site beslaat de achtergrond colleges 2–3, ...". |
| 3 | Applied: "de meeste vroege stappen voorzien van de MIT-cursussen die ze behandelen". |
| 4 | Applied: "(en wat ze beperkte)". |
| 5 | Applied: "In lege ruimte laten de vergelijkingen van Maxwell (dia 9) zich combineren tot een golfvergelijking (wave equation) ...". |
| 6 | Applied: "Als snelheden gewoon bij elkaar worden opgeteld, zoals bij gegooide ballen, ...". |
| 7 | Applied: "De cursus zal laten zien dat het tweede het geval is: onze ideeën over ruimte en tijd." |
| 8 | Applied: "en daarom zijn er zorgvuldige experimenten nodig om de vraag te beantwoorden." |
| 9 | Applied: "Waarom was dit vóór 1905 een raadsel voor natuurkundigen?" |
| 10 | Applied: "klokken die snel bewegen, lopen langzamer". |
| 11 | Applied: "rimpelingen in de kromming van de ruimtetijd". |
| 12 | Applied: "de algemene relativiteitstheorie en de kosmologie beginnen in het midden, via de FRW-metriek en de Schwarzschildmetriek". |

parity.py: OK. spotcheck.py: no hits. status: draft.
