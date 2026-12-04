Reviewer: Opus. Pair: content/year-2/18.06/linear-transformations-matrices.mdx / content-nl/year-2/18.06/linear-transformations-matrices.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the nine Formula labels (no free-standing `\text{}` words on this page), linearity without coordinates, the two non-examples, the rotation and the house, multiplication by a matrix, "a basis is enough", coordinates from a basis, the matrix of a transformation with its general rule, the projection in the eigenvector and standard bases, the derivative, Strang's quoted sentence, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.06 pages: "de lineaire transformatie (linear transformation)" (as in 18.02 change-of-variables and 18.03), "de afbeelding (map of mapping)", "de projectie (projection)", "de rotatie (rotation)" with "draaien" for the turning (as the 18.06 additions say), "de spiegeling (reflection)" and "spiegelen in de lijn", "de standaardbasis (standard basis)", "onafhankelijk (independent)", "de eigenvectoren / eigenwaarden" with brackets, "de permutatie (permutation)", "Basistransformatie" in leadsTo (main list). Pronouns are right: "de transformatie ... haar", "de projectie ... haar eigenvectorbasis", "Haar waarden" (the transformation), "de nulvector ... Hem", "de kolom ... Ze is", "pas haar toe" (de matrix). Numbers in prose and maths match; "miljard" does not occur; no em dashes.

The translator's questions and new terms:
- English-term brackets for terms the English names only in passing: "(coordinates)", "(coefficients)", "(cubics; basis $1, x, x^2, x^3$)", "(quadratics; basis $1, x, x^2$)". Accepted, none too many: STIJL.md §2 asks for a bracket for every subject term, coordinates and coefficients are basic subject terms of this lecture, and "derdegraadsveelterm"/"tweedegraadsveelterm" are exactly the words a reader would want to match to "cubic"/"quadratic". The merged bracket "(cubics; basis …)" keeps the English's own bracket and stacks nothing.
- New terms: "de lineaire transformatie", "de afbeelding (map)", "de invoer/uitvoer", "de invoerruimte (input space)", "de eigenvectorbasis", "derdegraads-/tweedegraadsveeltermen", "tegenvoorbeelden" (for "non-examples": good, the usual Dutch word). All natural and correct.

spotcheck.py: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Lineaire transformaties zonder coördinaten, "De uitvoer (output) is $T(v)$; ... een regel die invoer naar uitvoer brengt" | minor | "uitvoer" gets its bracket but its pair "invoer", first used in the same sentence, does not; both are used as terms on the page (invoerbasis, invoercoördinaten). | "... een regel die invoer (input) naar uitvoer brengt" |
| 2 | Intro, "Een lineaire transformatie heeft betekenis zonder enige matrix" | minor | "heeft betekenis" is a calque of "makes sense". | "Een lineaire transformatie is ook zonder matrix zinvol" |
| 3 | Lineaire transformaties zonder coördinaten, "Ook de lengte, ... faalt" (and quiz 1 explanation "de lengte faalt voor $c = -2$") | minor | "falen" for a map that is not linear is a calque of "fails"; Dutch says it does not satisfy the rule. | "Ook de lengte ... voldoet niet"; quiz: "en de lengte voldoet niet voor $c = -2$" |
| 4 | Vermenigvuldigen met een matrix, "houdt elke $x$-component en keert elke $y$-component om" | minor | "houdt elke $x$-component" reads as incomplete in Dutch ("keeps" needs "behouden" or "laten staan"). | "laat elke $x$-component staan en keert elke $y$-component om" |
| 5 | De matrix van een transformatie, "Dat is de keuze die een natuurkundige zou maken als hij gedwongen werd coördinaten te gebruiken" | minor | The English is gender-neutral ("a physicist forced to use coordinates"); "hij" adds a gender (STIJL.md §1), and the clause is heavy. | "Dat is de keuze van een natuurkundige die toch coördinaten moet gebruiken" |
| 6 | Worked example, Step "(a) Eigenvectorbasis": "houdt $v_1$, die op de lijn ligt, op zijn plaats en keert $v_2$ om, die er loodrecht op staat" | minor | The relative clause "die er loodrecht op staat" is cut off from $v_2$ by "om"; it reads as if it refers to something else. | "... op zijn plaats en keert $v_2$, die er loodrecht op staat, om" |

Overall: a faithful, clear translation with no meaning, maths or number errors; the terms match the term extract and the earlier 18.02, 18.03 and 18.06 pages, and the brackets sit at the first body use. The findings are small: one missing bracket for "invoer", three calques or awkward phrasings, a gendered "hij" for a neutral English phrase, and one misplaced relative clause.

## Resolution (2026-12-04, by the translator)

1. Applied: "een regel die invoer (input) naar uitvoer brengt".
2. Applied: "Een lineaire transformatie is ook zonder matrix zinvol".
3. Applied in the body ("Ook de lengte ... voldoet niet") and in the quiz 1 explanation ("en de lengte voldoet niet voor $c = -2$").
4. Applied: "laat elke $x$-component staan en keert elke $y$-component om".
5. Applied: "Dat is de keuze van een natuurkundige die toch coördinaten moet gebruiken".
6. Applied: "... op zijn plaats en keert $v_2$, die er loodrecht op staat, om".

translatedFrom unchanged ("87fb3dacafb8", as nl:hash prints). parity.py: OK. spotcheck.py: no hits. status: draft.
