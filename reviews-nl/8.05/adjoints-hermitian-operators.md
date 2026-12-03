Reviewer: Opus. Pair: content/year-3/8.05/adjoints-hermitian-operators.mdx / content-nl/year-3/8.05/adjoints-hermitian-operators.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the thirteen Formula labels and the `\text{}` words of the formulas, linear functionals and the representation theorem, the definition and linearity of the adjoint, the $\mathbb{C}^3$ example and the matrix rule, Dirac notation and the identity as a sum of ket-bra pairs, the theorem for complex spaces with the polarisation identity, Hermitian operators, the worked example (problem and four steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The maths wording is right: "voor elke lineaire functionaal ... is er een **unieke** vector", "ontwikkelt $v$ in een orthonormale basis", "waar het geconjugeerd moet staan", "dan en slechts dan als", "wat $(u, Tv)$ niet afzondert", "met het tegengestelde teken", "de stelling dwingt $T^\dagger = T$ af", "Spiegeling in de x-as", "De nuloperator". The stand-alone words in formulas are translated (`\text{voor alle }`, `\text{dan en slechts dan als}`, `\text{ reëel is voor alle }`). The English nested brackets became separate sentences or ", zie transcript, ..." (Hermitian conjugate, identity operator, surjective, the name of the polarisation identity), so nothing is stacked. The leadsTo is a plain string. spotcheck.py reports no hits.

Terms asked about:
- "de geadjungeerde (adjoint)": accepted. It is the standard Dutch name of the operator adjoint T†, and it is a different object from the classical adjugate of 18.06 ("de geadjugeerde matrix", main list row `adjoint-matrix`, the transposed cofactor matrix). The two spellings now separate two concepts; TERMEN should get a row "adjoint (of an operator) | de geadjungeerde | not the 18.06 adjugate (de geadjugeerde matrix)" so a later translator does not "correct" one into the other.
- "zelfgeadjungeerd (self-adjoint)": accepted, one word, matching "de geadjungeerde".
- "het kruisje (dagger)": accepted. Dutch physicists say "dagger" or "kruis(je)"; the English bracket makes the link to $T^\dagger$ as spoken.
- "de identiteitsoperator (identity operator)": accepted, main list (8.05) and the Dutch Lecture 6 page. The summary's "de identiteit (identity)" and the quiz choice "De identiteit" for the operator are fine; "de eenheidsmatrix" stays for the matrix (Lecture 5, spin one-half), as here nowhere a matrix is meant.
- "de hermitisch geconjugeerde (Hermitian conjugate)" and "de geconjugeerde getransponeerde (conjugate transpose)": as in TERMEN; the page links the names as the TERMEN row asks (the adjoint is the Hermitian conjugate, its matrix in an orthonormal basis the conjugate transpose).
- "de polarisatie-identiteit", "de Diracnotatie", "de lineaire functionaal", "hermitisch", "unitair": as in TERMEN.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Hetzelfde in de Diracnotatie: "Resultaten zoals "matrices van producten worden met elkaar vermenigvuldigd" volgen in één regel." | minor | Calque of "matrices of products multiply"; the Dutch says the matrices of products are multiplied together, not that the matrix of a product is the product of the matrices. | "Resultaten zoals "de matrix van een product is het product van de matrices" volgen in één regel." |
| 2 | Quiz 3, explanation: "in een andere basis komen de inproducten van de basisvectoren in de regel voor." | minor | "in de regel" also means "as a rule, usually", so the sentence can be read as "usually occur". | "in een andere basis komen de inproducten van de basisvectoren in het voorschrift voor de matrix te staan." |
| 3 | Als (v, Tv) = 0 voor elke v: "Samen geven ze wat gewoonlijk de **polarisatie-identiteit** (polarisation identity) heet. De naam wordt in het college niet gebruikt (transcript, pagina 18):" | minor | Splitting the bracket made the colon hang on the sentence about the name, so the formula seems to follow "De naam wordt ... niet gebruikt". | "Samen geven ze wat gewoonlijk de **polarisatie-identiteit** (polarisation identity) heet, een naam die het college zelf niet gebruikt; zie transcript, pagina 18:" |
| 4 | Same section: "Elke term rechts heeft de vorm $(w, Tw)$, dus is nul, en $T = 0$." | minor | "dus is nul" lacks a subject. | "Elke term rechts heeft de vorm $(w, Tw)$ en is dus nul, zodat $T = 0$." |
| 5 | De geadjungeerde van een operator, last paragraph: "alleen het recept voor haar matrix hangt van de basis af" | minor | The rest of the page treats the adjoint as an operator, masculine: "hij is lineair" (summary, body, flashcard), "zijn matrix" (summary, worked example). "haar" here breaks that. | "alleen het recept voor zijn matrix hangt van de basis af" |
| 6 | Hermitische operatoren: "Voor de andere geeft de reëelheid $(Tv, v) = \dots$" | minor | "de reëelheid" is not a usual Dutch word. | "Voor de andere richting geeft het feit dat $(v, Tv)$ reëel is: $(Tv, v) = \dots$" |
| 7 | Same paragraph: "... **unitair** (unitary) te zijn, en ook dat vraagt de stelling." | minor | "vraagt de stelling" reads as "the theorem asks that"; the English says the result also needs the theorem. | "... **unitair** (unitary) te zijn; ook daarvoor is de stelling nodig." |
| 8 | Same paragraph: "de verschuiving naar rechts (right shift)" | minor | The Dutch Lecture 6 page (linear-operators-matrices) names the same operator "de rechtsverschuiving (right shift)". | "de rechtsverschuiving (right shift)" |
| 9 | Uitgewerkt voorbeeld, Opgave: "(a) Laat op $\mathbb{C}^2$ met het standaardinproduct $T(v_1, v_2) = \dots$" and "(b) Laat $H = \dots$" | minor | "Laat ..." for "let ..." is a calque and the sentence has no verb besides the formula. | "(a) Neem op $\mathbb{C}^2$ met het standaardinproduct $T(v_1, v_2) = \dots$" and "(b) Neem $H = \dots$" |

Note for the English page (plain-text maths): no title, label or caption has maths outside `$…$`; the heading "When (v, Tv) = 0 for every v" has plain maths, which the Dutch copies.

Overall: an accurate translation with no meaning, physics, maths or number errors; the representation theorem, the adjoint, the matrix rule and the polarisation proof are correct and the terms match TERMEN and the reviewed 8.05 pages. The findings are small: one calqued phrase about matrices of products, an ambiguous "in de regel", a pronoun that switches gender for the adjoint, and the right shift named differently from Lecture 6.

## Resolution (2026-12-03, by the translator)

1. Applied: "de matrix van een product is het product van de matrices".
2. Applied: "in het voorschrift voor de matrix te staan".
3. Applied: "..., een naam die het college zelf niet gebruikt; zie transcript, pagina 18:".
4. Applied: "en is dus nul, zodat $T = 0$".
5. Applied: "zijn matrix". The adjoint is masculine throughout (orchestrator decision). The intro's "Ze wordt opgebouwd" became "De geadjungeerde wordt opgebouwd", so that no feminine pronoun refers to the adjoint.
6. Applied with a change: the suggested wording added inline maths "$(v, Tv)$" that the English lacks (parity failed). It now reads "Voor de andere richting geeft het reëel zijn van de verwachtingswaarde: $(Tv, v) = \dots$".
7. Applied: "; ook daarvoor is de stelling nodig."
8. Applied: "de rechtsverschuiving (right shift)", as on Lecture 6.
9. Applied: "(a) Neem op ..." and "(b) Neem $H = \dots$".

parity.py: OK. spotcheck.py: no hits. status: draft.
