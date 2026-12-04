Reviewer: Opus. Pair: content/year-2/18.06/similar-matrices-jordan-form.mdx / content-nl/year-2/18.06/similar-matrices-jordan-form.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo line), every heading, the eleven Formula labels and their free-standing `\text{}` words ("voor", "voor een inverteerbare", "gelijkvormige matrices hebben dezelfde eigenwaarden", "tegenover", "aantal onafhankelijke eigenvectoren"), the three facts about positive definite matrices, the definition of similarity, Strang's example with the bracketed note on the transcript's "one four one zero", the proof, the two families for eigenvalues 4, 4, the 4 × 4 "nightmare" matrices with the bracketed note on the 7, Jordan's theorem, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.06 pages: "gelijkvormig (similar)" (decision 19), "de Jordannormaalvorm (Jordan form)", "het Jordanblok (Jordan block)", "de Jordanmatrix (Jordan matrix)", "de stelling van Jordan (Jordan's theorem)", "positief definiet (positive definite)", "de positieve definietheid (positive definiteness)", "de kwadratische vorm (quadratic form)", "de kleinstekwadratenmethode (least squares)", "de singulierewaardenontbinding (singular value decomposition)", "het spoor (trace)", "de rijverwisselingen (row exchanges)", "diagonaliseerbaar (diagonalisable; pagina 13)". Pronouns are right ("$A^{-1}$ ... haar eigenwaarden", "$B$ ... haar spoor", "de Jordannormaalvorm ... haar verandert ... is ze", "het Jordanblok ... Het is niet diagonaliseerbaar", "Diagonalisatie ... ze verschuift"). Numbers in prose and maths match. No em dashes.

parity.py: the only difference is the two English labels/titles now written as `$A^TA$` (finding 1). spotcheck.py: no hits.

The translator's open questions:
- "gelijkvormige matrices" / "de gelijkvormigheid": good; decision 19 and the main list give "gelijkvormig", and "gelijkvormig met" is the usual construction.
- "de Jordannormaalvorm" as the label of the "Jordan form" Formula, "het Jordanblok", "de Jordanmatrix", "De stelling van Jordan": all good and as the main list (name compounds in one word with a capital; "van" form for the theorem). The label is a little longer than the English "Jordan form" but it is the listed term; keep it.
- "de familie", "de eenling": good. "eenling" is natural Dutch for "loner" and the Formula label "De eenling" reads well.
- "nachtmerrie"-matrices: the hyphen after the closing quote is correct spelling, but the sentence with the apposition "$4 \times 4$-matrices" reads stiffly; see finding 5.
- `\text{}` words translated: good.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Formula label "Waarom AᵀA positief is"; Step title "(c) AᵀA" | minor | The English now writes the maths in dollars ("Why $A^TA$ is positive", "(c) $A^TA$"); mirror it. | `label="Waarom $A^TA$ positief is"`; `<Step title="(c) $A^TA$">` |
| 2 | Meer over positief definiete matrices, "$A^TA$": "dat wil zeggen als de kolommen onafhankelijk (independent) zijn: **rang $n$**." | minor | "rang" is first used here, but its bracket comes only later, in "is de rang (rank) 2" (Eigenvectoren tellen is niet genoeg). | "**rang $n$** (rank)." and drop the later bracket: "is de rang 2" |
| 3 | Same paragraph: "Geen enkele zo'n matrix is positief definiet" | minor | "geen enkele zo'n" is colloquial and awkward in written Dutch. | "Zo'n matrix is nooit positief definiet" |
| 4 | De stelling van Jordan: "zodat elke matrix gedekt is" and "Numeriek is ze dus geen goede zaak, al is ze juist voor de algebra" | minor | "gedekt" is a calque of "covered"; "geen goede zaak" is a calque of "not a good thing"; "juist voor de algebra" can be read as "precisely for algebra" instead of "right for algebra". | "zodat ze voor elke matrix werkt" ... "Numeriek is ze dus niet bruikbaar, al is ze voor de algebra wel de juiste" |
| 5 | Eigenvectoren tellen is niet genoeg: "De "nachtmerrie"-matrices van Strang, $4 \times 4$-matrices, hebben vier keer de eigenwaarde 0." | minor | The apposition repeats "matrices" and reads stiffly. | "De $4 \times 4$-matrices die Strang "nachtmerries" noemt, hebben vier keer de eigenwaarde 0." |
| 6 | WorkedExample title "Eigen families" | minor | Next to eigenvalues "Eigen families" first reads as eigen-families (as found in matrix-spaces-rank-one, finding 5). | "Families, zelf uitgewerkt" or "Zelf families maken" |

Overall: a faithful, natural translation with no meaning, maths or number errors; the argument from positive definiteness through similarity and the two families to Jordan's theorem reads clearly, and the terms match the term list. The findings are the label/title mirror, one late bracket (rang), and a few calques and stiff phrases.

## Resolution (2026-12-04, by the translator)

1. Applied: label "Waarom $A^TA$ positief is" and Step title "(c) $A^TA$", mirroring the English.
2. Applied: "**rang $n$** (rank)." at the first use; the later bracket is dropped ("is de rang 2").
3. Applied: "Zo'n matrix is nooit positief definiet".
4. Applied: "zodat ze voor elke matrix werkt" and "Numeriek is ze dus niet bruikbaar, al is ze voor de algebra wel de juiste".
5. Applied: "De $4 \times 4$-matrices die Strang "nachtmerries" noemt, hebben vier keer de eigenwaarde 0."
6. Applied: WorkedExample title "Zelf families maken".

translatedFrom refreshed to "312d5cbe49d0". parity.py: OK. spotcheck.py: no hits. No TAB characters. status: draft.
