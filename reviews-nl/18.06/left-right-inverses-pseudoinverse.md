Reviewer: Opus. Pair: content/year-2/18.06/left-right-inverses-pseudoinverse.mdx / content-nl/year-2/18.06/left-right-inverses-pseudoinverse.mdx.

I read the pair side by side, frontmatter (title, summary, quiz, flashcards, leadsTo) included. Every English sentence has its Dutch counterpart in the same order; the quiz choices keep their order and stay right or wrong in the same way; the worked example's numbers and checks are unchanged; Strang's two slips ("$y = A^+x$" and "$m \times m$" for $\Sigma^+\Sigma$) are translated as they are. Terms follow the extract and the earlier 18.06 pages: "de linkerinverse / de rechterinverse", "de pseudo-inverse", "volle kolomrang / volle rijrang", "de rijruimte", "de linkernulruimte", "het orthogonale complement", "de kleinstekwadratenmethode", "de singulierewaardenontbinding", "de nulrij", "de afbeelding (map)", "de toets" and "het eindtentamen" for the MIT quiz and final, as the orchestrator note asks. No em dashes, no abbreviations, pronoun gender correct for "de matrix", "de inverse", "de projectie" (ze/haar).

parity.py: inline maths differs only in the label the English just changed (finding 1). spotcheck.py: no hits (the label uses the Unicode "Σ", which the script does not flag).

Translator's questions:
- "(identity)" inside Strang's quoted phrase: a bracket inside quotation marks reads as part of Strang's words. Move it to the next use, just after the quote (finding 3).
- Combined brackets "(pseudoinverse; transcript, pagina 1)" and "(left nullspace; pagina 1)": accepted; the orchestrator note allows a term-and-page bracket, and both read clearly.
- "Aan de andere kant werkt ze niet" for "On the other side it fails": the meaning is right, but "aan de andere kant" is the stock Dutch for "on the other hand" and will be read that way (finding 4).
- "beeldt ... af op nul" for "kills": good, in the body and in the quiz explanation.
- New terms: "de pseudo-inverse" (main list), "de tweezijdige / eenzijdige inverse" and "één-op-één" are standard Dutch; add the last three to TERMEN.md. "Eigen inversen" for the worked example title follows "Eigen formules" and "Eigen projecties" on the earlier pages.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | A⁺ berekenen uit de SVD, Formula label "Pseudo-inverse van Σ" | minor | The English label now has its maths in dollars ("Pseudoinverse of $\Sigma$"); mirror it. | `label="Pseudo-inverse van $\Sigma$"` |
| 2 | Body, several first uses: "kan geen tweezijdige inverse hebben", "een rechthoekige matrix", "de slechte, singuliere combinatie", "$n \times n$ en symmetrisch" | minor | English term missing at the first body use of these subject terms (the earlier 18.06 pages bracket "symmetrisch (symmetric)", "singulier (singular)", "rechthoekig (rectangular)"); "tweezijdige inverse" has no bracket anywhere on the page (the heading does not count). | "Aan de andere kant van $A$ werkt ze niet: een rechthoekige (rectangular) matrix kan geen tweezijdige inverse (two-sided inverse) hebben, ... de slechte, singuliere (singular) combinatie"; "$n \times n$ en symmetrisch (symmetric)" |
| 3 | Linkerinverse: volle kolomrang, last sentence: 'Ze "probeert de eenheidsmatrix (identity) te zijn"' | minor | A term bracket inside quotation marks looks like part of Strang's words. | 'Ze "probeert de eenheidsmatrix te zijn": de eenheidsmatrix (identity) op de kolomruimte, nul op haar complement (pagina 8).' |
| 4 | Linkerinverse: volle kolomrang: "Aan de andere kant werkt ze niet" | minor | "Aan de andere kant" is read as "on the other hand"; the English means the other side of $A$ (multiplying on the right). | "Aan de andere kant van $A$ werkt ze niet" |
| 5 | Tweezijdige inverse: "De inverse (inverse) van hoofdstuk 2" | minor | Bracket with the same word as the Dutch (STIJL §2). | "De inverse van hoofdstuk 2" |
| 6 | Linkerinverse: "en voor hen is $A^TA$ ... inverteerbaar" | minor | "hen" is for persons; here it refers to matrices. | "en daarvoor is $A^TA$, $n \times n$ en symmetrisch, inverteerbaar" |
| 7 | Intro: "van bijna het eind van hoofdstuk 7" | minor | Clumsy word order (calque of "from near the end of"). | "uit het laatste deel van hoofdstuk 7" |
| 8 | A⁺ berekenen uit de SVD, last sentence: "om haar te berekenen, omdat haar twee buitenste factoren" | minor | Two "haar" in a row with different referents (the pseudo-inverse, then the SVD). | "De SVD is "de kampioen" om haar te berekenen, omdat de twee buitenste factoren van de SVD door transponeren te inverteren zijn (pagina 17)." |

Overall: an accurate, readable translation with no meaning, maths or number errors; the quiz, flashcards and worked example match the English exactly. The findings are the label to mirror the English change, missing first-use brackets, the bracket inside Strang's quote, and small wording points.

Note on the English page: no maths left as plain text in titles, labels or captions now that the label of $\Sigma^+$ is in dollars.

## Resolution (2026-12-04, by the translator)

1. Applied: `label="Pseudo-inverse van $\Sigma$"`, as the English.
2. Applied: "een rechthoekige (rectangular) matrix kan geen tweezijdige inverse (two-sided inverse) hebben", "de slechte, singuliere (singular) combinatie", "$n \times n$ en symmetrisch (symmetric)".
3. Applied: the quote is back to "probeert de eenheidsmatrix te zijn", and "(identity)" follows the next use ("de eenheidsmatrix (identity) op de kolomruimte"). spotcheck.py still flags it because the quoted use comes first; that is intended.
4. Applied in another form: "Aan de andere kant van $A$" adds inline maths the English sentence lacks, which parity.py rejects, so the sentence is now "Aan de rechterkant werkt ze niet:" (the left inverse fails when it multiplies $A$ on the right, which is the side the English means).
5. Applied: "De inverse van hoofdstuk 2" (bracket removed).
6. Applied: "en daarvoor is $A^TA$, ..." (no "hen").
7. Applied: "uit het laatste deel van hoofdstuk 7".
8. Applied: "omdat de twee buitenste factoren van de SVD door transponeren te inverteren zijn".

translatedFrom refreshed ("230aa8a8f5d4"). parity.py: OK. spotcheck.py: one hit, the intended "(identity)" after the quote (finding 3). status: draft.
