Reviewer: Opus. Pair: content/year-2/18.06/geometry-of-linear-equations.mdx / content-nl/year-2/18.06/geometry-of-linear-equations.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the five Formula labels, the Plot caption, the three parts of the row and column pictures, the "every right-hand side" section, matrix times vector, the worked example and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. The free-standing `\text{column }` in the first quiz explanation is translated ("kolom"). Terms follow the term extract: "het rijbeeld (row picture)", "het kolombeeld (column picture)", "de matrixvorm (matrix form; transcript, pagina 1)" (merged bracket, allowed), "de coëfficiëntenmatrix (coefficient matrix)", "de onbekenden (unknowns)", "het rechterlid (right-hand side)", "het linkerlid (left-hand side)", "de lineaire combinatie (linear combination)", "de eliminatie (elimination)", "niet-singulier (non-singular)", "inverteerbaar (invertible)", "singulier (singular)", "het inproduct (dot product)" (bracket inside the link text, accepted), "het element" for entry. Pronouns are right ("de matrix ... ze", "haar kolommen"). The maths left as plain text in the labels and caption ("2 × 2", "3 × 3", "(1, 2)") follows the English as it stood and is not a finding.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Elk rechterlid?, "Een willekeurige $9 \times 9$-matrix is volgens Strang inverteerbaar" | error | In Dutch mathematics "willekeurig" means "arbitrary" ("voor een willekeurige $x$"), so the sentence reads as "every 9 × 9 matrix is invertible", which is false; the English "random" means a matrix chosen at random. "(met kans één)" helps but does not undo the wrong word. | "Een $9 \times 9$-matrix met toevallig gekozen elementen is volgens Strang inverteerbaar (met kans één)" or "Een aselect gekozen $9 \times 9$-matrix is ..." |
| 2 | Elk rechterlid?, "ze is **niet-singulier** (non-singular), of **inverteerbaar** (invertible) (pagina 16)" and "Die matrix is **singulier** (singular) (pagina 16)" | minor | Two brackets stacked twice (term bracket followed by citation bracket); the 18.06 note allows a merged bracket instead. | "of **inverteerbaar** (invertible; pagina 16)"; "Die matrix is **singulier** (singular; pagina 16)." |
| 3 | Twee vergelijkingen, Kolombeeld: "zet twee kopieën van kolom 2, $(-1, 2)$, aan haar kop" | minor | "de kop" of an arrow is unusual; Dutch speaks of the point ("de punt") of an arrow, and "haar" is hard to link back to "kolom 1". | "zet twee kopieën van kolom 2, $(-1, 2)$, aan het eind van die pijl" |
| 4 | Frontmatter summary: "Het kolombeeld, het belangrijke, vraagt naar" | minor | "het belangrijke" is not idiomatic for "the important one"; the body has "het belangrijkste". | "Het kolombeeld, het belangrijkste, vraagt naar" |
| 5 | Matrix maal vector, "zou de oplossing van $Ax = b$ gelijk zijn aan $x = (1, 2)$" | minor | "gelijk zijn aan $x = \ldots$" doubles the equality. | "zou $x = (1, 2)$ de oplossing van $Ax = b$ zijn" |

Overall: a faithful, readable translation that sets the basic 18.06 terms well (rijbeeld, kolombeeld, rechterlid, inverteerbaar, singulier). One error: "willekeurig" for "random" turns a true probabilistic statement into a false one about every matrix. The other findings are a stacked bracket pattern and small idiom points.

## Resolution (2026-12-04, by the translator)

1. Applied: "Een $9 \times 9$-matrix met toevallig gekozen elementen is volgens Strang inverteerbaar (met kans één)".
2. Applied: "(invertible; pagina 16)" and "(singular; pagina 16)".
3. Applied: "aan het eind van die pijl".
4. Applied: "Het kolombeeld, het belangrijkste, vraagt".
5. Applied: "zou $x = (1, 2)$ de oplossing van $Ax = b$ zijn".

Orchestrator's change: the Formula labels "Een $2 \times 2$-stelsel" and "Een $3 \times 3$-stelsel" and the Plot caption ("het $2 \times 2$-stelsel", "de oplossing $(1, 2)$") now have their maths in dollars, as in the English; translatedFrom refreshed (05e4706b3c12).

parity.py: OK. spotcheck.py: no hits. status: draft.
