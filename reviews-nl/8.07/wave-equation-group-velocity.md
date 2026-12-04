Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/wave-equation-group-velocity.mdx / content-nl/year-4/8.07/wave-equation-group-velocity.mdx.

I read the two files side by side, paragraph by paragraph. That covered the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, two leadsTo strings), the introduction, every section, every Formula label, the two bracketed editorial notes, both Plot captions, the worked example with its four Steps and the Summary. Every English sentence has a Dutch counterpart, and nothing is added, dropped, softened or strengthened. Quiz choices keep their order and stay right or wrong in the same way. The physics of the Dutch wording is correct throughout: the chain-rule derivation with the factor $\mp v$, the converse in the variables $u$ and $w$, the parameters of the sinusoidal wave, the complex notation with the real part taken at the end, the expansion of $\omega(k)$ and the phase factor, the carrier and envelope split, and the direction in which the crests move through the envelope ("verschijnen achteraan (links) ... verdwijnen aan de voorkant"). "het op twee na laatste college" is exactly "third-last". "de vorige aantekeningen" correctly reads the English "last notes" as the previous notes (Notes 11), not the final ones. Several citations are moved into the sentence ("Dat is volgens dia 2 de eendimensionale golfvergelijking (wave equation)") so that no term bracket stands directly before a source bracket. The bracketed aside "(or phase constant)" is turned into "de fase (phase), of faseconstante (phase constant)" so that no term bracket sits inside an aside. Both choices follow the bracket rules confirmed this run. Decimals keep the point inside `$…$` (`1.25c`, `0.8c`) and have the comma in prose ("1,25 ms", "1,00 ms", "0,5 m"). spotcheck.py: no hits.

Terms follow the term extract and the Dutch 8.03 pages. Those include "de lopende golf (travelling wave)", "de golftop (crest)" (TERMEN, doppler-effect, de-broglie-waves-group-velocity), "de trillingstijd (period)" (STIJL §5a, for waves), "de omhullende (envelope)", "de draaggolf (carrier)" (TERMEN, signal sense), "de fasesnelheid", "de groepssnelheid", "het golfgetal", "de hoekfrequentie", "dispersief", "de dispersierelatie", "het golfpakket", "de stelling van Fourier", "de formule van Euler", "het reële deel", "de kettingregel", "de plasmafrequentie", "gestreept" (dashed) and "de schuifregelaar". "OpenCourseWare" is written in full and "collegeaantekeningen 14" follows the course note.

Translator's choices, judged:
- "het op twee na laatste college": correct (third-last).
- "de onderzoekslezing" (research talk): good, natural.
- "de tweede plaatsafgeleide": acceptable. It reads clearly next to "de tweede tijdafgeleide" in the same sentence, and another Dutch page already uses it.
- "de oversteektijd" (crossing time): acceptable and clear. "de looptijd" would be a slightly more technical alternative, but no change is needed.
- "de tijdschuifregelaar" (time slider): acceptable and consistent with "(schuifregelaar)" in the first caption. "de schuifregelaar voor de tijd" is an optional, lighter form.
- "de golftop": matches TERMEN.
- "ontstaan ... en verdwijnen" (crests born and dying): good. It keeps the image without the odd literal "sterven". "groeit achteraan en dooft aan de voorkant uit" in the caption is good as well.
- "de trillingstijd" for period: correct per STIJL §5a (waves and oscillations), also in the flashcard and the summary.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, "Vermoedelijk leidden ze van de magnetostatica naar ..." | minor | "magnetostatica" is a subject term at its first use on the page, without the English bracket. | "Vermoedelijk leidden ze van de magnetostatica (magnetostatics) naar de inductiewet van Faraday en de vergelijkingen van Maxwell;" |
| 2 | First Plot caption, "Een puls $g(z - vt)$ met twee bulten ..." | minor | The first use of "puls" is here. The bracket "(pulse)" only comes in the worked example. | "Een puls (pulse) $g(z - vt)$ met twee bulten, ..." and drop "(pulse)" in the Problem. |
| 3 | "De golfvergelijking in één dimensie", "Dus (2) is de algemene oplossing (general solution)." | minor | After "dus" in first position, Dutch inverts. "Dus (2) is" reads as spoken English word order. | "(2) is dus de algemene oplossing (general solution)." |
| 4 | "Groepssnelheid en fasesnelheid", "Vul dit in in (10)." | minor | "in in" is awkward. | "Vul dit in vergelijking (10) in." |
| 5 | Same paragraph, "de derde combineert met $kz$ (dia 6)" | minor | A calque of "combines with". In Dutch a term does not "combineren met" another term. | "de derde komt samen met $kz$ in één exponent (dia 6):" |
| 6 | Quiz 2, "Wat zijn zijn golflengte en zijn fasesnelheid?" | minor | "zijn zijn" (verb plus possessive) is clumsy. | "Wat zijn de golflengte en de fasesnelheid van deze golf?" |
| 7 | Worked example, Step "De groepssnelheid", "gaat langzamer dan het licht, zoals het moet." | minor | "zoals het moet" is unidiomatic for "as it must". | "gaat langzamer dan het licht, en dat moet ook zo zijn." |

Overall: a faithful, accurate and readable translation. The derivations, the editorial notes on the slide's single primes and its sign of $i$, and the plasma example all come through intact. The findings are two missing or late term brackets and a few word-order and idiom points, none affecting meaning.

Note for the orchestrator (English page, not a finding on the Dutch): no plain-text maths in the English page's labels, captions or titles. The Plot curve label "t = 0" is a curve label and stays plain text.

## Resolution (2026-12-04, by the translator)

1. Applied: "van de magnetostatica (magnetostatics) naar".
2. Applied: "(pulse)" moved to the first Plot caption ("Een puls (pulse) $g(z - vt)$ …") and dropped in the Problem.
3. Applied: "(2) is dus de algemene oplossing (general solution)."
4. Applied: "Vul dit in vergelijking (10) in."
5. Applied: "de derde komt samen met $kz$ in één exponent (dia 6):".
6. Applied: "Wat zijn de golflengte en de fasesnelheid van deze golf?"
7. Applied: "gaat langzamer dan het licht, en dat moet ook zo zijn."

parity.py: OK. spotcheck.py: no hits. status: draft.
