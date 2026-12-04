Reviewer: Opus. Pair: content/year-4/8.08/random-variables-binomial-distribution.mdx / content-nl/year-4/8.08/random-variables-binomial-distribution.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, three leadsTo strings), the intro, all nine sections, both tables, all twenty Formula labels, the Plot (curve labels, axis labels, caption), the worked example with its five Steps, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart; quiz choices keep their order and stay right or wrong in the same way. The physics and the probability wording are right: "summing out one variable" became "als je over één variabele optelt, houd je de verdeling van de andere over"; "Knowing one variable never changes the odds of the other" is "Als je de ene variabele kent, veranderen de kansen van de andere nooit"; "negatief omdat een even worp meestal een hoge is" is right (two of the three even faces are high); "brings down the variable" was rendered "levert differentiëren van $\ln Z$ de variabele op", avoiding the calque found in the model review. Wen's slips (the "$s_2 = 1$" in both halves, $n(n + 1)/2$, $\sigma$ for the variance) are all carried over in brackets. Numbers in prose are in Dutch notation ("0,180", "0,182", "0,04 is de variantie"); decimals inside `$…$` keep the point. The one stand-alone English `\text{}` (`\text{correlation between } s_1 \text{ and } s_2`) is translated ("correlatie tussen ... en"); `\text{als } t \to \infty` likewise; `\text{erfc}` is a function name. Pronouns are right: "de stochastische variabele ... ze ... haar gemiddelde", "de verdeling ... vatten haar samen", "de gezamenlijke kans ... Haar vier waarden", "de correlatie ... Ze is positief", "de kracht ... Haar waarde", "de Gaussische functie ... ze is genormeerd; haar gemiddelde", "de dobbelsteen ... dat hij toont", "het gemiddelde ... Zijn relatieve spreiding".

Term brackets, checked from the top: the summary carries stochastische variabele, kansverdeling, gemiddelde, momenten, fluctuatie, gezamenlijke kans, voorwaardelijke kans, onafhankelijk, correlatie, binomiale verdeling, variantie, centrale limietstelling and Gaussisch; the body adds kansdichtheden, stochastische kracht, toestandssom, Boltzmannfactor, kanonieke ensemble, standaardafwijking, magnetisatie, thermisch evenwicht, paramagneet, vermogensspectrum (after the link text, as the rules want), tweepuntscorrelatiefunctie and dichtheidscontrast. The English aside "(the fractional excess of density over the mean)" became a comma apposition, so "(density contrast)" no longer stands directly before a bracket: good.

spotcheck.py: one hit, expected. "standaardafwijking (standard deviation)" is not at the first occurrence, but the first occurrence is inside the bracketed aside "(Wen schrijft $\sigma$ ... dat $\sigma$ de standaardafwijking is.)", where the run's rules forbid a term bracket; the bracket sits at the first use outside an aside. Accepted.

Term choices (the orchestrator's questions):
- "de stochastische kracht (random force)": standard Dutch for the Langevin force and consistent with "stochastische variabele" (TERMEN main list, 8.044). Keep; add to TERMEN.
- "de gezamenlijke kans (joint probability)": TERMEN main list, and the discrete counterpart of 8.044's "gezamenlijke kansdichtheid". Keep. "De gezamenlijke tabel" (Step title, "the joint table") follows from it and reads well.
- "een zuivere dobbelsteen" / "een eerlijke munt" / "een oneerlijke munt": all three are correct Dutch, but the page mixes two adjectives for "fair" in one argument, and the Dutch 8.044 page sums-central-limit-theorem has "tien eerlijke dobbelstenen". See finding 1.
- "de drempel voor ineenstorting" (collapse threshold): the Dutch 8.044 page one-random-variable uses the same phrase for Press-Schechter. Keep.
- "het uitgesmeerde dichtheidscontrast" (smoothed): in line with TERMEN's "uitgesmeerd" (8.07); acceptable. The owner may prefer "het gladgestreken dichtheidscontrast" once 8.902 is translated.
- "de genererende functie", "de kruistermen", "de faculteiten", "het tegenvoorbeeld van de Lorentzverdeling" (as 8.044 problem set 1), "de Gaussische staart", "de snede" (slice): all fine.
- "gereedschappen" (tools): the Dutch 8.044 pages use the same word for the same tools; accepted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Twee voorbeelden met een dobbelsteen", "Wen maakt dit concreet met een zuivere dobbelsteen"; worked example Problem, "Gooi met een zuivere twaalfzijdige dobbelsteen" | minor | Two adjectives for "fair" on one page ("zuivere dobbelsteen", "eerlijke munt"); 8.044 has "eerlijke dobbelstenen". Use one. | "Wen maakt dit concreet met een eerlijke dobbelsteen"; "Gooi met een eerlijke twaalfzijdige dobbelsteen". |
| 2 | "Eén stochastische variabele", "omdat $\langle s\rangle$ een vast getal is dat buiten het gemiddelde komt" | minor | Calque of "comes out of the average". | "omdat $\langle s\rangle$ een vast getal is dat je buiten het gemiddelde kunt halen." |
| 3 | "De centrale limietstelling", "Het gemiddelde van $n$ variabelen spreidt rond het echte gemiddelde" | minor | "spreiden" is transitive in Dutch; "spreidt rond" reads oddly. "true average" is "het ware gemiddelde". | "Het gemiddelde van $n$ variabelen schommelt rond het ware gemiddelde, met een standaardafwijking (standard deviation) die $1/\sqrt n$ keer die van één variabele is." |
| 4 | Same paragraph, "dus is $k$ zelf bijna een Gaussische verdeling met gemiddelde $np$" | minor | $k$ is a variable, not a distribution; English "is close to a Gaussian" means its distribution is. | "dus is $k$ zelf bij benadering Gaussisch verdeeld, met gemiddelde $np$ en variantie $np(1 - p)$, en dat is de gestreepte kromme in de grafiek." |
| 5 | Quiz 4, choice 4, "Het geldt voor elke twee stochastische variabelen" | minor | Calque of "any two"; Dutch says "elk tweetal" or "elk paar". | "Het geldt voor elk paar stochastische variabelen" |
| 6 | leadsTo 3, "en telt halo's met de kans dat het boven een drempel ligt" | minor | "met de kans" reads as "with the probability" (as if the halos had it); English "by the probability". | "en telt halo's via de kans dat het boven een drempel ligt." |
| 7 | "Voorwaardelijke kans", "Als de twee voorwaardelijke kansen gelijk zijn, vertelt $s_2$ ons niets over $s_1$." | minor | English "knowing $s_2$ tells us nothing": the Dutch drops "knowing", which carries the point. | "Als de twee voorwaardelijke kansen gelijk zijn, vertelt de waarde van $s_2$ ons niets over $s_1$." |

Note on the English page (not a finding on the Dutch): no plain maths in the English titles, labels or captions.

Overall: a faithful, clear translation with correct probability and physics, correct pronouns throughout and complete term brackets, including the tricky aside around "standaardafwijking". No errors. The fixes are one adjective to align ("eerlijke dobbelsteen"), and a handful of small calques and loose phrasings ("buiten het gemiddelde komt", "spreidt rond", "$k$ is een verdeling", "elke twee").

## Resolution (2026-12-04, by the translator)

1. Applied: "met een eerlijke dobbelsteen" and "Gooi met een eerlijke twaalfzijdige dobbelsteen" (orchestrator rule: "eerlijke dobbelsteen / munt"); "oneerlijke munt" for the biased coin stays.
2. Applied: "een vast getal is dat je buiten het gemiddelde kunt halen."
3. Applied: "Het gemiddelde van $n$ variabelen schommelt rond het ware gemiddelde, met een standaardafwijking (standard deviation) die ..."
4. Applied: "dus is $k$ zelf bij benadering Gaussisch verdeeld, met gemiddelde $np$ en variantie $np(1 - p)$, en dat is de gestreepte kromme in de grafiek."
5. Applied: quiz 4, choice 4 "Het geldt voor elk paar stochastische variabelen".
6. Applied: leadsTo 3 "en telt halo's via de kans dat het boven een drempel ligt."
7. Applied: "vertelt de waarde van $s_2$ ons niets over $s_1$."

parity.py: OK. spotcheck.py: one hit, expected ("standaardafwijking (standard deviation)": the earlier use is inside a bracketed aside, as the review accepts). No control characters. status: draft.
