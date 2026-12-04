Reviewer: Opus. Pair: content/year-2/18.06/factorization-a-lu.mdx / content-nl/year-2/18.06/factorization-a-lu.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the ten Formula labels, inverses and transposes of products, the 2 × 2 example with LDU, the 3 × 3 argument for L over E, the operation count with the bracketed note on Strang's limits, permutations, the worked example and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms: "de factorisatie (factorization)", "inverteerbaar (invertible)", "de getransponeerde (transpose)", "het pivotelement (pivot)", "de multiplicator (multiplier)", "de benedendriehoeksmatrix (lower triangular matrix)", "de diagonaalmatrix (diagonal matrix)", "de rijverwisselingen (row exchanges)", "het voorwaartse product", "het aantal bewerkingen" (label), "het rechterlid (right-hand side)", "de permutatiematrices (permutation matrices)", "de eenheidsmatrix (identity matrix)", "de groep (group)", "de cyclus" (plural "cycli", correct). Pronouns are right ("de eliminatie ... haar", "$L$ ... haar diagonaal", "een enkele verwisseling is haar eigen inverse", quiz "Ze is de eenheidsmatrix"). "miljoen" is right; the number in maths ($3.3 \times 10^8$) is untouched, as it should be.

Spot-check script: two hits, labels "L als product van inversen" and "Voorwaarts product E" (maths as plain text): they follow the English as it stood before the orchestrator's fix and are not findings here.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Hoe duur is eliminatie?: "zoals de integraalrekening laat zien" | minor | "calculus" is "de analyse (calculus)" on the earlier Dutch university pages (18.01, 18.02, twelve uses); "de integraalrekening" is only half of calculus and breaks the series. | "zoals de analyse (calculus) laat zien" |
| 2 | Drie bij drie: "In de omgekeerde volgorde zit niets elkaar in de weg" | minor | "elkaar" needs a plural subject; "niets ... elkaar" is ungrammatical. | "In de omgekeerde volgorde hindert niets (pagina's 10–12):" or "In de omgekeerde volgorde zitten de stappen elkaar niet in de weg" |
| 3 | Permutaties: "twee cycli, zoals de cyclus die rij 2 naar rij 1 ... brengt" | minor | "de cyclus" is a subject term of permutations (it recurs in the course) and has no English bracket, while "groep (group)" next to it has one. | "en twee cycli (cycles), zoals de cyclus die ..." |
| 4 | Permutaties: "permutatiematrices van afmeting $4 \times 4$"; summary "er zijn er 6 van afmeting 3 × 3" | minor | "van afmeting" (singular) is unidiomatic; the previous page uses the plural "afmetingen" for the shape of a matrix. | "Er zijn $4! = 24$ permutatiematrices met afmetingen $4 \times 4$"; summary "er zijn er 6 met afmetingen 3 × 3" (or "6 permutatiematrices van 3 × 3") |
| 5 | A = LU voor een 2 × 2-matrix: "Neem $A$ met eerste pivotelement (pivot) 2 en multiplicator (multiplier) 4" | minor | Reads as if "pivotelement 2" were a name; Dutch needs "als". | "Neem een matrix $A$ met als eerste pivotelement (pivot) 2 en als multiplicator (multiplier) 4" |
| 6 | Opening: "de meest elementaire factorisatie van een matrix" | minor | "elementair" is a technical word in Dutch linear algebra (elementaire matrix, elementaire rijoperatie), which the elimination matrices here are; "basic" means simplest. | "de meest fundamentele factorisatie van een matrix" |

Overall: an accurate translation with no meaning, maths or number errors, and good handling of the socks-and-shoes image and the operation count. The findings are "integraalrekening" instead of the series term "analyse", one ungrammatical "niets ... elkaar", a missing bracket for "cyclus", and small idiom points about matrix size and "elementair".

## Resolution (2026-12-04, by the translator)

1. Applied: "zoals de analyse (calculus) laat zien".
2. Applied: "In de omgekeerde volgorde zitten de stappen elkaar niet in de weg".
3. Applied: "twee cycli (cycles), zoals de cyclus die …".
4. Applied: "met afmetingen $4 \times 4$" in the body and "6 met afmetingen 3 × 3" in the summary.
5. Applied: "Neem een matrix $A$ met als eerste pivotelement (pivot) 2 en als multiplicator (multiplier) 4".
6. Applied: "de meest fundamentele factorisatie van een matrix".

Orchestrator's change: labels "$L$ als product van inversen", "Voorwaarts product $E$" and "$L$" now have their maths in dollars; translatedFrom refreshed (4eebd8c9d8bd). The title "Factorisatie in A = LU" follows the English title, which still has plain-text maths.

parity.py: OK. spotcheck.py: no hits. status: draft.
