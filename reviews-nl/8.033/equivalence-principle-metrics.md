Reviewer: Opus. Pair: content/year-2/8.033/equivalence-principle-metrics.mdx / content-nl/year-2/8.033/equivalence-principle-metrics.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, both leadsTo lines), the opening, gravity as geometry, Newtonian gravity and its note, the two equivalence principles, the elevator, the origin of the idea, the three implications, metrics, any coordinates, the gallery and the slide-31 note, the two exercises, the cosmology callout, the worked example and the summary. Meaning and order match; quiz choices keep their order and stay right or wrong in the same way; "loopt ... voor" is right for an accumulated gain. Numbers in prose are in Dutch notation ("22,6 m", "14,4 keV", "700 000 km").

spotcheck.py: one hit, "bracket 'klokken langzamer lopen (gravitationele roodverschuiving)' is not at the first use": false positive; that bracket in the Samenvatting is the English page's own content bracket, not an English-term bracket.

Points the orchestrator asked about:
- "het lokale inertiaalstelsel" / "een lokaal inertiaalstelsel (locally inertial frame)": accepted; follows "het inertiaalstelsel" in TERMEN.
- "de algemene covariantie (general covariance)": accepted; the standard Dutch term.
- "de gravitatieversnelling": accepted as a term (Dutch "valversnelling" is kept for $g$ at the Earth), but it lacks its English bracket; finding 1.
- Citations moved ("Volgens dia 5 gaat college 17 over op ...", "Einstein stond erop (dia 28) dat ..."): meaning and order kept. "trage massa (inertial mass), de massa in $F = ma$" and "zware massa (gravitational mass), de massa in ..." turn the English brackets into appositives so no brackets stack: accepted.
- "Mössbauereffect" without a bracket (inside the bracketed aside of the redshift paragraph): accepted under the house rule.
- Terms otherwise as TERMEN: "de trage massa", "de zware massa", "de zwaartekrachtlenswerking", "de cluster van sterrenstelsels" (here "clusters van sterrenstelsels (galaxy clusters)"), "het lijnelement", "de eigentijd", "de Schwarzschildmetriek", "de metriek van Friedmann, Robertson en Walker".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Het equivalentieprincipe, "krijg je een gravitatieversnelling" | minor | Subject term at its first use without the English bracket. | "krijg je een gravitatieversnelling (gravitational acceleration)" |
| 2 | Summary (frontmatter) "getest tot op delen in 10¹³"; Samenvatting "tot op delen in $10^{13}$" | minor | "delen in" is a calque of "parts in"; the quiz explanation on the same page says "op". | "getest tot op enkele delen per 10¹³" / "tot op delen per $10^{13}$" (or "op", as in the quiz) |
| 3 | Waar kwam het idee vandaan, "tot ongeveer $10^{-13}$ rond 2000" | minor | "by 2000" means reached by that year; "rond 2000" makes it vaguer in time. | "tot ongeveer $10^{-13}$ in 2000" (or "tegen 2000") |
| 4 | Het equivalentieprincipe, "werkt in elke zo'n vallende doos" | minor | "elke zo'n" is colloquial, not standard Dutch. | "werkt in elke vallende doos van dat soort" or "in iedere zulke vallende doos" |
| 5 | Twee opgaven, "is het probleem van Euler en Lagrange met lagrangiaan (Lagrangian) $\frac12v^2 - \phi$" | minor | Article missing before the noun. | "met als lagrangiaan (Lagrangian) $\frac12v^2 - \phi$" |
| 6 | Twee opgaven, "de gravitatiewet van Newton, uit alleen meetkunde" | minor | Word order reads as translation-ese. | "de gravitatiewet van Newton, alleen uit meetkunde" |
| 7 | Zwaartekracht als meetkunde, "Haar centrale idee kun je eenvoudig zeggen" | minor | An idea is "verwoorden" or "uitleggen", not "zeggen". | "Haar centrale idee kun je eenvoudig verwoorden." |

Overall: a faithful translation with no errors of meaning, physics or numbers; the two equivalence principles, the redshift numbers, the metric gallery and the derivation of Newton's law from the Newtonian metric say exactly what the English says. The findings are one missing bracket, a calque in "delen in 10¹³", one small shift in "by 2000" and a few points of idiom. English page: no maths as plain text in titles, labels, captions or Step titles (flashcard front "Newtonian metric (c = 1)" is frontmatter, as elsewhere).

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "krijg je een gravitatieversnelling (gravitational acceleration)". |
| 2 | Applied: "getest tot op delen per 10¹³" (summary) and "tot op delen per $10^{13}$" (Samenvatting). |
| 3 | Applied: "tot ongeveer $10^{-13}$ in 2000". |
| 4 | Applied: "werkt in iedere zulke vallende doos". |
| 5 | Applied: "met als lagrangiaan (Lagrangian) $\frac12v^2 - \phi$". |
| 6 | Applied: "de gravitatiewet van Newton, alleen uit meetkunde". |
| 7 | Applied: "Haar centrale idee kun je eenvoudig verwoorden." |

parity.py: OK. spotcheck.py: one false positive. "klokken langzamer lopen (gravitationele roodverschuiving)" is the English page's own content bracket, not a term bracket. status: draft.
