Reviewer: Opus. Pair: content/year-2/18.06/diagonalization-and-powers.mdx / content-nl/year-2/18.06/diagonalization-and-powers.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the ten Formula labels and their free-standing `\text{}` words ("en", "voor", "als alle"), the eigenvector matrix, diagonalisation, powers and stability, the two multiplicities, difference equations, Fibonacci with the page's own completion, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract: "de eigenvectormatrix (eigenvector matrix)", "de eigenwaardematrix (eigenvalue matrix)", "de algebraïsche / meetkundige multipliciteit", "de karakteristieke veelterm (characteristic polynomial)" as in 18.03, "het stelsel van eerste orde (first-order system)", "een toevallig gekozen (random) matrix" as decided for 18.06, "het pivotelement (pivots)". `\text{voor } k \to \infty` is the right Dutch for "as $k \to \infty$". Decimals inside `$…$` are left to the build step; the summary has "1,618" and "−0,618". No em dashes.

Translator's questions: no bracket after "de methode van Gram-Schmidt" is right (the English name adds nothing), and no bracket after "de Jordannormaalvorm" is required, because it stands inside a bracketed aside (orchestrator rule). "Het [eerste college](…) over eigenwaarden (eigenvalues) vond ze" is grammatical but can be misread (finding 1). "zijn eigen vrolijke weg" is a calque (finding 7). "de differentievergelijking" and "exploderen" (blow up; the main list has "onbegrensd groeien", with "exploderen" as its "ook" form, and 18.03 uses it once) are accepted. The term "de differentievergelijking" appears only in a heading, a label and the summary, so it has no natural place for an English bracket; leaving it without one is acceptable.

Spot-check script: no hits. parity.py: two differences, the labels "$A$ times its eigenvectors" and "The $k$-th power" (findings 2 and 3).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opening: "Het [eerste college](…) over eigenwaarden (eigenvalues) vond ze." | minor | With "ze" after the verb the sentence can be read as "ze (they) vond het eerste college"; the link also covers less than the English link text ("first lecture on eigenvalues"). | "In het [eerste college over eigenwaarden](/courses/18-06/eigenvalues-and-eigenvectors) (eigenvalues) heb je ze gevonden." |
| 2 | De eigenvectormatrix S: Formula label "A keer haar eigenvectoren" | minor | The English label is now "$A$ times its eigenvectors". | `label="$A$ keer haar eigenvectoren"` |
| 3 | Machten van A: Formula label "De k-de macht" | minor | The English label is now "The $k$-th power". | `label="De $k$-de macht"` |
| 4 | De eigenvectormatrix S: "Stel dat $A$ $n$ lineair onafhankelijke …" | minor | Two maths symbols side by side ("$A$ $n$") are hard to read and to hear. | "Stel dat de matrix $A$ in totaal $n$ lineair onafhankelijke (linearly independent) eigenvectoren … heeft" |
| 5 | De eigenvectormatrix S: "Dit is de nieuwe factorisatie … naast $A = LU$ uit eliminatie" | minor | First use of the subject term on the page, without the English bracket. | "naast $A = LU$ uit eliminatie (elimination)" |
| 6 | De eigenvectormatrix S: "en voor hen werkt dit allemaal niet" | minor | "hen" refers to persons; for things Dutch uses "daarvoor". | "en daarvoor werkt dit allemaal niet" |
| 7 | Differentievergelijkingen: 'Elk stuk gaat dan "zijn eigen vrolijke weg"' | minor | Calque of "its own merry way"; the Dutch idiom is "zijn eigen gang gaan". | 'Elk stuk gaat dan "vrolijk zijn eigen gang"' |
| 8 | Welke matrices: heading "Welke matrices te diagonaliseren zijn" | minor | Stiff; the adjective reads better. | "Welke matrices diagonaliseerbaar zijn" |
| 9 | Welke matrices: "de karakteristieke veelterm (characteristic polynomial) (hier 2)" | minor | Two brackets stacked (orchestrator rule). | "hoe vaak ze een wortel is van de karakteristieke veelterm (characteristic polynomial), hier 2;" |
| 10 | Fibonaccigetallen: "nemen bij elke stap toe met ongeveer $1.618$"; summary "groeien met ongeveer 1,618 per stap"; Samenvatting, last bullet | minor | In Dutch "toenemen met 1,618" reads as adding 1,618; the growth is by a factor, as the quiz says ("met een factor van ongeveer"). The English "increase by" is looser, but the Dutch should not suggest addition. | "worden bij elke stap ongeveer $1.618$ keer zo groot"; summary and last bullet: "groeien met een factor van ongeveer 1,618 per stap" |
| 11 | Fibonaccigetallen: Formula label "De eigenwaarden van Fibonacci" | minor | Reads as if Fibonacci had eigenvalues. | `label="De eigenwaarden bij Fibonacci"` |
| 12 | Fibonaccigetallen: "De grote bepaalt de groei" | minor | Of two eigenvalues, Dutch says "de grootste". | "De grootste bepaalt de groei" |
| 13 | Uitgewerkt voorbeeld, "Ontwikkel de beginvector": "… dus $c_2 = 1$ en $c_1 = 2$. Dus $u_k = …$" | minor | "Dus … Dus" twice in a row. | "Daarmee is $u_k = 2 \cdot 5^k(1, 1) + 2^k(1, -2)$." |
| 14 | Samenvatting, third bullet: "en die heeft $\begin{pmatrix} 2 & 1 \ 0 & 2 \end{pmatrix}$ niet" | minor | "die" can refer to the multiplicity as well as to the eigenvectors. | "en die eigenvectoren heeft $\begin{pmatrix} 2 & 1 \ 0 & 2 \end{pmatrix}$ niet" |

Overall: an accurate translation with no meaning, maths or number errors; the factorisation, the stability rule, the two multiplicities and the Fibonacci completion all match the English. The findings are two labels to mirror the English change, one stacked bracket, one missing bracket, the additive reading of "toenemen met 1,618", and wording points.

## Resolution (2026-12-04, by the translator)

1. Applied: "In het [eerste college over eigenwaarden](…) (eigenvalues) heb je ze gevonden."
2. Applied: label "$A$ keer haar eigenvectoren", mirroring the English.
3. Applied: label "De $k$-de macht", mirroring the English.
4. Applied: "Stel dat de matrix $A$ in totaal $n$ lineair onafhankelijke …".
5. Applied: "eliminatie (elimination)".
6. Applied: "en daarvoor werkt dit allemaal niet".
7. Applied, with the orchestrator's wording (c): "vrolijk zijn eigen gang".
8. Applied: heading "Welke matrices diagonaliseerbaar zijn".
9. Applied: "(characteristic polynomial), hier 2;".
10. Applied, with the orchestrator's wording (d): body "worden bij elke stap ongeveer $1.618$ keer zo groot"; summary and last bullet "groeien met een factor van ongeveer 1,618 per stap".
11. Applied: label "De eigenwaarden bij Fibonacci".
12. Applied: "De grootste bepaalt de groei".
13. Applied: "Daarmee is $u_k = …$".
14. Applied: "en die eigenvectoren heeft … niet".
translatedFrom refreshed.

parity.py: OK. spotcheck.py: no hits. status: draft.
