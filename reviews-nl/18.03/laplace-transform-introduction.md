Reviewer: Opus. Pair: content/year-2/18.03/laplace-transform-introduction.mdx / content-nl/year-2/18.03/laplace-transform-introduction.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels (the `\text{}` words "als", "geldt voor" and "is de getransformeerde van" are translated), the power-series derivation, the "transform, not an operator" paragraph, the transform of 1 with the Plot and its caption, the shift formula, sines and cosines, the inverse transform by the cover-up method, the reduction formula, the worked example and the summary. Meaning, order, maths and numbers match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract: "de Laplacetransformatie (Laplace transform)", "de machtreeks (power series)", "de oneigenlijke integraal", "de breuksplitsing (partial fractions)", "de afdekmethode (cover-up method)", "de partiële integratie (integration by parts)", "de reductieformule (reduction formula)", "de formule van Euler ... achterstevoren" (as damped-oscillations and resonance-and-beats).

Points the orchestrator asked about:
- "de getransformeerde" (the result $F(s)$) against "de transformatie" (the operation): the split is correct Dutch usage and matches TERMEN ("ook: de Laplace-getransformeerde (het resultaat)"). Giving both "(transform)" is right: English has one word for both, and the double bracket shows the reader that. The page applies the split consistently except in two quiz places (finding 1).
- "de exponentiële verschuivingsformule" vs the lessons' "verschuivingsregel": keep both. The English also keeps "exponential shift formula" (Laplace, $F(s - a)$) apart from "exponential shift rule" (operators, $p(D)$), and the page calls the one "a disguised form" of the other, so one Dutch word for both would blur that sentence. The formula lacks its English bracket (finding 2).
- "de randterm (boundary term)": the standard Dutch term, as in 8.286 geodesic-equation. Accepted.
- "de exponentiële functie wint de race": understandable and allowed by STIJL §5a ("X wint" meaning dominates), but "het winnen van" is the usual Dutch for one function beating another (finding 4).

Spot-check script: one hit, "bracket 'transformatie (transform)' is not at the first use": a false positive. The earlier "transformatie" is inside "Laplacetransformatie (Laplace transform)", which has its own bracket, and the stand-alone word first appears in the bold lead "**Een transformatie, geen operator**", which works as a heading; the bracket follows in the next sentence. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Quiz 1 "Wat is de Laplacetransformatie van $e^{-2t}$?"; quiz 3 choice "de transformatie is alleen gedefinieerd voor $s > 0$" | minor | Both mean the result $F(s)$, which the page otherwise calls "de getransformeerde". | "Wat is de Laplace-getransformeerde van $e^{-2t}$?"; "Niets: de integraal divergeert, en de getransformeerde is alleen gedefinieerd voor $s > 0$" |
| 2 | De exponentiële verschuivingsformule, Step (a) "dus volgens de verschuivingsformule is" | minor | MIT's own name without its English bracket anywhere in the body (decision 22): the heading and label cannot carry it, and no sentence names it before step (a). | "dus volgens de exponentiële verschuivingsformule (exponential shift formula) is" |
| 3 | Van machtreeks naar integraal, "(een negatief grondtal tot een gebroken macht is niet reëel)" | minor | "verheven" is missing. | "(een negatief grondtal verheven tot een gebroken macht is niet reëel)" |
| 4 | Machten van t, "omdat de exponentiële functie de race wint" | minor | Literal idiom; Dutch says one function "wint het van" another. | "omdat de exponentiële functie het wint van $t^n$" |
| 5 | Summary "Een getransformeerde terugvertalen" | minor | "terugvertalen" is loose for "inverting". | "Een getransformeerde terugtransformeren" or "De inverse van een getransformeerde bepalen" |
| 6 | Samenvatting, "alleen geldig voor $s$ groot genoeg" | minor | English word order. | "alleen geldig voor voldoende grote $s$" |

Note on the English page (not a finding on the Dutch): no maths written as plain text in titles, Formula labels or captions. The Plot curve labels ("L(1) = 1/s", "L(e^t)") are plain text in both languages, as curve labels are on other pages.

Overall: a faithful, careful translation with no meaning, maths or number errors; the transform/getransformeerde split is handled well and consistently. The findings are two quiz places that slip back to "transformatie" for the result, one missing English bracket and small style points.

## Resolution (2026-12-03, by the translator)

Orchestrator decision applied first: the result $F(s)$ is "de Laplace-getransformeerde" (TERMEN main list) everywhere on the page, also in Formula labels, the caption, the WorkedExample title, the flashcard and the `\text{}` words of "Een inverse transformatie" ("is de Laplace-getransformeerde van"); the operation stays "de Laplacetransformatie" / "de transformatie". "(transform)" stays on the first use of both.

| # | What I did |
|---|---|
| 1 | Applied: "Wat is de Laplace-getransformeerde van $e^{-2t}$?"; "Niets: de integraal divergeert, en de Laplace-getransformeerde is alleen gedefinieerd voor $s > 0$". |
| 2 | Applied: "dus volgens de exponentiële verschuivingsformule (exponential shift formula) is". |
| 3 | Applied: "een negatief grondtal verheven tot een gebroken macht". |
| 4 | Applied in another form: "omdat de exponentiële functie het wint van de macht". The suggested "$t^n$" adds inline maths that the English sentence does not have, and parity.py then fails. |
| 5 | Applied: "De inverse van een Laplace-getransformeerde bepalen". |
| 6 | Applied: "alleen geldig voor voldoende grote $s$". |

Flashcard front "Basisgetransformeerden" became "Eenvoudige Laplace-getransformeerden" (follows the decision).

parity.py: OK. spotcheck.py: one hit, "bracket 'transformatie (transform)' is not at the first use", the false positive the review explains (the earlier match is inside "Laplacetransformatie (Laplace transform)"). status: draft.
