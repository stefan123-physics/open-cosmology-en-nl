Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/rotations-index-notation.mdx / content-nl/year-4/8.07/rotations-index-notation.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, both leadsTo lines), every heading, the ten Formula labels (the labels "Rotatie over $\phi$ om de $z$-as" and "Rotatie over $\phi$ om de eenheidsvector $\hat n$" have their maths in dollars as in the English), the VectorDiagram caption, both worked examples (the titles "Een vector $30^\circ$ draaien om de $z$-as" and "Pas $A'_i = R_{ij}A_j$ toe" match the English), the cosmology Callout and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way (quiz 2: "met de klok mee" is still the right answer). The free-standing `\text{off-diagonal terms}` is translated ("termen buiten de diagonaal"). Terms follow the term extract and the 18.06 pages: "de indexnotatie (index notation)", "de sommatieconventie (summation convention)", "de dummy-index", "de vrije index (free index)", "de Kroneckerdelta", "het Levi-Civitasymbool", "de eenheidsmatrix (identity matrix)", "de actieve / passieve rotatie", "de rotatiematrix", "de matrixvermenigvuldiging (matrix multiplication)", "de orthogonale matrix (orthogonal matrix)", "tegen de klok in (counterclockwise)", "de tensor (tensor)", "de algemene relativiteitstheorie (general relativity)".

parity.py: OK. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. No English maths left as plain text in labels, captions or titles.

spotcheck.py: one hit, "bracket 'rotatie (active rotation)' is not at the first use". A false positive: "rotatie (rotation)" has its own bracket in the first sentence; "actieve rotatie (active rotation)" and "passieve rotatie (passive rotation)" are different terms, bracketed at their first use.

Brackets for "Kroneckerdelta" and "Levi-Civitasymbool": both words first occur inside the bracketed aside "(de Kroneckerdelta en het Levi-Civitasymbool komen alleen in de uitweiding aan het eind voor)", where no English bracket may stand (orchestrator note), so the brackets on the bullets right after are at the first allowed place. Accepted.

The translator's open question (3), "collegeaantekeningen 2" for "Lecture Notes 2": accepted. It reads as a numbered document, like "college 2", and the note fixes "collegeaantekeningen" for "lecture notes". "zijn collegeaantekeningen 2 werken het goed uit" takes a plural verb, consistent with the plural noun. Chosen terms "de passieve rotatie", "de rotatiematrix", "de matrixvermenigvuldiging" are good; "de derde slag" is a finding (#2).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Hoe de componenten veranderen: "De componenten $A'_i$ van de gedraaide vector zijn per definitie zijn coëfficiënten in de oorspronkelijke basis" | minor | "zijn ... zijn" (verb, then possessive) stumbles. | "De componenten $A'_i$ van de gedraaide vector zijn per definitie de coëfficiënten ervan in de oorspronkelijke basis" |
| 2 | WorkedExample title "Een derde slag om de diagonaal" and Step "Wat ze doet": "zoals een derde slag om de diagonaal moet doen" | minor | "een derde slag" first reads as an ordinal ("a third turn", the third of several); "a third of a turn" is meant. | Title "Een derde van een omwenteling om de diagonaal"; "zoals een draaiing over een derde omwenteling om de diagonaal moet doen" |
| 3 | Actieve en passieve rotaties, second paragraph: "de actieve taal is een handige manier om erover na te denken" | minor | "taal" calques "language"; Dutch would speak of a way of describing. | "de actieve beschrijving is een handige manier om erover na te denken" |
| 4 | Quiz 4, explanation: "Ze houdt een vector langs $\hat n$ vast" | minor | "vasthouden" means "hold on to, grip"; "keeps" here means "leaves unchanged". | "Ze laat een vector langs $\hat n$ ongemoeid" |
| 5 | Flashcard 2, back: "de componenten blijven eraan vast zitten" | minor | Spelling: "vastzitten" is one word. | "de componenten blijven eraan vastzitten" |
| 6 | leadsTo 2: "gebruikt index- (component)notatie vanaf het eerste college" | minor | The split compound with a bracket in the middle is hard to read. | "gebruikt indexnotatie (componentnotatie) vanaf het eerste college" |

Overall: a faithful, careful translation; the derivation, both worked examples and the aside on Eq. (2.10) read clearly, the terms are consistent with the 18.06 Dutch pages and the bracket placement follows the rules. No meaning, physics or number errors; the findings are wording only, the most useful being the ambiguous "een derde slag".

## Resolution (2026-12-04, by the translator)

1. Applied: "zijn per definitie de coëfficiënten ervan in de oorspronkelijke basis".
2. Applied (orchestrator decision): title "Een derde van een omwenteling om de diagonaal"; Step "Wat ze doet": "zoals een draaiing over een derde van een omwenteling om de diagonaal moet doen".
3. Applied: "de actieve beschrijving is een handige manier".
4. Applied: quiz 4 explanation "Ze laat een vector langs $\hat n$ ongemoeid".
5. Applied: "blijven eraan vastzitten".
6. Applied: leadsTo 2 "gebruikt indexnotatie (componentnotatie) vanaf het eerste college".

parity.py: OK. spotcheck.py: only the known false positive "rotatie (active rotation)". translatedFrom matches nl:hash. status: draft.
