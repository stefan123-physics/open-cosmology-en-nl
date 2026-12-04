Reviewer: Opus. Pair: content/year-2/18.06/markov-matrices-fourier-series.mdx / content-nl/year-2/18.06/markov-matrices-fourier-series.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, the leadsTo line), every heading, the eleven Formula labels, the Markov matrix and its two properties, eigenvalue 1 and the steady state, the transpose argument, Strang's eigenvector (0,6; 33; 0,7) with his 3300 slip, the California/Massachusetts model, the remark on row vectors, the expansion in an orthonormal basis, the Fourier series with the bracketed remark on orthogonal versus orthonormal, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.06 and 18.03 pages: "de Markovmatrix (Markov matrix)", "de stationaire toestand (steady state)", "het spoor (trace)", "de nulruimte (nullspace)", "de linkernulruimte (left nullspace; pagina 6)", "de getransponeerde (transpose; eigenschap 10)", "het inproduct (dot product)", "de reeks van Fourier (Fourier series)", "de Fouriercoëfficiënt". Pronouns are right ("de Markovmatrix ... haar machten", "de eigenvector ... hem / zijn componenten", "de basis ... ze is orthogonaal"). The summary uses Dutch notation (0,6; 33; 0,7), 0,9, 0,1. No em dashes.

parity.py: one difference, the label "Population after $k$ years" (finding 1). spotcheck.py: one hit, the same label (finding 1).

Translator's question: "Fitten aan $u_0 = (0, 1000)$" is understandable but "fitten" is the word for fitting data (TERMEN: supernova-evidence); here the constants are chosen to match the start, so a plainer phrase reads better (finding 6).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Verhuizen tussen twee toestanden: Formula label "Bevolking na k jaar" | minor | The English label is now "Population after $k$ years". | `label="Bevolking na $k$ jaar"` |
| 2 | Eigenwaarde 1 en de stationaire toestand, third bullet: "de eigenvector (eigenvector) $x_1$" | minor | Bracket with the same word as the Dutch (STIJL §2: no bracket when the words are the same); the earlier 18.06 pages have none. | "de eigenvector $x_1$ bij $\lambda = 1$ heeft geen negatieve componenten (components)" |
| 3 | Wat een Markovmatrix is, item 1: "(Markovmatrices komen van kansen (probabilities), en die zijn nooit negatief)" | minor | English-term bracket inside a bracketed aside (orchestrator rule). | "elk element (entry) is $\geq 0$: Markovmatrices komen van kansen (probabilities), en die zijn nooit negatief;" |
| 4 | Eigenwaarde 1 en de stationaire toestand: "kwam de stationaire toestand (steady state) van $\lambda = 0$" | minor | "kwam ... van" is a calque of "came from"; Dutch says "kwam voort uit". | "kwam de stationaire toestand (steady state) voort uit $\lambda = 0$" |
| 5 | Waarom $\lambda = 1$: "Kijk in plaats van naar een determinant naar de rijen" | minor | Two "naar" in a row; hard to parse. | "Kijk niet naar een determinant, maar naar de rijen" |
| 6 | Verhuizen tussen twee toestanden: "Fitten aan $u_0 = (0, 1000)$ (pagina 14):" | minor | "Fitten" is the data-fitting word; here the coefficients are chosen to match the start (translator's question). | "Aanpassen aan de begintoestand $u_0 = (0, 1000)$ geeft (pagina 14):" |
| 7 | Waarom $\lambda = 1$, last paragraph: "(Strang verwacht eerst een component 3300 en verbetert zichzelf dan tot 33.)" | minor | "verbetert zichzelf tot 33" is a calque ("corrects himself to"). | "(Strang verwacht eerst een component 3300 en verbetert dat dan in 33.)" |
| 8 | Ontwikkelen in een orthonormale basis: "neem je van alles het inproduct (dot product) met $q_1$" | minor | "van alles" is the idiom "all sorts of things"; the English means both sides of the equation. | "neem je van beide kanten het inproduct (dot product) met $q_1$" |
| 9 | Ontwikkelen in een orthonormale basis: "Eerst, vóór Fourier, een opmerking" | minor | "Eerst" doubles "vóór Fourier". | "Vóór Fourier eerst een opmerking over projecties ..." |
| 10 | Reeksen van Fourier, last paragraph: "Fouriercoëfficiënten (Fourier coefficients) ("de beroemde formule van Euler", ...)" | minor | Two brackets stacked (orchestrator rule). | "Dit is de klassieke formule voor Fouriercoëfficiënten (Fourier coefficients); Strang noemt haar "de beroemde formule van Euler", of misschien die van Fourier. Het is precies een ontwikkeling in een orthogonale basis (pagina 21)." |
| 11 | Uitgewerkt voorbeeld, Problem: "verhuist $0.4$ naar club Q" / "$0.3$ verhuist naar P" | minor | "verhuizen" is moving house; members change clubs. | "stapt $0.4$ over naar club Q" / "$0.3$ stapt over naar P" |
| 12 | Frontmatter summary: "|λ| ≤ 1, normaal < 1" | minor | "normaal" for "normally" is colloquial. | "|λ| ≤ 1, gewoonlijk < 1" |
| 13 | Quiz 2, choice 2: "Hij blijft op $(100, 300)$, dat al de stationaire toestand is" | minor | The relative clause "dat al ... is" after a vector reads awkwardly. | "Hij blijft op $(100, 300)$, en dat is al de stationaire toestand" |

Overall: an accurate translation with no meaning, maths or number errors; the Markov argument, the population model, the orthonormal expansion and the Fourier coefficient all match the English, and the worked example is complete. The findings are one label to mirror the English change, one same-word bracket, one bracket inside an aside and one stacked bracket, and wording points ("fitten", "van alles", "verhuizen" for clubs).

## Resolution (2026-12-04, by the translator)

1. Applied: label "Bevolking na $k$ jaar".
2. Applied: same-word bracket "(eigenvector)" removed.
3. Applied: the aside became a clause after a colon, so the bracket "(probabilities)" is no longer inside brackets.
4. Applied: "kwam ... voort uit $\lambda = 0$".
5. Applied: "Kijk niet naar een determinant, maar naar de rijen".
6. Applied, with the orchestrator's wording: "Afstemmen op de begintoestand $u_0 = (0, 1000)$ geeft (pagina 14):" (neither "fitten" nor "aanpassen").
7. Applied: "en verbetert dat dan in 33."
8. Applied: "van beide kanten".
9. Applied: "Vóór Fourier eerst een opmerking ...".
10. Applied: the stacked brackets were split, with Strang's words in their own clause.
11. Applied: "stapt ... over naar".
12. Applied: "gewoonlijk < 1".
13. Applied: "en dat is al de stationaire toestand".

translatedFrom refreshed (33d84df3e363). parity.py: OK. spotcheck.py: no hits. status: draft.
