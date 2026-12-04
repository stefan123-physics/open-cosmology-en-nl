Reviewer: Opus. Pair: content/year-2/18.06/singular-value-decomposition.mdx / content-nl/year-2/18.06/singular-value-decomposition.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the thirteen Formula labels (no free-standing `\text{}` words on this page), the goal of orthonormal bases that stay orthogonal, the matrix form, the bracketed note on Strang's $v_m$, finding $V$ and $U$ through $A^TA$ and $AA^T$, the first example with the sign puzzle and the page's own resolution, the rank-one example and its SVD, the four subspaces, the worked example (problem and three steps) and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and the earlier 18.06 pages: "de singulierewaardenontbinding (singular value decomposition)", "de singuliere waarden (singular values)", "de rekfactoren (stretching numbers)", "de eigenvectormatrix (eigenvector matrix)", "de rijruimte / kolomruimte / nulruimte / linkernulruimte" with brackets, "positief semidefiniet (positive semidefinite)", "genormeerd (normalised)", "het spoor (trace)", "de rang (rank)", "inverteerbaar (invertible)", "Gram-Schmidt" (as on the earlier pages), "opspannen". Pronouns are right ("de SVD ... Ze ... haar factoren ... haar bases", "$A^TA$ ... haar eigenvectoren", "$AA^T$ ... Toevallig is ze diagonaal", "$\Sigma$ houdt haar positieve elementen"). Numbers in prose and maths match; "miljard" does not occur. No em dashes.

parity.py: the only difference is the English labels/titles now written with `$…$` (finding 1). spotcheck.py: two label hits (finding 1) and one bracket hit, "kolomruimte (dimensie $r$)", which is a dimension aside, not a term bracket: false positive.

The translator's open questions:
- "de singulierewaardenontbinding": good, and the spelling is right. A word group with an inflected adjective joins into one word in a compound ("kleinstekwadratenmethode", "vrijetijdsbesteding"); the "?" in the main list can go.
- "de singuliere waarde", "de rekfactoren": good ("de rekfactor" is in the 18.06 Lectures 21 to 23 additions).
- No bracket on "positief definiet" (only in link text): not quite enough; "symmetrisch" and "deelruimte" are in the same position, see finding 3.
- Decimals "(0,8; 0,6)" in the summary: right (STIJL §4). It looks like the summary's matrix rows "(4 3; 8 6)", but a vector of decimal commas has no other notation, and the meaning is clear.
- "Een eigen SVD": accepted; with the article the "Een eigen …" pattern reads as "your own" (matrix-spaces-rank-one review).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Formula labels "AᵀA laat U wegvallen", "AAᵀ laat V wegvallen", "AᵀA voor het voorbeeld", "AAᵀ voor het voorbeeld", "AᵀA, rang één"; Step titles "(a) AᵀA", "(a) De u's" | minor | The English now writes this maths in dollars; mirror it. | "$A^TA$ laat $U$ wegvallen", "$AA^T$ laat $V$ wegvallen", "$A^TA$ voor het voorbeeld", "$AA^T$ voor het voorbeeld", "$A^TA$, rang één"; "(a) $A^TA$", "(a) De $u$'s" |
| 2 | Frontmatter summary: "Elke matrix A, van welke afmetingen ook, ontbindt als A = UΣVᵀ" | minor | "ontbinden" is transitive in Dutch; "A ontbindt als" is a calque of "factors as". | "Elke matrix A, van welke afmetingen ook, is te ontbinden als A = UΣVᵀ" |
| 3 | Intro: "Voor een [symmetrische positief definiete](…) matrix is ze …" | minor | "symmetrisch", "positief definiet" and (in the last section) "deelruimte" never get an English bracket on this page: their first uses are link texts, and the earlier 18.06 pages bracket all three. | After the link: "Voor een [symmetrische positief definiete](…) matrix (symmetric positive definite matrix) is ze …"; and "voor de [vier fundamentele deelruimten](…) (four fundamental subspaces)" |
| 4 | Het eerste voorbeeld van Strang: "dus haar eigen eigenvectoren zijn niet bruikbaar" | minor | "eigen eigenvectoren" is an awkward doubling. | "dus je kunt de eigenvectoren van $A$ zelf niet gebruiken" |

Overall: a faithful, clear translation with no meaning, maths or number errors; the derivation through $A^TA$ and $AA^T$, the sign puzzle with the page's own resolution and the four-subspace picture all read well, and the terms match the term list. The findings are the label/title mirror, one calque in the summary, three missing brackets hidden behind link texts and one awkward phrase.

## Resolution (2026-12-04, by the translator)

1. Applied: labels "$A^TA$ laat $U$ wegvallen", "$AA^T$ laat $V$ wegvallen", "$A^TA$ voor het voorbeeld", "$AA^T$ voor het voorbeeld", "$A^TA$, rang één"; Step titles "(a) $A^TA$" and "(a) De $u$'s", mirroring the English.
2. Applied: "is te ontbinden als A = UΣVᵀ" in the summary.
3. Applied: "(symmetric positive definite matrix)" after "matrix", following the link, and "(four fundamental subspaces; pagina's 17–18)" after the link to the four subspaces.
4. Applied, but without adding maths: "dus je kunt de eigenvectoren van de matrix zelf niet gebruiken". "van $A$" would put maths on the page that the English sentence does not have.

translatedFrom refreshed to "1e3f4795689d". parity.py: OK. spotcheck.py: three hits, all false positives. (a) The bracket after the link text is read as belonging to "matrix". (b) "(dimensie $r$)" is a dimension aside, not a term bracket. (c) "Haar eigenwaarden" refers to the matrix, which is feminine. No TAB characters. status: draft.
