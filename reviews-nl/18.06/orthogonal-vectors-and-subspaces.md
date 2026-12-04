Reviewer: Claude Opus 5.5. Pair: content/year-2/18.06/orthogonal-vectors-and-subspaces.mdx / content-nl/year-2/18.06/orthogonal-vectors-and-subspaces.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, four flashcards, the two leadsTo lines), every heading, the ten Formula labels (the free-standing `\text{for every }`, `\text{row }` and `\text{row}_1` correctly became "voor elke", "rij", "rij"), orthogonal vectors and Pythagoras, orthogonal subspaces, the row space and nullspace, orthogonal complements, the preview of $A^TA\hat x = A^Tb$, the worked example and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. The Strang slip ("the length is fourteen") is there. The English aside "(the dimensions being one part, ...)" became its own sentence after the term bracket "(fundamental theorem of linear algebra)": right, nothing lost. "orthogonaal op" matches the other Dutch pages (18 uses). Pronouns: "de lengte in het kwadraat ... is ze 14", "de basis ... dat ze orthogonaal is", "$A^TA$ ... die is inverteerbaar": right.

Points I was asked to judge:
- "het orthogonaal complement" or "het orthogonale complement": both occur in Dutch texts, but the regular form after an article or "elkaars" is the inflected one, and this page mixes them ("het hele orthogonale complement" in the quiz, "Orthogonale complementen" in the flashcard, "elkaars orthogonaal complement" three times). See finding 3; I recommend "het orthogonale complement" for the list.
- "de hoofdstelling van de lineaire algebra (fundamental theorem of linear algebra)": good; it follows "de hoofdstelling van de algebra" and "de hoofdstelling van de integraalrekening".
- spotcheck.py: one hit ("Ax = 0 rij voor rij"), maths left plain because the English label had it plain when translated; not a finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "Het grote beeld van de vier deelruimten ..." (first use); Wat volgt: "dus **$A^TA$ is inverteerbaar precies als de kolommen van $A$ onafhankelijk zijn**" (no bracket on the page); Orthogonale vectoren: "Voor een rechthoekige driehoek" | minor | "deelruimten" gets its bracket only in the next section ("Deelruimte (subspace) $S$"); "onafhankelijk" and "rechthoekige driehoek" get none. | "Het grote beeld van de vier deelruimten (subspaces)", and drop the later bracket; "de kolommen van $A$ onafhankelijk (independent) zijn"; "een rechthoekige driehoek (right triangle)" |
| 2 | Orthogonale complementen: "de normaalvector (normal vector) uit de analyse (calculus) (pagina's 14–15)" | minor | Two brackets stacked (orchestrator rule). | "de normaalvector (normal vector) uit de analyse (calculus; pagina's 14–15)" |
| 3 | Summary "zijn ze elkaars orthogonaal complement in Rⁿ"; body "de twee zijn elkaars **orthogonaal complement**"; Samenvatting "zijn elkaars orthogonaal complement" | minor | Uninflected after "elkaars", while the quiz says "het hele orthogonale complement" and the flashcard "Orthogonale complementen": one form on the page. | "elkaars orthogonale complement" (three times) |
| 4 | Orthogonale deelruimten: "Orthogonale deelruimten hebben alleen nul gemeen, en er is meer voor nodig dan dat" | minor | Unclear what "er is meer voor nodig" refers to; the English means that meeting only at zero is necessary but not enough. | "Orthogonale deelruimten hebben alleen nul gemeen, maar dat alleen is niet genoeg (pagina 9)." |
| 5 | Wat volgt: "Het hoofdprobleem van het hoofdstuk is $Ax = b$ "op te lossen" als er geen oplossing is" | minor | "is … op te lossen" without "om" or a noun reads as "is to be solved". | "Het hoofdprobleem van het hoofdstuk is het "oplossen" van $Ax = b$ als er geen oplossing is" |
| 6 | WorkedExample title: "Eigen orthogonaliteit" | minor | Reads as "own orthogonality" (or an eigen- term). | "Orthogonaliteit, zelf uitgewerkt" |

Overall: a faithful translation with no meaning, maths or number errors; the Pythagoras argument, the orthogonal complements and the $A^TA$ facts read correctly, and quiz and flashcards match. Findings are language and bracket placement: missing or late brackets, two stacked brackets, the mixed "orthogonaal/orthogonale complement", and two unclear sentences.

Note on the English page (maths as plain text in labels and titles): the orchestrator has already put "$Ax = 0$ row by row", "An example of $A^TA$", "Nullspace and rank of $A^TA$" and the Step title "(c) $A^TA$" in dollars; the Dutch "Ax = 0 rij voor rij", "Een voorbeeld van AᵀA", "Nulruimte en rang van AᵀA" and "(c) AᵀA" still need the same change.

## Resolution (2026-12-04, by the translator)

1. Applied: "deelruimten (subspaces)" in the intro (later bracket dropped), "onafhankelijk (independent)", "rechthoekige driehoek (right triangle)".
2. Applied: "uit de analyse (calculus; pagina's 14–15)".
3. Applied: "elkaars orthogonale complement" in all three places (orchestrator ruling: "het orthogonale complement" throughout).
4. Applied: "maar dat alleen is niet genoeg (pagina 9)".
5. Applied: "is het "oplossen" van $Ax = b$ als er geen oplossing is".
6. Applied: WorkedExample title "Orthogonaliteit, zelf uitgewerkt".
English update: labels "$Ax = 0$ rij voor rij", "Een voorbeeld van $A^TA$", "Nulruimte en rang van $A^TA$" and Step title "(c) $A^TA$" now in dollars, as the English; translatedFrom refreshed to "7edf9b57b75f".

parity.py: OK. spotcheck.py: no hits. status: draft.
