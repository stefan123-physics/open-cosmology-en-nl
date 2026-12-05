Reviewer: Opus. Pair: content/year-4/8.09/canonical-transformations-generating-functions.mdx / content-nl/year-4/8.09/canonical-transformations-generating-functions.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, both leadsTo lines), every heading, all Formula labels (the free-standing `\text{and}` is translated to `\text{en}` in eqs. (4.3), (4.4) and (4.6)), the table of the four types, the worked example (problem and four steps), the Plot labels and caption, and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way; decimals inside maths keep the point ($P = 0.5$ J s, $P = 0.5$ kg/s), the plain-text Plot label has the comma ("P = 0,5 J s"). Terms follow the term extract and earlier 8.09 pages: "de mechanica van Hamilton (Hamiltonian mechanics)", "de impulsen (momenta)", "de hamiltoniaan (Hamiltonian)", "de lagrangiaan (Lagrangian)", "het principe van Hamilton (Hamilton's principle)", "de vergelijkingen van Euler en Lagrange", "de punttransformatie (point transformation)", "de faseruimte (phase space)", "kanoniek (canonical)", "de genererende functie (generating function)", "cyclisch (cyclic)", "de vrijheidsgraden (degrees of freedom)", "de werking (action)", "Werking-hoekvorm" (as "de werking-hoekvariabelen"), "paragraaf 4.1", "de aantekeningen".

The translator's new terms:
- "uitgebreid kanoniek / beperkt kanoniek" (extended / restricted canonical): accepted. Adverb + adjective is correct Dutch ("een uitgebreid kanonieke transformatie"), it keeps the contrast of the English, and both get their bracket.
- "de identieke transformatie" (identity): accepted; it is the usual Dutch name in mathematics ("de identieke afbeelding"). "dicht bij de identieke liggen" (elliptic for "de identieke transformatie") reads fine.
- "de totale tijdafgeleide" (total time derivative): accepted, bracket in the summary, and TERMEN's "de totale afgeleide" is consistent with it.
- "de proeftransformatie" (trial transformation): accepted; natural, and used consistently in label and prose.
- "de vier basistypen" (four basic types): accepted ("vier basiskeuzes" for "four basic choices" in the body is also fine).
- "in het constante tempo $\omega$" (at the steady rate ω): accepted. It does not fall under the "eenparig" rule (that is for "steadily" describing a motion); "tempo" is right for a rate of change and matches "het uitdijingstempo" (decision 26). "met $Q$ dat eenparig toeneemt, in het tempo $\omega$" would be an equally good alternative.

Spot-check script: two hits, both false: the Step title "Getallen bij $t = 1$ s" and the caption have unit symbols (s, m, J) outside the maths, which is the rule (units outside `$…$`).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Waaraan een kanonieke transformatie moet voldoen: "De extra term kan geen kwaad: haar integraal" | minor | Pronoun gender: "de term" is masculine, so "zijn integraal". | "De extra term kan geen kwaad: zijn integraal is $F(t_2) - F(t_1)$, …" |
| 2 | Samenvatting, first bullet: "Een **kanonieke transformatie** (canonical transformation)" | minor | Second English bracket for the same term: "kanoniek (canonical)" already got its bracket at its first use ("De transformatie heet **kanoniek** (canonical)"), and "kanonieke transformatie" is used many times in between. | "Een **kanonieke transformatie** $(q, p) \to (Q, P)$ laat …" (drop the bracket) |
| 3 | De harmonische oscillator, cyclisch gemaakt: "In de oude variabelen loopt de beweging rond een ellips" | minor | "rond een ellips lopen" reads as walking around the outside of an ellipse; the state moves along the ellipse. | "In de oude variabelen doorloopt de toestand een ellips in het $(q, p)$-vlak; in de nieuwe beweegt hij langs een rechte lijn, …" or keep the sentence with "loopt de beweging over een ellips rond" |
| 4 | Genererende functies van het eerste type, last paragraph: "een tikfout (typo)" | minor | "tikfout" is an ordinary word, not a subject term; the English bracket is not needed (STIJL §2). | "een tikfout; de tabel op pagina 64 heeft $\partial q_i$." |
| 5 | Summary (frontmatter): "dan verschillen de twee integranden (integrands) een totale tijdafgeleide" (also flashcard 1 "verschillen een totale tijdafgeleide $\dot F$") | minor | "verschillen een X" is understandable but stiff for a quantity that is added; "op … na" or "van elkaar" is clearer. | "dan verschillen de twee integranden (integrands) een totale tijdafgeleide (total time derivative) $dF/dt$ van elkaar" (flashcard likewise: "verschillen een totale tijdafgeleide $\dot F$ van elkaar") |
| 6 | De harmonische oscillator, cyclisch gemaakt: "Is ze kanoniek?" | minor | After a paragraph about the new hamiltoniaan and the new impuls, "ze" is ambiguous (in English "it" points back to the trial transformation two sentences earlier). | "Is deze transformatie kanoniek?" |

Note on the English page: no maths as plain text in its titles, labels or captions (Plot curve labels are plain text by rule).

Overall: a faithful, readable translation at the right level; meaning, physics and maths are fully preserved and the new terms are well chosen and consistent. The findings are small: one pronoun, two English brackets, and three wordings.

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "De extra term kan geen kwaad: zijn integraal is ...". |
| 2 | Applied: the second bracket "(canonical transformation)" in the summary bullet removed. |
| 3 | Applied: "In de oude variabelen doorloopt de toestand een ellips (ellipse) in het $(q, p)$-vlak; in de nieuwe beweegt hij langs een rechte lijn, ...". |
| 4 | Applied: "een tikfout; de tabel op pagina 64 ...". |
| 5 | Applied in the summary ("... $dF/dt$ van elkaar") and in flashcard 1 ("... $\dot F$ van elkaar"). |
| 6 | Applied: "Is deze transformatie kanoniek?". |

parity.py: OK. spotcheck.py: two hits, both false positives (unit symbols outside the maths in the Step title "Getallen bij $t = 1$ s" and in the Plot caption, as on the English page). Control-character grep: nothing. status: draft.
