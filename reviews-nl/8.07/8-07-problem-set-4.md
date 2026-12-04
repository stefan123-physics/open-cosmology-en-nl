Reviewer: Claude Opus 5.5. Pair: content/year-4/8.07/8-07-problem-set-4.mdx / content-nl/year-4/8.07/8-07-problem-set-4.mdx.

**Answer boxes first.** Part by part, every Dutch statement asks what its box checks: 1(a) $V$ at the centre as a formula in $V_0$, $h$, $L$ and, for the cube, $V/V_0$; 1(b) which $c_{nm}$ are non-zero (choice order kept, "n = 2, 6, 10, … en m oneven" third) and their value; 1(c) $V(L/4, L/2, L/2)/V_0$ with the 2% tolerance named; 2(a) $q_1$ and its place (choice order kept); 2(b) $q_2$, $z_2$, $q_4$, $z_4$ in $q_0$, $R$, $z_0$, with $q_3$ said to have no box; 2(c) $V$ in $q_0$, $\varepsilon_0$, $R$; 2(d) $W$ in $V_0$, $R$, $z_0$, $\varepsilon_0$ (not $q_0$) and the number in µJ; 2(e) the shell question (choice order kept); 3(a) $A_{\ell m}$ (choice order kept); 3(b) $A_{11}/V_1$ and the inside potential (choice order kept); 4(a) $V(r, \theta)$ with the stated zero of potential; 4(b) $\sigma(\theta)$ and the smallest $Q$ in nC; 4(c) no box, as stated; 5(a) $p$; 5(b) which $\ell$ appear, $c_3$, $c_5$; 5(c) $V(z)$ and the value in volts; 6(b) and 6(c) the component along $\vec b$ with the sign convention kept; 6(d) the $z$ component in V/m and what the average depends on (choice order kept). Ids, values, units, tolerances, expr, vars, names, choice order, answer indices and mistake expressions are unchanged (parity.py confirms). Every mistake note still explains its own wrong expression; none carries an English-term bracket. "How to answer" keeps the typing names (`pi`, `eps0`, `th`, `s0`, …).

Then the language: frontmatter, introduction, "Zo geef je antwoord", the notation paragraph, every Exercise and Step title, the Formula labels, hints, solutions and mistake notes. Terms follow the term extract and the earlier 8.07 pages: "de spiegellading (image charges)", "de gespiegelde lading", "de spiegelregel", "het scheiden van variabelen (separation of variables)", "de scheidingsconstanten (separation constants)", "de dubbele sinusreeks van Fourier", "de afnameconstante" (in mistake notes only, so no bracket), "de sinus/cosinus hyperbolicus" (bracket at the first use outside a mistake note), "de eenduidigheidsstelling (uniqueness theorem)", "het randwaardeprobleem", "de Legendrereeks (Legendre series)", "de elektrische veldconstante (electric constant)", "de oppervlakteladingsdichtheid (surface charge density)", "de naar buiten gerichte normaal (outward normal)", "scheef verdeeld", "tegengesteld geladen halve bollen", "de puntmultipool", "de primitieve (antiderivative)", "de cosinusregel (law of cosines)", "de denkbeeldige bol", "een doorgerekend geval", "uitgeschreven". Numbers in prose use the decimal comma (1,341; 13,4 nC; 0,5 σ₀R/ε₀); numbers inside maths keep the point. `\text{voor oneven }`, `\text{voor even }` and `\text{oneven}` are rightly translated; `V_{\text{centre}}`, `V_{\text{lid}}`, `Q_{\text{sphere}}`, `\vec E_{\text{avg}}` and `\int_{\text{ball}}` are subscript labels and stay. The "p. 1" / "p. 2" in the introduction quote the citation labels shown on the page and rightly stay.

parity.py: OK. plain-maths.mts (English and Dutch): 0 plain-text formulas, 0 TeX errors. The maths in labels and titles is identical in both languages.

spotcheck.py hits, judged:
- bracket "bol (op …)": a false hit; "(op 0)" / "(op $V_0$)" in 2(e) are values, not an English-term bracket.
- bracket "over alle richtingen (ruimtehoek)": the English choice itself says "(solid angle)"; this is a translated aside in a quiz choice, not a term bracket. Correct.
- line 49 "het zijn hun kwadraten": refers to the constants: correct.
- lines 145 and 607 "de reeks … gelijk zijn aan": no pronoun issue.
- line 441 "zijn potentiaal" (the conductor's), line 473 "elk op zijn eigen potentiaal" (each conductor's), line 873 "$QE_0$ zijn" (verb), line 1139 "geef zijn component" (the average field's): all correct.
- line 1253 "label has maths as plain text ['V', 'm']": the unit V/m outside the maths, correct as written (units stay outside `$…$`).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 1(b), Step "De twee integralen", "De term tussen haakjes is $0$ voor oneven $n$" | minor | The settled term for a bracketed factor is "de factor tussen haakjes" (TERMEN.md). | "De factor tussen haakjes is $0$ voor oneven $n$ ..." |
| 2 | Opgave 2(d), Step "De energie", "en de term tussen haken is $1 + 0.25 + 0.0667 = 1.317$", and Step "Controleer de uitkomst", "gaat de term tussen haken naar 1" and "wordt de term tussen haken 1,341" | minor | Same: "tussen haken" also differs from "tussen haakjes" in 1(b). | "de factor tussen haakjes" (three times) |
| 3 | Opgave 2(d), second Hint, "dus de wet van Gauss voor een oppervlak vlak buiten de bol geeft haar", and Step "De lading op de bol", "Een gesloten oppervlak vlak buiten de bol omsluit" | minor | In a problem about a sphere above a conducting plane ("het vlak"), "vlak buiten" (just outside) can be misread as "plane outside". | "... voor een oppervlak net buiten de bol geeft haar"; "Een gesloten oppervlak net buiten de bol omsluit ..." |
| 4 | Opgave 1(b), Step "Controleer de uitkomst", "Een sinus met oneven $n$ is even rond $x = L/2$ ... is oneven rond $x = L/2$ ... die even zijn rond het midden" | minor | "even rond" calques "even about"; Dutch says "even ten opzichte van". | "is even ten opzichte van $x = L/2$", "is oneven ten opzichte van $x = L/2$", "die even zijn ten opzichte van het midden" |
| 5 | Opgave 2(a), "Wat is $q_1$, en waar komt ze?" | minor | "waar komt ze?" reads as "where does she come from/go"; the question is where the charge is placed. | "Wat is $q_1$, en waar moet ze komen te liggen?" |
| 6 | Opgave 4(b), mistake note of the third expression, "Bij θ = 0 wijst het veld de bol uit, en veldlijnen vertrekken van positieve lading." | minor | "wijst de bol uit" reads as "points out (indicates) the sphere"; "vertrekken van" is a calque of "leave". | "Bij θ = 0 wijst het veld uit de bol naar buiten, en veldlijnen beginnen bij positieve lading." |
| 7 | Opgave 6(d), label of box p6-dep, "hangt alleen van ze af via" | minor | Awkward pronoun after a preposition. | "Het gemiddelde veld van de ladingen binnen de bol hangt alleen van hen af via" (or "... hangt er alleen van af via") |
| 8 | Opgave 3(a), Step "De algemene oplossing", "de potentiaal zijn van een puntlading of een puntmultipool in het middelpunt" | minor | A subject term at its only use on the page without the English bracket (STIJL.md §2). | "... van een puntlading of een puntmultipool (point multipole) in het middelpunt" |
| 9 | Opgave 1(a), Step "Controleer de uitkomst", "en de potentiaal stijgt tussen hen in een rechte lijn" | minor | "tussen hen" for things; Dutch uses "ertussen". | "en de potentiaal stijgt ertussen in een rechte lijn" |
| 10 | Opgave 5(a), mistake note of `4*pi*R^3*s0`, "Dat zet alle lading van elke helft in haar pool" | minor | "at its pole" is "bij", not "in". | "Dat zet alle lading van elke helft bij haar pool, op hoogte R." |

Overall: a faithful and accurate translation; every statement asks exactly what its box checks, and the physics in hints, solutions and mistake notes is intact. The findings are wording points only: the settled "de factor tussen haakjes", one ambiguity with "vlak", a few calques and one missing term bracket.

## Resolution (2026-12-04, by the translator)

| # | What I did |
|---|---|
| 1 | Applied: "De factor tussen haakjes is $0$ voor oneven $n$ ..." (Opgave 1(b)). |
| 2 | Applied: "de term tussen haken" became "de factor tussen haakjes" in all three places (Opgave 2(d), Steps "De energie" and "Controleer de uitkomst"). |
| 3 | Applied: "net buiten de bol" in the second Hint of 2(d) and in Step "De lading op de bol". |
| 4 | Applied: "is even ten opzichte van $x = L/2$", "is oneven ten opzichte van $x = L/2$", "die even zijn ten opzichte van het midden". |
| 5 | Applied: "Wat is $q_1$, en waar moet ze komen te liggen?" |
| 6 | Applied: "Bij θ = 0 wijst het veld uit de bol naar buiten, en veldlijnen beginnen bij positieve lading." |
| 7 | Applied: "hangt alleen van hen af via" (label of p6-dep). |
| 8 | Applied: "puntmultipool (point multipole)". The sentence was a bracketed aside, and the run's rules forbid a term bracket inside an aside, so I made it a plain sentence ("Een term $B_\ell/r^{\ell+1}$ zou de potentiaal zijn van ...") without changing the wording. |
| 9 | Applied: "en de potentiaal stijgt ertussen in een rechte lijn". |
| 10 | Applied: "Dat zet alle lading van elke helft bij haar pool, op hoogte R." |

Earlier the same day, at the coordinator's request, the plain-text maths in 3 Formula labels and 5 Step titles was put between dollar signs in both languages, and translatedFrom was refreshed ("112a3d1b2a70", matching nl:hash). No answer-box attribute was changed.

parity.py: OK. spotcheck.py: only the false hits judged in the review ("(op …)", "(ruimtehoek)", the unit V/m). status: draft.
