Reviewer: Opus. Pair: content/year-2/18.06/18-06-problem-set-6.mdx / content-nl/year-2/18.06/18-06-problem-set-6.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) asks for $\hat x$ and the second component of $e$ (labels "$\hat x =$", "De tweede component van $e$ is"); 1(b) for the entries of $P$ in row 2, column 3 and row 1, column 1, and $Pw$ (four choices in order, the zero vector still right); 2(a) for both components of $\hat x$ and "het kwadraat van de lengte $\|e\|^2$"; 2(b) for the entries of $P$ in row 1, columns 1 and 2; 3(a) for row 2, column 2 of $A^TA$, the second component of $A^Tb$, $C$ and $D$; 3(b) for the error at $t = 2$ and "de totale kwadratische fout $\|e\|^2$"; 3(c) for the slope $D$ as a formula in $\beta$ (both mistake notes say the same as the English: "het snijpunt $C$ met de verticale as" for the intercept, and the sum of the squares of the times) and the error at $t = 2$ for $\beta = 12$; 4(a) for the line $I - P$ projects onto (choices in order) and row 1, column 2 of $I - P$; 4(b) for row 1, column 2 of $R$, the second component of $Rw$ and the formula in $m$ (both mistake notes match); 4(d) for the values of $c$ (choices in order, "behalve $c = 1$" still right); 5(a) for the first component of $B$, the fourth of $C$ and $\|C\|$; 5(b) for two entries of $R$; 5(c) for $q_2^Td$, the fourth component of $p$ and $\|d - p\|^2$; 6(a) for row 1, column 2 of $Q^{-1}$; 6(b) for the third component of $x$; 6(d) for three Ja/Nee choices. The show-that parts 1(c), 2(c), 3(d), 4(c) and 6(c) ask the same as the English. Hints, solutions and checks match the English sentence by sentence, with all numbers unchanged.

Then the language. Terms follow the term extract and the reviewed Sets 1 to 5 and Lessons 15 to 17: "de fout (error)", "de normaalvergelijkingen (normal equations)", "de kleinstekwadratenmethode (least squares)", "fitten (fit)", "de kwadratische fout", "de uitschieter (outlier)", "de helling (slope)", "de bovendriehoeksmatrix (upper triangular matrix)", "normeren", "orthonormaal", "de orthogonale matrix (orthogonal matrix)", "het inproduct (dot product)", "het element (entries)" for a matrix entry and "de component" for a vector entry, as the "Zo geef je antwoord" section defines. "Opgave", "Onderdeel", "Uitwerking", "Controle" are the standard words. The translator's "spiegelt (reflects)" in 4(b) is right: it is the first use of the term in the body (the exercise title and the summary carry no bracket), and "spiegelen in een lijn" is the usual Dutch. No em dashes.

Spot-check script: the eleven "has maths as plain text" hits are the Step titles and labels that mirror the English ones just changed to `$…$` (findings 1 to 14, which also cover "Pw", "De lijn door −3a" and "Waarom AᵀA inverteerbaar is", which the script does not flag). parity.py: the same items ("only English ['a', '\hat x', '\hat x', 'P']").

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Wat je nodig hebt, least squares: Formula label "Waarom AᵀA inverteerbaar is" | minor | English now "Why $A^TA$ is invertible". | `label="Waarom $A^TA$ inverteerbaar is"` |
| 2 | Opgave 1(a), Step "Het getal x̂" | minor | English now "The number $\hat x$". | `title="Het getal $\hat x$"` |
| 3 | Opgave 1(a), Formula label "x̂ voor de lijn" | minor | English now "$\hat x$ for the line". | `label="$\hat x$ voor de lijn"` |
| 4 | Opgave 1(b), Formula label "P voor de lijn door a" | minor | English now "$P$ for the line through $a$". | `label="$P$ voor de lijn door $a$"` |
| 5 | Opgave 1(b), Step "Pw" | minor | English now "$Pw$". | `title="$Pw$"` |
| 6 | Opgave 1(c), Step "P in het kwadraat" | minor | English now "$P$ squared". | `title="$P$ in het kwadraat"` |
| 7 | Opgave 1(c), Formula label "P² = P voor een lijn" | minor | English now "$P^2 = P$ for a line". | `label="$P^2 = P$ voor een lijn"` |
| 8 | Opgave 1(c), Step "De lijn door −3a" | minor | English now "The line through $-3a$". | `title="De lijn door $-3a$"` |
| 9 | Opgave 2(b), Formula label "P uit de loodrechte lijn" | minor | English now "$P$ from the perpendicular line". | `label="$P$ uit de loodrechte lijn"` |
| 10 | Opgave 4(a), Formula label "P en I − P voor de lijn door (3, 4)" | minor | English now "$P$ and $I - P$ for the line through $(3, 4)$". | `label="$P$ en $I - P$ voor de lijn door $(3, 4)$"` |
| 11 | Opgave 5, Exercise title "Gram-Schmidt en A = QR" | minor | English now "Gram–Schmidt and $A = QR$". | `title="Gram-Schmidt en $A = QR$"` |
| 12 | Opgave 5(a), Step "A en B" | minor | English now "$A$ and $B$". | `title="$A$ en $B$"` |
| 13 | Opgave 5(a), Step "C" | minor | English now "$C$". | `title="$C$"` |
| 14 | Opgave 5(b), Formula label "R voor deze matrix" | minor | English now "$R$ for this matrix". | `label="$R$ voor deze matrix"` |
| 15 | Opgave 1(b), second hint: "Kijk voor $Pw$ eerst naar $a^Tw$ voordat je uitvermenigvuldigt." | minor | "eerst … voordat" says the same thing twice. | "Kijk voor $Pw$ naar $a^Tw$ voordat je uitvermenigvuldigt." |
| 16 | Opgave 4(d), Step "Het geval $c = 1$": "Dan geeft $x = (1, -1)$ dat $Ax = 0$ en dus …" | minor | "geeft … dat" is a calque of "gives". | "Dan is $Ax = 0$ voor $x = (1, -1)$, en dus $A^TAx = 0$ met $x \neq 0$: …" |
| 17 | Opgave 5(b), hint: "Omdat $Q^TQ = I$, geeft $M = QR$ links vermenigvuldigen met $Q^T$ dat $R = Q^TM$" | minor | The verb phrase is split awkwardly and "geeft … dat" is a calque. | "Omdat $Q^TQ = I$, vind je $R = Q^TM$ door $M = QR$ links met $Q^T$ te vermenigvuldigen: elk element is …" |
| 18 | Opgave 2(c), second hint: "De kruisterm bevat …" | minor | First and only use of the subject term, without the English bracket. | "De kruisterm (cross term) bevat …" |

Overall: a faithful translation of the set; every statement asks exactly what its answer box checks, the mistake notes and all solutions say what the English says, and no number changed. Findings 1 to 14 only mirror the English change to `$…$` in titles and labels; the rest are four small wording and bracket points.

## Resolution (2026-12-04, by the translator)

1–14. Applied: every label and title now mirrors the English one written in dollars ($A^TA$, $\hat x$, $P$, $Pw$, $P^2 = P$, $-3a$, $I - P$, $(3, 4)$, $A = QR$, $A$ en $B$, $C$, $R$). Also mirrored the English change not listed in the review: label "De spiegeling in de lijn door $(3, 4)$".
15. Applied: "Kijk voor $Pw$ naar $a^Tw$ voordat je uitvermenigvuldigt."
16. Applied: "Dan is $Ax = 0$ voor $x = (1, -1)$, en dus …".
17. Applied: "Omdat $Q^TQ = I$, vind je $R = Q^TM$ door $M = QR$ links met $Q^T$ te vermenigvuldigen: …".
18. Applied: "De kruisterm (cross term)".
translatedFrom refreshed.

parity.py: OK. spotcheck.py: no hits. status: draft.
