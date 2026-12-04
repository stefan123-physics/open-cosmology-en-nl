Reviewer: Opus. Pair: content/year-2/18.06/complex-matrices-fft.mdx / content-nl/year-2/18.06/complex-matrices-fft.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the twelve Formula labels and the free-standing `\text{}` words ("teruggebracht tot"), the length and inner product, the Hermitian and unitary matrices, the Fourier matrix with Strang's slip in brackets, the orthogonal columns, the FFT factorisation and recursion, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract: "de Fouriermatrix (Fourier matrix)", "de snelle Fouriertransformatie (fast Fourier transform, FFT)", "het inproduct (inner product)", "de lengte in het kwadraat (length squared)", "de geconjugeerde getransponeerde (conjugate transpose)" (main-list form of 8.05), "hermitisch", "unitair (unitary)", "de eenheidscirkel (unit circle)", "de poolvorm (polar form)", "het aantal bewerkingen". Pronouns are right ("de component ... haar complex geconjugeerde", "W ... Het ligt", "F₄ ... haar inverse"). spotcheck.py: no hits. parity.py reports one difference, the label of finding 1 (the English now has `$F_4$`).

The translator's open questions:
- "de zes zesdemachtswortels uit één": accepted (correct spelling, and "uit één" follows the English "of one"); see finding 3 for its bracket.
- "een verkleining met een factor van ongeveer 200": accepted; it is the natural counterpart of the term list's "groeit met een factor van ongeveer ...", and "verkleining" leaves no doubt that the work is divided, not reduced by subtraction.
- "ongeveer 683 keer zo snel": accepted, as the term list prescribes for "times faster".
- "de correctiefactoren (fix-up factors)", "de even-onevenpermutatie (odd–even permutation)": accepted. The hyphenated first part is the right Dutch spelling for a coordinated pair, and putting "even" first matches what P does (evens first).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Orthogonale kolommen, Formula label "Inverse van F4" | minor | The English label is now "Inverse of $F_4$"; the Dutch still has the plain "F4" (parity.py flags it). | `label="Inverse van $F_4$"` |
| 2 | Hermitische en unitaire matrices: "**Symmetrisch wordt hermitisch** (pagina's 5–6)" and "**Orthogonaal wordt unitair** (pagina's 6–7)" | minor | The English-term brackets come later ("Hermitische matrices (Hermitian matrices)", "**unitair** (unitary)"), not at the first prose use of each term, which is the bold run-in sentence (the quoted reading "z hermitisch" aside). | "**Symmetrisch wordt hermitisch** (Hermitian; pagina's 5–6)" and "**Orthogonaal wordt unitair** (unitary; pagina's 6–7)"; then drop the later brackets ("Hermitische matrices hebben ...", "heet **unitair** in plaats van orthogonaal"). |
| 3 | De Fouriermatrix: "de zes zesdemachtswortels uit één" | minor | A subject term without its English bracket (the label "De eenheidswortel" carries none). | "de zes zesdemachtswortels uit één (sixth roots of one)" |
| 4 | Lengte van een complexe vector: "Een vector ... leeft in $\mathbf{C}^n$" | minor | "leeft in" is a calque of "lives in"; Dutch mathematics says "ligt in" or "is een element van". | "Een vector $z = (z_1, \dots, z_n)$ met complexe componenten ligt in $\mathbf{C}^n$, de complexe $n$-dimensionale ruimte" |

Overall: a faithful and readable translation with no meaning, maths or number errors; the FFT part in particular reads naturally, and Strang's slips keep their brackets. The findings are the label to mirror from the English, two brackets that should move to the first use, one missing bracket and one calque.

## Resolution (2026-12-04, by the translator)

1. Applied, mirroring the English: label "Inverse van $F_4$".
2. Applied: "(Hermitian; pagina's 5–6)" and "(unitary; pagina's 6–7)" on the bold run-in sentences; the later brackets on "Hermitische matrices" and "**unitair**" removed.
3. Applied: "de zes zesdemachtswortels uit één (sixth roots of one)".
4. Applied: "ligt in $\mathbf{C}^n$".

parity.py: OK. spotcheck.py: no hits. translatedFrom refreshed to 8d74a2d1241b. status: draft.
