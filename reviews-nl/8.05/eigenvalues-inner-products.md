Reviewer: Opus. Pair: content/year-3/8.05/eigenvalues-inner-products.mdx / content-nl/year-3/8.05/eigenvalues-inner-products.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the sixteen Formula labels and the `\text{}` words of the formulas, the independence proof, the characteristic polynomial, the move from dot products to inner products, the axioms, orthonormal bases and Hilbert spaces, Gram-Schmidt and orthogonal complements, bras and the dual space, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The maths wording is right: "een eigenvector die niet nul is", "het bewijs gaat uit het ongerijmde (by contradiction)", "in tegenspraak met de keuze van $k$ als kleinste", "valt ... volledig in factoren uiteen", "meervoudige nulpunten zijn ontaarde eigenwaarden", "lineair in het tweede argument, en dus geconjugeerd lineair in het eerste", "die dezelfde deelruimte opspant", "op unieke wijze uiteen in een deel in $U$ en een deel dat er orthogonaal op staat", "de ruimte moet volledig (complete) zijn". The stand-alone words in formulas are translated (`\text{eigenvectoren met eigenwaarde }`, `\text{ met }`, `\text{ alleen voor }`, `\text{ voor alle }`); `\text{null}` is kept as notation in the null-space formula and in the summary (noted only, the orchestrator decides). The English stacked brackets became ", zie transcript, pagina N" (null space, normalised) or the allowed combined run-in "**Stelling** (theorem; transcript, pagina's 2–3)", so nothing is nested. The leadsTo is a plain string. Pronouns are right: "een eendimensionale deelruimte ... haar vectoren", "zijn matrix ... haar determinant" (de matrix), "de norm ... Ze voldoet", "de verzameling ... haar complement", "de bra ... het is een afbeelding: ze neemt een ket". spotcheck.py reports no hits.

Terms asked about:
- "de ongelijkheid van Cauchy-Schwarz (Schwarz inequality)": accepted. It is the standard Dutch name, the English bracket keeps the lecture's "Schwarz", and it is used the same way in the prose, the label and the summary. The "?" on the TERMEN row can go.
- "de inproductruimte (inner product space)" and "de Cauchyrij (Cauchy sequence)": accepted; one word with the name's capital, as STIJL §2 asks, and the usual Dutch university terms.
- "het argument" for an entry of the inner product: accepted ("lineair in het tweede argument" is standard Dutch mathematics) and used consistently in prose, quiz, flashcards and labels.
- "het scalair product" for the dot product: right here, since the page contrasts it with the inproduct; matches the TERMEN addition from spin-one-half-states-operators.
- "bracket" kept in English in quotes: accepted; it carries Dirac's bra + ket pun, which a Dutch word would lose.
- "de complex geconjugeerde (complex conjugate)", "ontaard (degenerate)", "de karakteristieke veelterm", "de duale ruimte", "eindigdimensionaal", "volledig": as in TERMEN.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary (frontmatter): "De methode van Gram-Schmidt (Gram–Schmidt) bouwt ..." | minor | The bracket repeats the same names; STIJL §2: no bracket when the Dutch and English are the same. The same holds for "positief (positive)" earlier in the summary, which is close to the same word and not a term. | "De methode van Gram-Schmidt bouwt ..."; "... geconjugeerd symmetrisch (conjugate-symmetric), positief, en lineair ..." |
| 2 | Intro: "Het maakt de eigenwaarden af en voegt dan ..." | minor | "de eigenwaarden afmaken" is a calque of "finishes eigenvalues" and reads as "kills off the eigenvalues". | "Het rondt het onderwerp eigenwaarden af en voegt dan ..." |
| 3 | Elke complexe operator heeft een eigenwaarde: "Over de complexe getallen valt elke zulke veelterm volledig in factoren uiteen" | minor | "elke zulke" is not idiomatic Dutch. | "Over de complexe getallen valt zo'n veelterm altijd volledig in factoren uiteen" |
| 4 | Van scalaire producten naar inproducten: "Dat brengt op het idee de componenten van een van de twee vectoren te conjugeren." | minor | The object of "brengt" is missing ("brengt wie op het idee?"); reads unfinished. | "Dat brengt je op het idee om de componenten van een van de twee vectoren te conjugeren." |
| 5 | De axioma's: "Alleen het tweede argument moest lineair zijn. Voor het eerste argument volgt het dan uit de geconjugeerde symmetrie ..." | minor | "het" has no clear antecedent ("volgt het": what follows?); the English says how the first entry behaves follows. | "Hoe het eerste argument zich gedraagt, volgt dan uit de geconjugeerde symmetrie, waarbij complex geconjugeerden verschijnen" |
| 6 | Quiz 1, explanation: "een vector die niet nul is met lengte nul; daarom ..." | minor | Without a comma "die niet nul is met lengte nul" can be read as one relative clause; the worked example has the comma. | "een vector die niet nul is, met lengte nul; daarom is de complex geconjugeerde nodig." |

Note for the English page (plain-text maths in a label): the Formula label "Inner product on n-tuples of complex numbers" has the symbol n outside `$…$` (the Dutch copies it as "n-tallen"); "$n$-tuples" would let read-aloud say it from TeX.

Overall: an accurate and careful translation with no meaning, physics, maths or number errors; the proofs, the axioms, the Hilbert-space completeness condition and the bra/ket correspondence read clearly and use the terms consistently with the reviewed 8.05 pages. The findings are two unnecessary brackets and a few small calques or unclear antecedents.

## Resolution (2026-12-03, by the translator)

1. Applied: "(Gram–Schmidt)" and "(positive)" brackets removed from the summary.
2. Applied: "Het rondt het onderwerp eigenwaarden af en voegt dan ...".
3. Applied: "valt zo'n veelterm altijd volledig in factoren uiteen".
4. Applied: "Dat brengt je op het idee om de componenten ...".
5. Applied: "Hoe het eerste argument zich gedraagt, volgt dan uit de geconjugeerde symmetrie, waarbij complex geconjugeerden verschijnen".
6. Applied: comma added in quiz 1's explanation.

Note on the English label "n-tuples": not changed (English page, for the orchestrator). `\text{null}` stays English (orchestrator decision for the course).

parity.py: OK. spotcheck.py: no hits. status: draft.
