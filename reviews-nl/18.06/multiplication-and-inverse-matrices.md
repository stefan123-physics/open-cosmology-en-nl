Reviewer: Opus. Pair: content/year-2/18.06/multiplication-and-inverse-matrices.mdx / content-nl/year-2/18.06/multiplication-and-inverse-matrices.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the nine Formula labels (free-standing `\text{column } k \text{ of } A` translated to "kolom ... van"), entry by entry, the four ways of multiplying, blocks, inverses, the singular example, Gauss–Jordan and why it works, the worked example and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms: "het element (entry)", "het inproduct (dot product; ...)", "de indexnotatie (index notation; ...)", "de rijruimte (row space)", "de kolomruimte (column space)", "de blokken (blocks; ...)", "de blokvermenigvuldiging" (label), "de linkerinverse (left inverse)", "de rechterinverse (right inverse)", "niet-singulier (non-singular)", "een singuliere matrix (singular matrix; ...)", "de eliminatiematrices (elimination matrices)", "het pivotelement (pivot)", "de diagonaalmatrix (diagonal matrix)", "de nulkolom", "de afmetingen" for shape, "de eliminatie van Gauss en Jordan". The English aside "(dividing a row by its pivot ... belongs to $E$ too)" became its own sentence so the term brackets do not sit inside a bracket: right, and nothing is lost. "vul $A$ aan met beide kolommen" for "augment" ties in well with "de aangevulde matrix". Pronouns are right throughout ("de matrix ... ze / haar kolommen", "een rij ... haar pivotelement", "Die matrix veranderde ... veranderde ze").

Spot-check script: one hit, the label "Een oplossing van Ax = 0 ongelijk aan nul" (maths as plain text): this follows the English as it stood before the orchestrator's fix and is not a finding here; its word order is finding #4.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Heading "De eliminatie van Gauss en Jordan (Gauss–Jordan)" | minor | No earlier Dutch page puts a term bracket in a `##` heading (it is read aloud and shown in "On this page"); the bracket belongs at the first use in body prose. In this section the body never names the method, so the first prose use is in the worked example. | Heading "De eliminatie van Gauss en Jordan"; then "(b) Inverteer ... met de eliminatie van Gauss en Jordan (Gauss–Jordan elimination)." |
| 2 | Inverse matrices: "Inverteerbare matrices heten ook **niet-singulier** (non-singular) (pagina 12)." | minor | Two brackets stacked. | "Inverteerbare matrices heten ook **niet-singulier** (non-singular; pagina 12)." |
| 3 | Inverse matrices: "Bij een vierkante matrix is de kernvraag of ze inverteerbaar ... is" | minor | "de kern" is the usual Dutch alternative name for the nullspace (term extract), and the nullspace idea ($Ax = 0$) follows a few lines later; "kernvraag" invites a wrong association. | "Bij een vierkante matrix is de belangrijkste vraag of ze inverteerbaar (invertible) is" |
| 4 | Label "Een oplossing van Ax = 0 ongelijk aan nul" | minor | Word order makes "ongelijk aan nul" attach to "0" ("Ax = 0 ongelijk aan nul"). Independent of the dollar-sign fix. | "Een oplossing ongelijk aan nul van $Ax = 0$" (or "Een van nul verschillende oplossing van $Ax = 0$") |
| 5 | De eliminatie van Gauss en Jordan: "trek daarna, naar boven werkend, wat Gauss niet zou doen, 3 keer rij 2 af van rij 1" | minor | Two inserted clauses between verb and object; hard to read. | "trek daarna 3 keer rij 2 af van rij 1. Dan werk je naar boven, en dat zou Gauss niet doen (pagina's 21–22):" |
| 6 | Blokken: "Snijd $A$ en $B$ in blokken die bij elkaar passen, bijvoorbeeld elk vier blokken van $10 \times 10$ uit een $20 \times 20$-matrix." | minor | "snijden in" is a calque of "cut into" (flagged before in the 18.02 review); the example reads ambiguously. | "Verdeel $A$ en $B$ in blokken die bij elkaar passen, bijvoorbeeld elk een $20 \times 20$-matrix in vier blokken van $10 \times 10$." |
| 7 | Quiz 3, first choice: "$Ax = 0$ voor de $x = (3, -1)$, die niet nul is" | minor | "voor de $x = \ldots$" is unidiomatic. | "$Ax = 0$ voor $x = (3, -1)$, en die $x$ is niet nul" |
| 8 | Opening: "Matrices zijn al vermenigvuldigd;" | minor | Impersonal passive reads oddly ("the matrices have been multiplied"). | "Je hebt al matrices vermenigvuldigd;" |

Overall: faithful and correct, with no meaning, maths or number errors; the aside about the pivot turned into a sentence works well. The findings are a term bracket in a heading, a stacked bracket, "kernvraag" next to the nullspace idea, one ambiguous label word order and a few stiff constructions.

## Resolution (2026-12-04, by the translator)

1. Applied: heading "De eliminatie van Gauss en Jordan" without bracket; the bracket now sits in the worked example, "met de eliminatie van Gauss en Jordan (Gauss–Jordan elimination)".
2. Applied: "**niet-singulier** (non-singular; pagina 12)".
3. Applied: "de belangrijkste vraag".
4. Applied, with the orchestrator's dollars: label "Een oplossing ongelijk aan nul van $Ax = 0$".
5. Applied: "trek daarna 3 keer rij 2 af van rij 1. Dan werk je naar boven, en dat zou Gauss niet doen (pagina's 21–22):".
6. Applied: "Verdeel $A$ en $B$ in blokken die bij elkaar passen, bijvoorbeeld elk een $20 \times 20$-matrix in vier blokken van $10 \times 10$."
7. Applied in other words: "$Ax = 0$ voor de vector $x = (3, -1)$, die niet nul is". The suggested "en die $x$ is niet nul" adds a maths expression the English lacks, so parity.py rejected it.
8. Applied: "Je hebt al matrices vermenigvuldigd;".

translatedFrom refreshed (1383a4f3849b). parity.py: OK. spotcheck.py: no hits. status: draft.
