Reviewer: Opus. Pair: content/year-4/8.09/rigid-body-coordinates-euler-angles.mdx / content-nl/year-4/8.09/rigid-body-coordinates-euler-angles.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, both leadsTo lines), every heading and Formula label, the six-coordinate count, the centre of mass, the three Euler turns and the line-of-nodes note, the rotation matrices with the sign remark, orthogonality and the parameter count, active and passive, the reflections paragraph, Euler's theorem with its three facts, the trace step, the worked example (problem and three steps), the angular velocity section and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier Dutch pages: "het starre lichaam" (as 8.01), "de hoeken van Euler", "de stelling van Euler", "de knopenlijn", "het lichaamsvaste assenstelsel" (main list row 118), "het roterende assenstelsel" (8.09 Chapter 1 additions), "de dwangvoorwaarden" (mechanics), "de gegeneraliseerde coördinaten", "het massamiddelpunt", "het spoor (trace)", "het element (entry)", "de eenheidsmatrix (identity)", "de spiegeling", "unitair", "de hermitisch geconjugeerde" and "het kruisje (dagger)" (as 8.04 Problem Set 2 and 8.05 "adjoints-hermitian-operators"), "de precessie", "de tol (top)". Pronouns are right ("de matrix ... ze / haar", "de voorwaarde ... ze", "de as ... ze / hij" for a coordinate axis, "het lichaam ... zijn"). The Formula label "$X$ diagonaliseert $U$" mirrors the English label, which already has its maths in `$...$`. `\text{en}` and `\text{of}` replace the stand-alone English words `\text{and}` and `\text{or}`, as STIJL.md §3 requires, and parity accepts them; `\text{constant}` is the same word in Dutch and rightly stays.

Numbers: the prose has only integers and degree values ("90°", "120°", "pagina's 29–33"); no decimals; maths untouched.

Tools: parity.py OK; spotcheck.py prints no hits; the control-character grep prints nothing on either file; `nl:hash` gives 30bbc629fb20, the page's translatedFrom.

The translator's questions:
- "Het zijn de inversie (inversion) ..." as its own sentence: right in principle (a term bracket may not sit inside a bracketed aside), but two sentences in a row now start with "Het zijn": finding 4.
- Comma phrases instead of English brackets (summary, quiz 4): fine where the apposition names the noun before it ("om de nieuwe x-as, de knopenlijn (line of nodes), en dan ..."; quiz 4 choice 3 already has commas in English). At the end of the summary's Euler sentence the apposition attaches to the wrong noun: finding 1.
- Bracket inside the bold lead "**Spiegelingen (reflections) vallen af.**": accept. It is the first use, the bold lead is a sentence of the text, and moving the bracket out would put it far from its word.
- About 15 brackets in the summary: accept. The summary is the first use from the top for all of them, as on the other 8.09 pages; the near-identical ones (coördinaten, oriëntatie, rotatie, orthogonale matrix) follow the house practice (the 8.09 review of lagrange-multipliers-constraint-forces kept such pairs).
- "het kruisje" for the dagger: accept; it is the word of the reviewed 8.04 and 8.05 pages.
- "de eigenrotatie (spin)" for the spin of a top: accept. It is standard Dutch for rotation about a body's own axis and keeps "spin" free for the quantum meaning; the bracket makes the link.
- "Eulerdraaiingen" in the worked-example title: accept. The compound follows decision 2 (one word with the name's capital, not a law or theorem) and avoids "draaiingen van Euler van 90°"; elsewhere the page says "draaiing van Euler", which is equally correct.
- "het lichaamsvaste assenstelsel" for body frame: accept; it is the main list's term (row 118) and the 8.09 pages after this one will need it.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary, "... is één enkele rotatie (rotation) om een as (axis), de stelling van Euler (Euler's theorem)." | minor | The English bracket became an apposition, which now attaches to the nearest noun: the axis reads as "de stelling van Euler". | "... is één enkele rotatie (rotation) om een as (axis): dat is de stelling van Euler (Euler's theorem)." |
| 2 | "Rotaties als matrices", "Het teken van de elementen met $\sin\phi$ ..." | minor | First use of "element" for an entry of a matrix is here, but its bracket "(entries)" comes three paragraphs later ("negen elementen (entries)"). Rule 2: the bracket goes at the first use from the top. | "Het teken van de elementen (entries) met $\sin\phi$ is ..." and later "Een $3 \times 3$-matrix heeft negen elementen." |
| 3 | Intro, "(De bron is alleen de getypte aantekeningen; ...)" | minor | Singular verb with a plural predicate reads wrong in Dutch ("de bron is ... de aantekeningen"). | "(De enige bron zijn de getypte aantekeningen; deze pagina volgt ze ...)" |
| 4 | "Spiegelingen vallen af", "Het zijn de inversie (inversion) ... Het zijn geen rotaties:" | minor | Two sentences in a row start "Het zijn"; the repetition reads clumsily. | "Dit zijn de inversie (inversion) van alle drie de assen en een spiegeling in het $xy$-vlak. Rotaties zijn het niet: een lichaam dat ..." |
| 5 | Intro, "... en voert het gereedschap voor het draaien in" | minor | "the tools for the turning part" is the part of the description that says how the body is turned (the orientation); "het gereedschap voor het draaien" reads as tools for doing the turning. | "... en voert het gereedschap voor dat tweede deel, de draaiing, in:" or "... en voert het gereedschap voor de oriëntatie in:" |
| 6 | "Hoeksnelheid", "De **hoeksnelheid** $\vec\omega(t)$ is de vector langs die as waarvan de grootte ..." | minor | "waarvan" follows "as" and can be read as the size of the axis; in English the size belongs to the vector. | "... is de vector langs die as met als grootte de snelheid waarmee het lichaam draait (aantekeningen, pagina 33):" |
| 7 | Worked example, Step "Bepaal de hoek", "... staan gelijk aan één derde slag om een diagonaal: drie zulke draaiingen brengen elke as terug waar ze was" | minor | "één derde slag" can be read as "one third (3rd) turn"; "terug waar ze was" lacks "naar". | "... staan gelijk aan één draaiing over een derde slag om een diagonaal: drie zulke draaiingen brengen elke as terug naar waar ze was, ..." |
| 8 | Worked example, Problem, "Bepaal de ene matrix $U$, en de as en de hoek van de ene rotatie ..." | minor | "de ene" suggests "the one (as opposed to the other)"; English "single" means one matrix for the whole move. | "Bepaal de matrix $U$ van de hele verandering, en de as en de hoek van de enkele rotatie die hetzelfde doet." |
| 9 | "De stelling van Euler", "... als elke rotatiematrix een vector heeft die ze niet verandert" | minor | "die ze niet verandert" can also be read as "a vector that does not change it (the matrix)". | "... als elke rotatiematrix een vector heeft die door de matrix niet verandert:" |
| 10 | "Hoeksnelheid", "Over een langere beweging kan elke kleine stap ..." | minor | "Over" for "Over a longer motion" is a calque; Dutch uses "tijdens". | "Tijdens een langere beweging kan elke kleine stap ..." |

Note on the English page: no plain maths in its titles, labels or captions ("Two Euler turns of 90° make one turn of 120°" has only angles in degrees, no symbols). No physically wrong English sentence found.

Overall: an accurate, careful translation with 0 errors and 10 minor findings. The physics (passive versus active sign, the determinant argument, the eigenvalue proof, the 120° example) is carried over exactly and the terms match the earlier Dutch pages; the fixes are one misattached apposition in the summary, one misplaced bracket and small wording points.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: summary "... om een as (axis): dat is de stelling van Euler (Euler's theorem)." |
| 2 | Applied: "Het teken van de elementen (entries) met $\sin\phi$ ..."; later "Een $3 \times 3$-matrix heeft negen elementen." without the bracket. |
| 3 | Applied: "(De enige bron zijn de getypte aantekeningen; ...)". |
| 4 | Applied: "Dit zijn de inversie (inversion) van alle drie de assen en een spiegeling in het $xy$-vlak. Rotaties zijn het niet: een lichaam dat ...". |
| 5 | Applied: "... en voert het gereedschap voor de oriëntatie in:". |
| 6 | Applied: "... is de vector langs die as met als grootte de snelheid waarmee het lichaam draait (aantekeningen, pagina 33):". |
| 7 | Applied: "... staan gelijk aan één draaiing over een derde slag om een diagonaal: drie zulke draaiingen brengen elke as terug naar waar ze was, ...". |
| 8 | Applied: "Bepaal de matrix $U$ van de hele verandering, en de as en de hoek van de enkele rotatie die hetzelfde doet." |
| 9 | Applied: "... als elke rotatiematrix een vector heeft die door de matrix niet verandert:". |
| 10 | Applied: "Tijdens een langere beweging kan elke kleine stap ...". |

parity.py: OK. spotcheck.py: no hits. Control-character grep: nothing. status: draft.
