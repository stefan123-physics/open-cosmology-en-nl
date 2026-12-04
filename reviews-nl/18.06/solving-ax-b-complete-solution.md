Reviewer: Claude Opus 5.5. Pair: content/year-2/18.06/solving-ax-b-complete-solution.mdx / content-nl/year-2/18.06/solving-ax-b-complete-solution.mdx.

Every English sentence has its Dutch counterpart in the same order, the quiz choices keep their order and their truth, and the three flashcards say the same as in English. The two slip notes (the special solutions recalled on the spot; the corrected rows of the table of four cases) are translated faithfully, in brackets. Prose numbers and "pagina's" follow STIJL §4; no em dashes.

The points I was asked to judge:
- "de oplosbaarheidsvoorwaarde (condition for solvability; pagina's 2–3)": good, a natural Dutch compound, and the combined term-and-page bracket is allowed. Flashcard front "Oplosbaarheidsvoorwaarde" matches.
- "volle kolomrang (full column rank)" / "volle rijrang (full row rank)" / "volle rang (full rank)": good, in line with the main list's "van volle rang" and natural Dutch.
- "de nulrij (zero row)": good; used consistently (summary, list, flashcard, Samenvatting, worked example).
- Formula `\text{}` words: "1 \text{ oplossing}", "\text{ of }", "\text{ oplossingen}", "\text{rij } 2" are translated; `x_{\text{complete}}` is a subscript label and rightly stays. All correct per STIJL §3.
- Spot check: one hit ("after 'de som' … check: haar/die?") is a false positive: the sentence is about the left-hand sides, no pronoun refers back to "de som".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary "door de vrije variabelen 0 te maken en de pivotvariabelen op te lossen"; De volledige oplossing "en los de pivotvariabelen (pivot variables) op"; flashcard 1 "los de pivotvariabelen op"; Samenvatting bullet 2 "los de pivotvariabelen op" | minor | "solve for the pivot variables" is "oplossen naar" (TERMEN 18.06 additions, "solve for x"; the reviewed Lecture 7 page says "los $Ux = 0$ op naar de pivotvariabelen"). "de pivotvariabelen oplossen" reads as solving the variables themselves. | "en op te lossen naar de pivotvariabelen"; "en los op naar de pivotvariabelen (pivot variables)"; flashcard and Samenvatting "los op naar de pivotvariabelen" |
| 2 | De volledige oplossing: "**Stap 2, tel de nulruimte erbij op**" … later "Het deel uit de nulruimte (nullspace)" | minor | The bracket stands at the second use; the first use in the body is the bold step heading a few lines earlier. | "**Stap 2, tel de nulruimte (nullspace) erbij op**" and "Het deel uit de nulruimte is een hele deelruimte (subspace; pagina 8)." |
| 3 | Wanneer is er een oplossing?: "Ze zijn gelijkwaardig, al is dat niet vanzelfsprekend, omdat ze allebei gelijkwaardig zijn aan oplosbaarheid" | minor | With the concession in the middle, "omdat …" seems to explain why it is not obvious, instead of why they are equivalent. | "Ze zijn gelijkwaardig, omdat ze allebei gelijkwaardig zijn aan oplosbaarheid, al zie je dat niet meteen (pagina 4)." |

Overall: an accurate and fluent translation with no meaning, maths or number errors; the rank cases, the conditions on $b$ and the particular-plus-nullspace argument read correctly and idiomatically. The findings are one term phrasing ("oplossen naar"), one bracket placement and one sentence order.

Note on the English page (not a finding on the Dutch): the frontmatter title "Solving Ax = b: the complete solution" has plain maths; the Dutch title mirrors it (known to the orchestrator).

## Resolution (2026-12-04, by the translator)

1. Applied: "op te lossen naar de pivotvariabelen" (summary), "los op naar de pivotvariabelen (pivot variables)" (body), "los op naar de pivotvariabelen" (flashcard 1 and Samenvatting).
2. Applied: bracket moved to "**Stap 2, tel de nulruimte (nullspace) erbij op**"; the later sentence is "Het deel uit de nulruimte is een hele deelruimte (subspace; pagina 8)."
3. Applied: "Ze zijn gelijkwaardig, omdat ze allebei gelijkwaardig zijn aan oplosbaarheid, al zie je dat niet meteen (pagina 4)."

Earlier in this run (orchestrator's term rulings and English fixes): "oplosbaar precies als" in the worked example and Samenvatting; Formula label "Eliminatie op $[A\;\;b]$ …" and "The four cases" with `1 \text{ oplossing}`, `0 \text{ of } 1 \text{ oplossing}`; translatedFrom e2d01e84093f.

parity.py: OK. spotcheck.py: one hit, a haar/die hint on "de som" in the summary (false positive: the pronoun refers to $b_3$, not "de som"). status: draft.
