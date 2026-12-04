Reviewer: Opus. Pair: content/year-2/18.06/18-06-problem-set-9.mdx / content-nl/year-2/18.06/18-06-problem-set-9.mdx.

I first checked, part by part, that every Dutch statement still asks exactly what its answer box checks: 1(a) the larger and the smaller eigenvalue; 1(b) the entry $p_{12}$ of $P_1$ for the unit eigenvector with positive components (the two "show" steps marked as having no box); 1(c) the $(1, 2)$ entry of $A^3$; 1(d) the second pivot without row exchanges and the kind of matrix (choices in English order, "indefiniet" still index 2); 2(a) $\Delta$ as a formula in $a$, $b$, $c$, with the listed mistake and its note saying the same; 2(d) $|\cos\theta|$; 3(a) the second and third pivots; 3(b) the count of positive eigenvalues and their product; 3(c) the count above $3$; 3(d) the kind of $S + 2I$ (choices in order, "positief definiet" index 1); 4(a) $\det T$ as a formula in $b$ (mistake note unchanged in meaning); 4(b) the borderline $b$; 4(c) the smallest eigenvalue as a formula in $b$ (mistake note unchanged); 4(d) the third pivot at $b = 2$; 5(a) the borderline $c$; 5(b) $m$ and $p$; 5(c) $f(3, -2)$ and the curve (choices in order); 5(d) where $f = 0$ (choices in order); 6(a) to 6(d) the two eigenvalues, the two half-lengths of the longer and shorter axis, the direction of the longer axis and the area; 7(a) the $x$ coordinate of the other point; 7(b) $f_{xx}$, the determinant, the kind of point and the value; 7(c) the kind of point. Every id, value, tolerance, formula, `vars` range and `answer` index is unchanged. The "How to answer" text keeps the typing examples in dot notation inside `$…$`, as STIJL §3 leaves them to the build step.

Terms follow the extract and the earlier 18.06 pages: "het pivotelement", "de multiplicator", "het spoor (trace)" with `\operatorname{trace}` left in English (TERMEN.md, 18.06 Lectures 21 to 23), "de determinanten linksboven", "kwadraatafsplitsen", "de karakteristieke veelterm", "de cofactor" with "ontwikkeld naar de eerste rij", "onder het pivotelement nul maken" (3(a) hint, as decided in Set 3), "het zadel", "het zadelpunt", "het inproduct (dot product)", "de spectraalstelling", "positief semidefiniet". No em dashes, no abbreviations.

parity.py: inline maths differs only in the labels the English just changed (finding 1). spotcheck.py: seven "maths as plain text" hits (finding 1; the script misses "Eigenwaarden van A", "A als som van projecties", "De derde macht van A" and "De matrix in (2, 2)", which are in the same finding); the bracket hits "pivotelementen (zonder rijverwisselingen)" and "eigenwaarden zijn reëel (controleer dat)" are ordinary asides, not term brackets; "lokaal minimum (local minimum)" is correctly at the first prose use, as the earlier use is an answer choice where no bracket is allowed; the pronoun hit at line 304 ("de determinant $1$, dus $\Delta = -4$") is a false positive.

Translator's questions:
- Local minimum bracket on the first prose use (first use in an answer choice): correct, per the orchestrator rule.
- "onderdeel (b) tot en met (d)": needs the plural (finding 5).
- New terms: "de spectrale ontbinding", "de eenheidseigenvector", "de grenswaarde" (a borderline value, distinct from TERMEN's "het grensgeval"), "de langere / kortere as" (the English uses the comparatives, not major/minor, so not "de lange / korte as"), "het lokaal minimum" (main list "het lokale minimum"; "een lokaal minimum" is the correct indefinite form), "het zadelpunt", "indefiniet", "de kruistermen", "de kunstgreep": all fine; add the new ones to TERMEN.md. Some lack their first-use bracket (finding 3).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Formula labels and Step titles in Opgaven 1, 3, 4, 5, 7 | minor | The English now has its maths in dollars; the Dutch still has the old plain forms: labels "Eigenwaarden van A", "A als som van projecties", "De derde macht van A", "Determinant van S", "Karakteristieke veelterm van S", "Determinant van T", "Eigenwaarden van T", "De matrix van f", "De matrix in (2, 2)"; Step titles "Eliminatie op S − 3I", "De eigenwaarden van S". | "Eigenwaarden van $A$", "$A$ als som van projecties", "De derde macht van $A$", "Determinant van $S$", "Karakteristieke veelterm van $S$", "Determinant van $T$", "Eigenwaarden van $T$", "De matrix van $f$", "De matrix in $(2, 2)$"; `<Step title="Eliminatie op $S - 3I$">`, `<Step title="De eigenwaarden van $S$">` |
| 2 | 2(a) Uitwerking, idea: "daarna valt de kruisterm $2ac$ samen met $-4ac$" | error | "samenvallen met" means "coincide with", which says $2ac$ equals $-4ac$; the English means the two terms are combined into $-2ac$. | "daarna neem je de kruisterm $2ac$ samen met $-4ac$" |
| 3 | First uses: 1(b) Uitwerking "de spectrale som zet ze weer samen"; Wat je nodig hebt "voor een eenheidseigenvector $q$"; 1(c) Step "De kruistermen vallen weg"; 4(b) Step "positief semidefiniet (positive semidefinite) en singulier" | minor | English term missing at the first body use (the earlier 18.06 pages bracket "singulier (singular)" and "kruisterm (cross term)"). | "de spectrale som (spectral sum)", "een eenheidseigenvector (unit eigenvector) $q$", "De kruistermen (cross terms) vallen weg", "en singulier (singular)" |
| 4 | Wat je nodig hebt: "overgaan op $A - sI$ verlaagt elke eigenwaarde met $s$" | minor | "overgaan op" loses the shift; TERMEN.md has "de verschuiving" for this, and 3(c) says "Verschuif". | "verschuiven naar $A - sI$ verlaagt elke eigenwaarde met $s$" |
| 5 | 3(d) statement: "om onderdeel (b) tot en met (d) te controleren" | minor | A range of parts needs the plural. | "om de onderdelen (b) tot en met (d) te controleren" |
| 6 | 2(a) Hint: "Werk de haakjes weg en neem samen." | minor | "neem samen" lacks its object. | "Werk de haakjes weg en neem gelijksoortige termen samen." |
| 7 | 7(a) statement: "Een ervan is de oorsprong" | minor | The numeral needs its accents to be read as "one". | "Eén ervan is de oorsprong" |
| 8 | 7(b) Step "De tweede afgeleiden": "Het is niet het laagste punt van allemaal" | minor | "van allemaal" is a calque of "overall". | "Het is niet het laagste punt van de hele grafiek" |

Overall: a careful translation; every statement asks what its answer box checks and all values, choices and listed mistakes are unchanged. One meaning error ("valt samen met" for "combines with" in 2(a)); the rest are the labels to mirror the English change, missing first-use brackets and small wording points.

Note on the English page: no maths left as plain text in titles, labels or captions after the change.

## Resolution (2026-12-04, by the translator)

1. Applied: labels "Eigenwaarden van $A$", "$A$ als som van projecties", "De derde macht van $A$", "Determinant van $S$", "Karakteristieke veelterm van $S$", "Determinant van $T$", "Eigenwaarden van $T$", "De matrix van $f$", "De matrix in $(2, 2)$"; Step titles "Eliminatie op $S - 3I$" and "De eigenwaarden van $S$", TeX copied from the English.
2. Applied (error): "daarna neem je de kruisterm $2ac$ samen met $-4ac$".
3. Applied: "de spectrale som (spectral sum)", "een eenheidseigenvector (unit eigenvector) $q$", "De kruistermen (cross terms) vallen weg", "en singulier (singular)" (its earlier use is an answer choice, where no bracket goes).
4. Applied: "verschuiven naar $A - sI$ verlaagt elke eigenwaarde met $s$".
5. Applied: "om de onderdelen (b) tot en met (d) te controleren".
6. Applied: "Werk de haakjes weg en neem gelijksoortige termen samen."
7. Applied: "Eén ervan is de oorsprong".
8. Applied: "Het is niet het laagste punt van de hele grafiek".

translatedFrom refreshed ("06974a59f6b2"). parity.py: OK. spotcheck.py: only the false positives the review lists, plus "singulier (singular)" after its answer-choice use (correct by the same rule as "lokaal minimum"). status: draft.
