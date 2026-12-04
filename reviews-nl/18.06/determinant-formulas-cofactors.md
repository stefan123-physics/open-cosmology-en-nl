Reviewer: Opus. Pair: content/year-2/18.06/determinant-formulas-cofactors.mdx / content-nl/year-2/18.06/determinant-formulas-cofactors.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the seven Formula labels and their free-standing `\text{}` words, the derivation for $2 \times 2$ and $3 \times 3$, the big formula, the $4 \times 4$ example, cofactors, the three formulas, the tridiagonal matrices, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Pronouns are right ("de grote formule, met haar $n!$ termen", "een $4 \times 4$-matrix ... Van haar 24 termen", "de cofactor ... zijn minor", "de rij ... herhaalt ze zich"). No em dashes.

The translator's questions:
- `\sum_{n! \text{ termen}}`: accepted. "n! terms" under the sum is a stand-alone word, not a symbol label such as $v_\text{max}$, so STIJL §3 asks for it to be translated; parity.py is OK with it.
- Cofactor tex `\text{de } (n - 1) \times (n - 1) \text{-matrix met rij } i \text{ en kolom } j \text{ geschrapt}`: accepted. It renders as "de (n − 1) × (n − 1)-matrix met rij i en kolom j geschrapt", which is correct Dutch (an absolute construction, as in "met de deur dicht"). "zonder rij $i$ en kolom $j$", as in the flashcard and the summary, would be a little smoother but is not needed.
- New terms: "de grote formule (big formula)" good (Strang's own name, translated literally; the bracket sits at the first use in prose); "de antidiagonaal (counter-diagonal)" good, the usual Dutch word; "de cofactorontwikkeling (cofactor expansion)" good, but with "naar", not "langs" (finding 5); "de minor" without bracket, as the term extract says.

Spot-check script: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Van de eigenschappen naar een formule: "Haal je de elementen ervoor, dan blijft een permutatiematrix … over" | minor | "ervoor halen" is unclear for "factoring out the entries". | "Haal je de elementen als factoren buiten de determinant, dan blijft een permutatiematrix (permutation matrix) over" |
| 2 | De grote formule: "**Een voorbeeld van $4 \times 4$**" | minor | Reads oddly; the size belongs to the matrix. | "**Een voorbeeld met een $4 \times 4$-matrix**" |
| 3 | De grote formule: "een uit de permutatie $(4, 3, 2, 1)$ met teken $+1$, een uit $(3, 2, 1, 4)$" | minor | Without accents "een … een" reads as the article; the English means one term each. | "één uit de permutatie $(4, 3, 2, 1)$ met teken $+1$, één uit $(3, 2, 1, 4)$ met teken $-1$" |
| 4 | Cofactoren: "determinanten die **één maat kleiner** zijn"; Samenvatting: "een determinant van maat $n - 1$" | minor | "maat" calques "size"; Dutch speaks of the order of a determinant. | "determinanten die **één orde lager** zijn"; "een determinant van orde $n - 1$" |
| 5 | Tridiagonale matrices: "cofactorontwikkeling (cofactor expansion) langs de eerste kolom"; also "cofactoren langs rij 1" (twice), "De **cofactorformule** … langs rij 1, of langs elke rij $i$", flashcard "Cofactorformule langs rij 1" | minor | "langs" calques "along"/"down". The term extract and the reviewed 18.02 page use "de ontwikkeling naar de eerste rij"; keep the same preposition here. | "cofactorontwikkeling (cofactor expansion) naar de eerste kolom"; "cofactoren naar rij 1"; "De **cofactorformule** (cofactor formula) naar rij 1, of naar elke rij $i$"; "Cofactorformule naar rij 1" |
| 6 | Tridiagonale matrices: "De rij is dus $1, 0, -1, -1, 0, 1$, en daarna herhaalt ze zich" | minor | On a page where "rij" always means a row of a matrix, "de rij" for the sequence is confusing. | "De getallenrij is dus $1, 0, -1, -1, 0, 1$, en daarna herhaalt ze zich" |
| 7 | Quiz question 2: "Welk teken krijgt de cofactor $C_{23}$ voor zijn minor?" | minor | "voor" can be read as "for" rather than "in front of". | "Welk teken krijgt de cofactor $C_{23}$ vóór zijn minor?" |

Overall: a faithful translation with no meaning, maths or number errors; the derivation, the big formula, the $4 \times 4$ example and the cofactor recursion all say what the English says, and the worked example checks out unchanged. The findings are style and terms, the most useful being "naar" instead of "langs" for expansions (as in 18.02) and "orde" instead of "maat".

## Resolution (2026-12-04, by the translator)

1. Applied: "Haal je de elementen als factoren buiten de determinant, dan blijft een permutatiematrix (permutation matrix) over".
2. Applied: "**Een voorbeeld met een $4 \times 4$-matrix**".
3. Applied: "één uit … één uit …".
4. Applied: "één orde lager" and "een determinant van orde $n - 1$".
5. Applied: "naar" instead of "langs" throughout (the cofactor expansion, cofactors along row 1 (twice), the cofactor formula, the flashcard front).
6. Applied: "De getallenrij is dus …".
7. Applied: "vóór zijn minor".

translatedFrom unchanged (38028503b77c; the English did not change). parity.py: OK. spotcheck.py: no hits. status: draft.
