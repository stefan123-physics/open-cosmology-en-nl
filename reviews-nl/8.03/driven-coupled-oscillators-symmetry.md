Reviewer: Opus. Pair: content/year-2/8.03/driven-coupled-oscillators-symmetry.mdx / content-nl/year-2/8.03/driven-coupled-oscillators-symmetry.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the table, the fourteen Formula labels, driving the pendulums, the steady state and Cramer's rule, resonance and the demonstrations, the full solution, symmetry (with Wyslouch's eigenvalue slip in brackets), the worked example and the summary. Meaning, order, maths and numbers match the English (parity.py OK); quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract: "de eigentrilling", "de eigenfrequentie", "de gedwongen oscillator", "de aandrijffrequentie", "de stationaire toestand", "de proefoplossing", "de regel van Cramer", "het rechterlid", "de luchtkussenbaan" (summary), "uitdoven", "eigenvectoren" without bracket (decision).

spotcheck.py hits: (1) "bracket 'buitenste twee (verhouding −2)' is not at the first use": false positive, the bracket is the ratio, not an English term. (2) line 111 "zodat zijn veer": "zijn" refers to "de tweede slinger" (masculine de-word), correct.

Points the orchestrator asked about:
- "de excitatie" vs "de aanslag": keep "excitatie". "Aanslag" is the touch of a piano key or a strike, and also means "attack"; in physics it suggests "aangeslagen toestand" of atoms. "Excitatie" is understood for the way a mechanical system is set in motion, and the page uses it consistently (summary, table, prose, flashcard, Samenvatting). Accepted; worth a TERMEN row ("excitation (of an oscillating system): de excitatie").
- "de eigenfrequenties (normal-mode frequencies)": correct term, and the bracket sits at the first use in the body ("Het aantal eigenfrequenties (normal-mode frequencies) …"). Accepted.
- "de stationaire toestand (steady state)": the bracket is only in the last Samenvatting bullet. Before that the term appears only in the heading and the Formula label, and the English body has no earlier prose use either, so this is formally the first prose use. Accepted; optionally it could move to the first sentence under the heading, but that would add words the English does not have.
- Table rows: "Willekeurige excitatie (excitation)" and "Excitatie van een eigentrilling (normal-mode excitation)": the first body use of "excitatie" is in the table (the heading before it carries no bracket), so the placement is right. Accepted.
- "de vorm" for mode shape: matches the English "shape"; "de vormen van de eigentrillingen" is clear. Accepted.
- "verdacht" for "fishy": right, and "de adder onder het gras" for "the catch" is good idiomatic Dutch. Accepted.
- "min-enen": understandable but clumsy (finding 4).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Arbitrary excitation, "in een eigentrilling beweegt alles in de maat" | minor | "in sync/in step" is "in fase" (8.03 decision). | "in een eigentrilling beweegt alles in fase" |
| 2 | Worked example, Step "Onder beide resonanties": "Beide positief, in de maat met de kracht" | minor | As 1: "in step" is "in fase", never a looser idiom. | "Beide positief, in fase met de kracht" |
| 3 | Formula label "Gedwongen vergelijkingen" | minor | "gedwongen" fits the oscillator or the motion, not the equations. | "Vergelijkingen met aandrijving" |
| 4 | Symmetry, "De eigenvectoren vinden van een matrix van nullen en min-enen" | minor | "min-enen" is clumsy, and the word order splits "vinden van". | "De eigenvectoren vinden van een matrix met alleen nullen en $-1$'en" or "De eigenvectoren van een matrix met alleen 0 en $-1$ als elementen vinden" |
| 5 | WorkedExample title "Een eigen gedwongen paar" | minor | "of your own" means an original example; "eigen" reads as "natural" next to eigentrilling (as Lesson 4, finding 7). | "Zelf een gedwongen paar doorrekenen" |

Overall: a faithful translation; the Cramer solution, the ±1 ratios, the "fishy" infinity, the demonstrations and the symmetry argument are all correct, and the terms match the 8.03 decisions apart from "in de maat" for "in step". The findings are language only. English page: no maths as plain text in titles, labels or captions (the label "Eigenvectors of $S$" already has its dollars).

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied (orchestrator decision, "in step" = "in fase"): "in een eigentrilling beweegt alles in fase". |
| 2 | Applied: "Beide positief, in fase met de kracht". |
| 3 | Applied: label "Vergelijkingen met aandrijving". |
| 4 | Applied with other wording: "Van een matrix met alleen nullen en min één als elementen de eigenvectoren vinden is …". The suggested versions add a $-1$ or a digit that the English prose ("minus ones") does not have, which parity.py rejects. |
| 5 | Applied: title "Zelf een gedwongen paar doorrekenen". |

"de excitatie" and "de vorm" stay (orchestrator decision). The English label fix ("Eigenvectors of $S$") and translatedFrom are unchanged.

parity.py: OK. spotcheck.py: two hits, both not errors ("buitenste twee (verhouding $-2$)" is a ratio, not an English term; "zijn veer" refers to "de tweede slinger"). status: draft.
