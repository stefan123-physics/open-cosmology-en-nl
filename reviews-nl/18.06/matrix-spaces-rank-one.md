Reviewer: Claude Opus 5.5. Pair: content/year-2/18.06/matrix-spaces-rank-one.mdx / content-nl/year-2/18.06/matrix-spaces-rank-one.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eight Formula labels, the matrix spaces, the differential equation, the rank-one section, the subspace of R⁴ with its four subspaces, the graphs section, the worked example and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. The Strang slips in brackets (S "three-dimensional", "five by six", $b$ for $v$) are all there. Pronouns are right ("de matrix ... haar pivotkolom", "de 1 × 4-matrix ... haar kolomruimte", "de linkernulruimte ... Haar dimensie", flashcard "Matrix van rang één ... Haar rijruimte").

Points I was asked to judge:
- "S doorsnede U" for `S \text{ intersect } U`: right and natural. Dutch reads $S \cap U$ aloud as "S doorsnede U", so the translated word is exactly what a Dutch lecturer says; "doorsnede" is also the binding term (TERMEN, column-space-and-nullspace). The summary keeps the English ∩, as the English summary does.
- "de matrixruimte" (title "Matrixruimten", heading, label): good, one word, as "vectorruimte".
- "spoor (trace; de som van de elementen op de diagonaal)": good. "het spoor" is the standard Dutch term, and one bracket holding term and explanation mirrors the English "(sum of the diagonal entries)" without stacking two brackets.
- "twee mensen, wie ook" (summary): stilted; see finding 4.
- "Six degrees of separation" kept in English, in quotes, with the gloss "(zes stappen afstand)": acceptable. It is the name of a popular idea (play and film), quoted as such in the English; the gloss tells the reader what it means. No finding.
- "het kleinewereldnetwerk"/"kleinewereldgrafen", "de kleinewereldvraag", "een kleine wereld (small world; pagina 20)": consistent, and the title matches the leadsTo of four-fundamental-subspaces.
- Graph terms "de graaf", "de knoop", "de kant": as on graphs-networks-incidence-matrices; good.
- `\operatorname{rank}` in the "Rang van een som" formula stays English, as on the reviewed independence-basis-dimension page (an operator name, like sin), while the summary prose says "rang(A + B)". Consistent with earlier pages; no finding.
- spotcheck.py: three hits ("De deelruimte S", "Basis van S", "(a) T en S"), all maths left plain because the English had it plain when translated; not findings.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro: "Het vorige college eindigde met vectorruimten waarvan ..." and "eindigt met een eerste blik op grafen (transcript, ...)" | minor | First uses of "vectorruimten" and "grafen" on the page; their brackets come only later ("vectorruimte (vector space)" in Matrixruimten, "**graaf** (graph)" in the last section). | "eindigde met vectorruimten (vector spaces) waarvan de "vectoren" matrices zijn"; "een eerste blik op grafen (graphs; transcript, pagina's 1, 10, 18)"; drop the two later brackets |
| 2 | "Een deelruimte van R⁴": "Laat $S$ de vectoren in $\mathrm{R}^4$ zijn waarvan de componenten samen nul zijn"; worked example: "Laat in de ruimte van de $2 \times 2$-matrices $T$ de matrices zijn met spoor ..." | minor | "Laat … zijn" calques "Let … be" (flagged in the 18.06 Set 2 review and earlier). | "Noem $S$ de verzameling vectoren in $\mathrm{R}^4$ waarvan de componenten opgeteld nul geven"; "Noem in de ruimte van de $2 \times 2$-matrices $T$ de verzameling matrices met spoor (trace; de som van de elementen op de diagonaal) 0, en $S$ die van de symmetrische matrices." |
| 3 | "Een deelruimte van R⁴": "omdat geen combinatie van de ene rij die niet nul is, nul oplevert" | minor | "die niet nul is" can attach to "de ene rij" instead of to "combinatie"; the sentence reads as a riddle. | "omdat een combinatie van die ene rij alleen nul is als de coëfficiënt nul is" |
| 4 | Summary, last sentence: "hoeveel stappen liggen er tussen twee mensen, wie ook, in een vriendschapsgraaf?" | minor | "wie ook" is stilted for "any two people". Here "willekeurig" is right (it means "any", not "random"). | "hoeveel stappen liggen er tussen twee willekeurige mensen in een vriendschapsgraaf?" |
| 5 | WorkedExample title: "Eigen matrixruimten en rang één" | minor | In linear algebra "eigen" next to "matrixruimten" first reads as eigen- (eigenruimte); the earlier pattern "Een eigen …" works with an article, less so here. | "Matrixruimten en rang één, zelf uitgewerkt" (as "Alle vier deelruimten, zelf bepaald") |

Overall: a faithful, readable translation with no meaning, maths or number errors; quiz, flashcards and the worked example say exactly what the English says. "S doorsnede U" is the natural Dutch reading of the intersection, and "spoor", "matrixruimte" and the graph terms are well chosen. The findings are small: two brackets placed after the first use, the "Laat … zijn" calque, one ambiguous relative clause and "wie ook".

Note on the English page (maths as plain text in titles and labels): the orchestrator has already put "The subspace $S$", "Basis of $S$" and "(a) $T$ and $S$" in dollars; the Dutch "De deelruimte S", "Basis van S" and "(a) T en S" still need the same change.

## Resolution (2026-12-04, by the translator)

1. Applied: "vectorruimten (vector spaces)" and "grafen (graphs; transcript, pagina's 1, 10, 18)" in the intro; the two later brackets dropped.
2. Applied: "Noem $S$ de verzameling vectoren ... opgeteld nul geven"; worked example "Noem ... $T$ de verzameling matrices met spoor ... en $S$ die van de symmetrische matrices".
3. Applied: "omdat een combinatie van die ene rij alleen nul is als de coëfficiënt nul is".
4. Applied: "twee willekeurige mensen" (orchestrator ruling: "willekeurig" means "any" here).
5. Applied: WorkedExample title "Matrixruimten en rang één, zelf uitgewerkt".
English update: labels "De deelruimte $S$", "Basis van $S$" and Step title "(a) $T$ en $S$" now in dollars, as the English; translatedFrom refreshed to "b2d69a60fd50".

parity.py: OK. spotcheck.py: no hits. status: draft.
