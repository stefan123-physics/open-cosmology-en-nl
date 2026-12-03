Reviewer: Opus. Pair: content/year-3/8.044/microcanonical-ensemble.mdx / content-nl/year-3/8.044/microcanonical-ensemble.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eight Formula labels, Liouville's theorem, the ensemble (system, probability density, microscopic information, related quantities), the ideal monatomic gas, the Plot (axis labels, curve label "buitenste schil", caption), the microscopic distributions, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. Free-standing `\text{}` words are translated (`\text{energie}`, `\text{elders}`, the two lines of the $p(X)$ fraction), while `\int_{\text{accessible}}` and the subscripts `x,\text{rms}` stay English, as they must. Numbers inside maths are untouched; "1%" and "300 K" match the English.

The translator's choices:
- "de energieschil (energy shell)": accepted. It is the usual Dutch compound, it is in the orchestrator's 8.044 choices, and the bracket sits at the first prose use (the first occurrence is the Formula label "Energieschil", which is not prose).
- "randvoorwaarden (constraints)": not accepted, see #1. In physics "de randvoorwaarde" is the boundary condition (TERMEN.md main list, and the earlier 8.044 page two-random-variables uses "de randvoorwaarden (boundary conditions)"); TERMEN.md row 125 gives "de dwangvoorwaarde" / "de nevenvoorwaarde", "ook: de beperking" for constraint.
- "de wortel uit het gemiddelde kwadraat (root mean square) van $p_x$ en $v_x$": accepted. It follows the orchestrator's 8.044 choice and says exactly what $\sqrt{\langle p_x^2\rangle}$ is; "de effectieve waarde" (decision 23) is the AC-circuit word and would sound odd for a momentum component. Optional: "(root mean square, rms)" would tie the bracket to the subscript rms in step (c).
- "(op de dia's een schrijfletter E)" for "a script E on the slides": accepted. "Schrijfletter" (a cursive, handwritten-style letter) is correct Dutch for a calligraphic capital and clear to the reader; "een krul-E" would be more colloquial, not better.
- "een onsamendrukbaar fluïdum (incompressible fluid)": accepted; "fluïdum" is correct and covers gas and liquid ("onsamendrukbare vloeistof" would also do).
- "de Maxwellverdeling (Maxwell distribution)", "de toestandsdichtheid (density of states)", "het postulaat van gelijke a-priorikansen", "de benadering van Stirling", "de constante van Planck", "de energie-eigentoestanden": TERMEN.md forms; good. "eenheidsloos" for "unit-free" is understandable ("dimensieloos" is more common, but not needed here).

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Het ensemble: "met genoeg randvoorwaarden (constraints)"; "Veel microscopische toestanden voldoen aan de randvoorwaarden"; flashcard 1 "(en andere randvoorwaarden)" | minor | "randvoorwaarde" is the Dutch physics term for a boundary condition (TERMEN.md, and two-random-variables on this course), so a student reads "boundary conditions" here. The constraints are fixed macroscopic quantities (a magnetization, a field). | "met genoeg beperkingen (constraints) (een magnetisatie ...)"; "Veel microscopische toestanden voldoen aan deze beperkingen"; flashcard: "(en andere beperkingen)". "vastgelegde grootheden" would also do. |
| 2 | Intro: "leidt daaruit zowel de kansen van zijn microscopische variabelen af als zijn macroscopische toestandsvergelijkingen" | minor | The separable "af" splits the "zowel ... als" pair; it reads clumsily. | "en leidt daaruit zowel de kansen van zijn microscopische variabelen als zijn macroscopische toestandsvergelijkingen (equations of state) af." |
| 3 | Intro: "Dit college stelt het op en past het toe op het ideale gas (ideal gas) (dia's 1–17; ...)" | minor | "stelt het op" is a calque of "sets it up"; two brackets in a row ("(ideal gas) (dia's ...") read awkwardly. | "Dit college werkt het uit en past het toe op het ideale gas (ideal gas), zie dia's 1–17 en aantekeningen, pagina's 1–3." (or move the source bracket to the end of the sentence with "dia's ..." only) |
| 4 | Summary: "voor het eenatomige ideale gas gebruikt het het volume van een 3N-dimensionale bol" | minor | "gebruikt het het" is clumsy, and "het" (= het tellen) is hard to trace. | "voor het eenatomige ideale gas gebruik je daarbij het volume van een 3N-dimensionale bol" |
| 5 | Het ensemble: "De thermodynamische informatie zal komen uit de manier waarop $\Omega$ afhangt" | minor | "zal komen uit" is translation-ese for "will come from". | "De thermodynamische informatie volgt straks uit de manier waarop $\Omega$ afhangt van $E$, $V$ en $N$." |
| 6 | Formula "Kans op een microscopische voorwaarde", denominator "totale volume van de toegankelijke faseruimte" | minor | Without an article a het-word takes the uninflected adjective: "totaal volume" (or "het totale volume"). | `\text{totaal volume van de toegankelijke faseruimte}` |
| 7 | Het eenatomige ideale gas: "Twee stukken wiskunde (dia 11)" | minor | Calque of "two pieces of mathematics". | "Twee wiskundige hulpmiddelen (dia 11):" |
| 8 | Eén impulscomponent: "waarbij je $\langle\epsilon\rangle = E/3N$ gebruikt, de gemiddelde energie per impulscomponent" | minor | The apposition hangs after the verb and seems to explain "gebruikt". | "waarbij je $\langle\epsilon\rangle = E/3N$, de gemiddelde energie per impulscomponent, gebruikt (dia's 14–16)." |
| 9 | Quiz 4 explanation: "geeft de limiet voor grote $N$ $p(p_x) \propto ...$" | minor | Two formulas meet with nothing between them; hard to read and to hear in read-aloud. | "... geeft de limiet voor grote $N$: $p(p_x) \propto e^{...}$." |
| 10 | Missing first-use brackets: "De stelling van Liouville" (never bracketed: heading, label, summary), "eenatomig" (summary, heading, quiz 3, summary bullet; never "(monatomic)"), "vrijheidsgraden" in the Plot caption | minor | Subject terms without the English term at their first use on the page (STIJL.md §2); first-law has "eenatomig (monatomic)". | First prose use of each: "De stelling van Liouville (Liouville's theorem) laat zien ..." (summary) or in summary bullet 1; "voor het eenatomige (monatomic) ideale gas" (summary); caption: "een paar honderd vrijheidsgraden (degrees of freedom)". |

No maths written as plain text in the English page's titles, labels or captions.

The translation is complete and faithful, with correct physics and the course's terms; the only finding that could mislead a student is "randvoorwaarden" for constraints (#1), which in Dutch physics means boundary conditions. The rest are idiom points and a few missing first-use brackets.

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied, using the orchestrator's term: "met genoeg beperkingen (constraints)", "voldoen aan deze beperkingen", flashcard "(en andere beperkingen)". |
| 2 | Applied: "zowel ... als zijn macroscopische toestandsvergelijkingen (equations of state) af." |
| 3 | Applied: "Dit college werkt het uit en past het toe op het ideale gas (ideal gas), zie dia's 1–17 en aantekeningen, pagina's 1–3." |
| 4 | Applied: "voor het eenatomige (monatomic) ideale gas gebruik je daarbij het volume ...". |
| 5 | Applied: "De thermodynamische informatie volgt straks uit de manier ...". |
| 6 | Applied: `\text{totaal volume van de toegankelijke faseruimte}`. |
| 7 | Applied: "Twee wiskundige hulpmiddelen (dia 11):". |
| 8 | Applied: "waarbij je $\langle\epsilon\rangle = E/3N$, de gemiddelde energie per impulscomponent, gebruikt (dia's 14–16)". |
| 9 | Applied: "geeft de limiet voor grote $N$: $p(p_x) \propto ...$". |
| 10 | Applied: "De stelling van Liouville (Liouville's theorem)" in the summary, "eenatomige (monatomic)" in the summary, "vrijheidsgraden (degrees of freedom)" in the Plot caption. |
| Optional | Applied, as the orchestrator decided: "de wortel uit het gemiddelde kwadraat (root mean square, rms)". |

parity.py: OK. spotcheck.py: no hits. status: draft.
