Reviewer: Opus. Pair: content/year-3/8.044/two-random-variables.mdx / content-nl/year-3/8.044/two-random-variables.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the nine Formula labels, the Plot curve labels and caption, the joint densities, Bayes, independence, the uniform disk, the Poisson derivation, the jointly Gaussian part, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way; numbers in the prose are in Dutch notation ("1,5 mV", "1,0 mV"), maths is untouched, and the stand-alone `\text{}` words are translated ("kans", "en", "gegeven", "ofwel"). Terms follow the term extract: "de gezamenlijke kansdichtheid (joint density)", "de voorwaardelijke kansdichtheid (conditional density)", "de voorwaardelijke kans (conditional probability)", "de stelling van Bayes (Bayes' theorem)", "statistisch onafhankelijk (statistically independent, S.I.)", "de Johnsonruis", "de hagelruis (shot noise)", "de correlatietijd", "het stochastische proces (random process)", "de correlatiecoëfficiënt", "de correlatiefunctie". Pronouns are right ("de andere ... haar eigen kansdichtheid", "de correlatiefunctie ... Ze hoeft niet", "de ruis ... Ze heeft").

As on Lecture 1, "mean" is "de verwachtingswaarde" throughout, where the binding 8.044 term is "het gemiddelde" (finding 1, 9 occurrences).

New terms, judged for a Dutch third-year student:
- "de snede" (slice): recognisable, and it fits the notes' bread image ("een snede brood", "sneetjes"); "de doorsnede" would be the more usual word for a slice of a function, but "snede" works here. It lacks its English bracket (finding 2).
- "de eenheidsschijf" (unit disk), "de koorde (chord)", "de randvoorwaarden (boundary conditions)", "de binomiaalcoëfficiënt (binomial coefficient), N boven n", "de recursie (recursion)", "bemonsteren", "de tijdsafstand", "gezamenlijk Gaussisch": all natural; accepted.
- "de grondwet van de voorwaardelijke kans" for "fundamental law": not wrong, but "Grondwet" makes a Dutch reader think of the constitution (finding 3).

Spot-check script: one hit, a false alarm: "kansdichtheid (probability density)" in "Reductie tot één variabele" is the first use of the bare term; earlier occurrences are the compounds "gezamenlijke kansdichtheid" and "voorwaardelijke kansdichtheid", which carry their own brackets.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 4 question "wat is, gegeven de eerste, de verwachtingswaarde van de tweede?" and explanation "met verwachtingswaarde $\rho v_1$"; flashcard 3 "Gaussisch met verwachtingswaarde $\rho v_1$"; Gezamenlijk Gaussische variabelen "Ze heeft verwachtingswaarde (mean) nul", "een Gaussische kansdichtheid met verwachtingswaarde nul", "een Gaussische kansdichtheid met verwachtingswaarde $\rho v_1$"; problem (c) "Bepaal de verwachtingswaarde en de standaardafwijking"; step (c) "De tweede meting heeft verwachtingswaarde"; summary bullet 4 "voorwaardelijke verwachtingswaarde" | minor | Binding 8.044 term for "mean" is "het gemiddelde" (het-word), not "de verwachtingswaarde". | Quiz: "wat is, gegeven de eerste, het gemiddelde van de tweede?", "met gemiddelde $\rho v_1$"; flashcard "Gaussisch met gemiddelde $\rho v_1$"; body: "Haar gemiddelde (mean) is nul", "met gemiddelde nul", "met gemiddelde $\rho v_1$"; problem "Bepaal het gemiddelde en de standaardafwijking (standard deviation) van de tweede"; step "De tweede meting heeft gemiddelde $\rho v_1 = \dots$"; bullet "hebben voorwaardelijk gemiddelde $\rho v_1$" |
| 2 | Voorwaardelijke kans: "moet evenredig zijn met de snede $p_{x,y}(\zeta, y)$" | minor | Subject term "snede" (slice) has no English bracket at its first use. | "moet evenredig zijn met de snede (slice) $p_{x,y}(\zeta, y)$" |
| 3 | Voorwaardelijke kans: "de grondwet van de voorwaardelijke kans"; flashcard 1 front "(grondwet van de voorwaardelijke kans)" | minor | "grondwet" reads as "constitution"; "fundamental law" is better "de fundamentele wet" or "de hoofdregel". | "de fundamentele wet van de voorwaardelijke kans"; flashcard "De stelling van Bayes (fundamentele wet van de voorwaardelijke kans)" |
| 4 | Gezamenlijk Gaussische variabelen: "Daaruit volgt ...: elke spanning op zich is een Gaussische kansdichtheid met verwachtingswaarde nul" | minor | A voltage is not a density; "is a zero-mean Gaussian" means it is Gaussian distributed. | "elke spanning op zich is Gaussisch verdeeld met gemiddelde nul en variantie (variance) $\sigma^2$" |
| 5 | Same section: "een statistiek die in de tijd niet verandert" | minor | "een statistiek" (singular) reads as one statistic; the English means its statistical properties. | "statistische eigenschappen die in de tijd niet veranderen" |
| 6 | Same section: "Integreer je $v_2$ hiertegen, en daarna $v_1$" | minor | "integreren tegen" is a calque of "integrate against". | "Integreer je $v_2$ met deze kansdichtheid als gewicht, en daarna over $v_1$" |
| 7 | Summary (frontmatter): "leid je de Poissonkansdichtheid uit eerste beginselen af" | minor | "uit eerste beginselen" is a calque of "from first principles". | "leid je de Poissonkansdichtheid af vanuit de grondbeginselen" |
| 8 | Flashcard 3 back: "Elk is Gaussisch met variantie" | minor | "Elk" on its own, referring to de-words (variabelen), reads awkwardly. | "Elke variabele is Gaussisch met variantie" |

Note on the English page: no maths written as plain text in its titles, labels or captions (the Plot curve labels "p(v₂ given v₁)" are drawn by the plotting library, like axis labels).

Overall: a faithful translation with no meaning, physics or number errors; the derivation of the Poisson density and the jointly Gaussian part read clearly. The main finding is the term "verwachtingswaarde", to become "het gemiddelde" in 9 places; the rest are a missing bracket for "snede", "grondwet" and a few calques.

## Resolution (2026-12-03, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: all 9 "verwachtingswaarde" now "het gemiddelde" ("Haar gemiddelde (mean) is nul", "met gemiddelde $\rho v_1$", "voorwaardelijk gemiddelde", quiz, flashcard, problem and step as suggested). |
| 2 | Applied: "de snede (slice)" at its first use. |
| 3 | Applied: "de fundamentele wet van de voorwaardelijke kans", in the body and on flashcard 1. |
| 4 | Applied: "elke spanning op zich is Gaussisch verdeeld met gemiddelde nul en variantie (variance)". |
| 5 | Applied: "statistische eigenschappen die in de tijd niet veranderen". |
| 6 | Applied: "Integreer je $v_2$ met deze kansdichtheid als gewicht, en daarna over $v_1$". |
| 7 | Applied: "leid je de Poissonverdeling af vanuit de grondbeginselen". |
| 8 | Applied: "Elke variabele is Gaussisch". |

Orchestrator rule applied as well: "Poisson density" is "de Poissonverdeling" (heading "De Poissonverdeling afleiden"; bracket "(Poisson density)" at its first use in the body).

parity.py: OK. spotcheck.py: one hit, the false alarm named in the review ("kansdichtheid (probability density)"). status: draft.
