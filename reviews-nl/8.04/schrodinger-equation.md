Reviewer: Opus. Pair: content/year-2/8.04/schrodinger-equation.mdx / content-nl/year-2/8.04/schrodinger-equation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, all eighteen Formula labels, the derivations of the momentum and energy operators, the general free solution, the two features of the equation (with the bracketed note on real solutions), the potential and position operator, the commutators and Pauli matrices, the two properties and three dimensions, Born's interpretation, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the Dutch 8.05 pages: "de impulsoperator (momentum operator)", "de plaatsoperator (position operator)", "de eigentoestand (eigenstate)", "de hamiltoniaan (Hamiltonian)", "de laplaciaan (Laplacian)", "de onbepaaldheidsrelatie van Heisenberg" (decision 29), "spin ½" (as 8.05 and the 8.04 additions), "de regel van Born", "kanonieke" with k, "het linkerlid / het rechterlid", "de tijdsevolutie" (as 8.05 Sets 6 and 7). Pronouns are right ("de vergelijking ... Ze bevat", "het elektron ... zijn golflengte", "een plaatscomponent ... haar eigen", "de potentiaal ... waarin ze").

The translator's questions:
- `\int_{\text{hele ruimte}}`: not accepted (finding 10). STIJL §3 never translates labels in a subscript or superscript, and every earlier Dutch page keeps the words under an integral or sum in English: `\int_{\text{body}}` (8.01 centre-of-mass), `\int_{\text{unit disc}}` (18.02 divergence-theorem, stokes-theorem), `\oint_{\text{unit circle}}` (18.02), `\sum_{\text{states}}` (8.044), `\int_{\text{accessible}}` (8.044). Translating it here alone would be inconsistent; if the owner wants such subscripts in Dutch, that is a site-wide decision for STIJL.
- Brackets left out for "kansdichtheid", "Gaussische golfpakketten", "eenheidsmatrix", "spoor": "kansdichtheid" and "Gaussische golfpakketten" occur only inside bracketed asides that mirror the English asides; leaving the bracket out there is right under the orchestrator rule and acceptable. For "eenheidsmatrix" and "spoor" there is a better place: the first "eenheidsmatrix" stands outside the aside, and the aside ("een korte reden, die niet in de aantekeningen staat: ...") reads well as its own sentence, which lets both terms carry their bracket (finding 7).
- "eigenwaarde (eigenvalue)" and "De regel van Born (Born's rule)" bracketed first in the Samenvatting: accepted; neither occurs in the body prose before (the Formula label "De regel van Born" is a label, and the body speaks of "de interpretatie van Born").
- "de integraal van Fourier (Fourier integral)": accepted; it follows decision 1 ("de reeks van Fourier" in 18.03) and 8.05's "sommen van Fourier".
- "de kanonieke commutatierelatie" and "de matrixmechanica (matrix mechanics)": accepted (kanoniek with k as in the 8.05 additions; "matrixmechanica" is the standard Dutch word).

Spot-check script: two hits. Line 15 "De vergelijking met matrices helpt": not a pronoun problem, but "vergelijking" can be read as "equation" on a page full of equations (finding 3). Line 106 "zijn energie" refers to "het elektron": correct.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De impulsoperator, last sentence: "een eigenvector is een vector die een matrix alleen uitrekt, zonder hem te draaien" | error | Dutch reads "die" as the subject first, so the sentence says that the vector stretches the matrix; the English says the matrix stretches the vector. | "en een eigenvector is een vector die door de matrix alleen wordt uitgerekt, zonder dat hij draait." |
| 2 | Title | minor | The English order is "Momentum and position operators"; the Dutch puts the position operator first. | "De impulsoperator, de plaatsoperator en de vergelijking van Schrödinger" |
| 3 | De impulsoperator: "De vergelijking met matrices helpt" | minor | "vergelijking" is ambiguous (equation/comparison) on this page; the English says "analogy". | "De analogie met matrices helpt" |
| 4 | Intro: "de interpretatie van Born van de golffunctie (wavefunction)" | minor | Two "van" phrases in a row read heavily. | "en de manier waarop Born de golffunctie (wavefunction) interpreteert" |
| 5 | De vergelijking van Schrödinger voor een vrij deeltje, "Hiermee los je ...": "en hang dan gewoon $e^{-i\omega(k)t}$ aan elke vlakke golf" | minor | "aanhangen" is a calque of "attach"; mathematically the factor multiplies each wave. | "en vermenigvuldig dan gewoon elke vlakke golf met $e^{-i\omega(k)t}$" |
| 6 | Lineaire operatoren en commutatoren: "de productregel (product rule) (aantekeningen, pagina 5)" and "de quantummechanica (quantum mechanics) (aantekeningen, pagina 6)" | minor | Two brackets stacked (orchestrator rule). | "de productregel (product rule; aantekeningen, pagina 5)"; "van de quantummechanica (quantum mechanics; aantekeningen, pagina 6)" |
| 7 | Matrices die niet commuteren, last paragraph: "maal de eenheidsmatrix (een korte reden, die niet in de aantekeningen staat: het spoor ...)" | minor | "eenheidsmatrix" and "spoor" get no English bracket; the aside can be a sentence of its own, which makes room for both brackets without stacking. | "... een commutator hebben die gelijk is aan een getal maal de eenheidsmatrix (identity matrix). Een korte reden, die niet in de aantekeningen staat: het spoor (trace) van elke commutator van eindige matrices is nul, terwijl het spoor van $i\hbar$ maal de eenheidsmatrix dat niet is." |
| 8 | Lineaire operatoren en commutatoren: "Met deze betrekking kun je ..." | minor | The same thing was just called "commutatierelatie"; "betrekking" switches word for no reason. | "Met deze relatie kun je ..." |
| 9 | Wat de golffunctie betekent: "een deeltje beschreef dat zich kon uitspreiden" and "een golffunctie die zich in alle richtingen uitspreidde" | minor | "zich uitspreiden" is said of wings or a cloth; for a particle or a wave Dutch says "uitsmeren" or "verspreiden". | "een deeltje beschreef dat over de ruimte uitgesmeerd kon zijn"; "een golffunctie die zich in alle richtingen verspreidde" |
| 10 | Formula "Normering": `\int_{\text{hele ruimte}}` | minor | A label in a subscript is never translated (STIJL §3), and all earlier Dutch pages keep such subscripts in English (`\int_{\text{body}}`, `\int_{\text{unit disc}}`, `\sum_{\text{states}}`). | `\int_{\text{all space}}` (unchanged from the English) |
| 11 | Frontmatter: `translatedFrom` | minor | Stale: the English Formula label "Computing $[\hat x, \hat p]$" was changed after translation (the Dutch label "$[\hat x, \hat p]$ berekenen" already follows it). | Refresh `translatedFrom`. |

Note on the English page: no maths as plain text remains in its Formula labels, Step titles or WorkedExample title (the label "Computing $[\hat x, \hat p]$" has been fixed).

Overall: a faithful, readable translation with correct physics and terms that match 8.05; the derivations and the bracketed notes on real solutions and the uncertainty bound come across exactly. The one error is an ambiguous relative clause that, read naturally, reverses who stretches whom in the eigenvector analogy. The minor findings are stacked brackets, two missing brackets that a small rewrite of the aside fixes, a few calques, and keeping the subscript `\text{all space}` in English as on every earlier page.

## Resolution (2026-12-04, by the translator)

1. Applied: "een eigenvector is een vector die door de matrix alleen wordt uitgerekt, zonder dat hij draait."
2. Applied: title "De impulsoperator, de plaatsoperator en de vergelijking van Schrödinger".
3. Applied: "De analogie met matrices helpt".
4. Applied: "en de manier waarop Born de golffunctie (wavefunction) interpreteert aan bod".
5. Applied: "en vermenigvuldig dan gewoon elke vlakke golf met $e^{-i\omega(k)t}$".
6. Applied: "(product rule; aantekeningen, pagina 5)" and "(quantum mechanics; aantekeningen, pagina 6)".
7. Applied: the aside is now its own sentence; "de eenheidsmatrix (identity matrix)" and "het spoor (trace)" carry their brackets.
8. Applied: "Met deze relatie kun je".
9. Applied: "dat over de ruimte uitgesmeerd kon zijn" and "die zich in alle richtingen verspreidde".
10. Applied: `\int_{\text{all space}}` restored.
11. Applied: translatedFrom refreshed to "9b4fe5637209". The orchestrator's label "$[\hat x, \hat p]$ berekenen" is kept.

parity.py: OK. spotcheck.py: one hit (line 106, "zijn energie" refers to het elektron), correct as it is. status: draft.
