Reviewer: Opus. Pair: content/year-1/18.02/18-02-problem-set-7.mdx / content-nl/year-1/18.02/18-02-problem-set-7.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) asks for the integral over $y$ from $1$ to $a$ with $x$ fixed and positive; 1(b) for a formula in $a$. Opgave 2 and 3 are proofs without boxes, and say so. 4(a) asks for the area as a formula in $\theta_1$, $\theta_2$ "zonder absolute waarde", with the `t1`/`t2` typing note; 4(b) asks for the average "in drie decimalen" and the quotient "in twee", maximum divided by average, as the two labels say. Opgave 5: the Jacobian box asks for $\partial(u, v)/\partial(x, y)$ "geschreven in $v$" (new over old, as in English), $g(u, v)$ includes the Jacobian factor, the order choice keeps the English order ("eerst v, dan u" first, so `answer={0}` still points to the right one), inner lower/upper and outer lower/upper limits are labelled correctly, and the last box is "onze toevoeging" in 3 decimals. Opgave 6: the first box asks for the absolute value of the Jacobian with the new variables on top, the second for the area in four decimals. All listed-mistake hints say the same as in English (the reciprocal Jacobian, the sign in the determinant, $u/4$ against $4u$ and $u/2$, the upper and lower limits). No em dashes; prose numbers in Dutch notation ("37%", "15%", "6e"); decimal points only inside maths, which the build converts.

The translator's choices:
- "(parallel axis theorem)" in the Formula label of Opgave 3 as first use: acceptable. The English names the theorem in running text nowhere before that formula (only in the title and the Exercise title, which do not take brackets), so the label is the first place where a reader meets it with its statement. It also matches the 8.01 pages, which write "de verschuivingsstelling van Steiner (parallel axis theorem)".
- "Het gemiddelde, en de vergelijking met het maximum": not ideal, see finding 8 ("vergelijking" reads as "equation" on a maths page; TERMEN.md 2026-12-02 already avoids it for "comparison").
- "Stel dat $a$ een positief getal is": good, the right fix for "Let … be" (as in the 18.01 Problem Set 1 review).
- "de jacobiaan van x en y naar u en v": acceptable and consistent with "de partiële afgeleide naar x" on this page; "ten opzichte van" would be the alternative, but "naar" is shorter and clear.
- New terms: "de strook (strip)", "begrensd (bounded)", "het integratiegebied (region of integration)", "de coördinatentransformatie (change of coordinates)" (kept apart from "variabelentransformatie" exactly where the English says "change of coordinates" instead of "change of variables": good), "de productformules", "gekantelde ellips", "het rekenbestand van deze site", "de functie onder het integraalteken" (natural Dutch for "the function inside the integral") and "de verschuivingsstelling van Steiner" (as the 8.01 pages) are all good. "de optelformule (addition formula)" should be "de somformule", as 18.01 *derivatives-of-sine-and-cosine* has it (finding 7).

Spotcheck hits: line 530 "De determinant heeft twee termen, en ze zijn allebei gelijk": "ze" refers to "termen" (plural), correct. The ten "maths as plain text" hits (lines 51, 55, 124, 132, 222, 492, 577, 603, 611, 732) are the titles and labels already known and fixed in both languages.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, first paragraph, link "dubbele integralen in poolcoördinaten"; also "(poolcoördinaten, de vrijdag)" in the third paragraph | minor | The first use of "poolcoördinaten" is in the intro; the bracket comes only in the second hint of Opgave 2. | "[dubbele integralen in poolcoördinaten (polar coordinates), en hun toepassingen](…)"; drop the bracket in the Opgave 2 hint. |
| 2 | Brackets missing at first use: "[determinanten en het uitproduct]" (intro), "Hoeken zijn in radialen" (Zo geef je antwoord), "binnenste integraal" (1(b), first hint), "buitenste integraal" (1(b) Step title), "de partiële afgeleide van v naar x" (Opgave 5, mistake hint of the Jacobian box), "de productformules voor sinussen" (4(a) "Het teken") | minor | Subject terms without their English term at first use (STIJL §2; earlier 18.02 pages bracket "uitproduct (cross product)" and "radialen (radians)"). | "het uitproduct (cross product)"; "radialen (radians)"; "die binnenste integraal (inner integral)"; "De buitenste integraal (outer integral), over y" or at its first use in prose; "De partiële afgeleide (partial derivative) van v naar x"; "de productformules (product formulas) voor sinussen" |
| 3 | Intro, third paragraph: "MIT zet bij elke opgave de dag vanaf welke je haar kunt maken … dus zijn collegenummers liggen twee hoger" | minor | "vanaf welke" is stiff; "dus" without inversion is spoken style. | "MIT zet bij elke opgave de dag waarop je haar kunt gaan maken (de dag van het bijbehorende college). … mee als colleges, dus liggen zijn collegenummers twee hoger dan die van deze site" |
| 4 | Opgave 1, intro: "het quotiënt heeft geen primitieve (antiderivative) in de gebruikelijke functies" | minor | "in de gebruikelijke functies" calques "in terms of the usual functions". | "het quotiënt heeft geen primitieve (antiderivative) die je met de gebruikelijke functies kunt schrijven" |
| 5 | Opgave 2, Uitwerking "Controleer het resultaat": "De les maakte hetzelfde punt in woorden" | minor | Calque of "made the same point". | "De les zei hetzelfde in woorden" |
| 6 | 4(a) Uitwerking, "Het idee": "Hier kun je het teken voor eens en altijd vastleggen." | minor | The Dutch idiom is "eens en voor altijd". | "Hier kun je het teken eens en voor altijd vastleggen." |
| 7 | 4(a) Uitwerking, "De determinant": "met de optelformule (addition formula)" | minor | 18.01 (*derivatives-of-sine-and-cosine*) has "de somformule (addition formula)"; one term for one thing. | "met de somformule (addition formula)" |
| 8 | 4(b) Uitwerking, Step title "Het gemiddelde, en de vergelijking met het maximum" | minor | "vergelijking" reads first as "equation" on a maths page (TERMEN.md 2026-12-02: comparison is "vergelijken", not "vergelijking"). | "Het gemiddelde, vergeleken met het maximum" |
| 9 | 4(b) Uitwerking, "Controleer het resultaat": "ligt tussen 0 en het maximum 1.299, zoals een gemiddelde moet" | minor | Clipped; "moet" lacks its verb. | "…, zoals het bij een gemiddelde hoort" |
| 10 | Opgave 5, intro: "De vakken vragen naar de onderdelen ervan." | minor | "onderdeel" is this page's word for a Part (a)/(b); here the English "pieces" are pieces of the integral. | "De vakken vragen naar de stukken ervan." |
| 11 | Opgave 5, mistake hints: "dus de twee termen y/x tellen op" (Jacobian box) and "dus v verandert met u" (upper limit box) | minor | "dus" without inversion is spoken style; "tellen op" is unclear. | "dus worden de twee termen y/x opgeteld"; "dus verandert v met u" |
| 12 | Opgave 6, intro: "met de nieuwe variabelen boven" | minor | "boven" alone is vague for "on top" of a fraction. | "met de nieuwe variabelen in de teller" |
| 13 | Opgave 6, "Controleer het resultaat": "de oppervlakte is $\pi$ gedeeld daardoor, $\pi ab$" | minor | "gedeeld daardoor" is not idiomatic. | "de oppervlakte is $\pi$ gedeeld door die jacobiaan, $\pi ab$" |
| 14 | Meer oefening: "Een oefeningnummer zoals 3A-2" and "(Edwards en Penney, *Multivariable Calculus*, 6e editie)" | minor | "oefeningnummer" is an odd compound; a textbook's edition is "druk" in Dutch. | "Een nummer zoals 3A-2 betekent …"; "6e druk" |

Overall: a faithful and careful translation with no meaning, maths or number errors. Every statement, label, choice and listed-mistake hint asks and says what its English counterpart does, pronoun gender is right throughout (de doorsnede, de lijn, de schijf, de plaat: ze/haar; het gebied, het vierkant, de driehoek, de jacobiaan: zijn/hij), and "coördinatentransformatie" against "variabelentransformatie" follows the English exactly. The findings are style and term consistency: a few late or missing English brackets, "optelformule" against 18.01's "somformule", "vergelijking" in a Step title, and some calques.

Note on the English page (not a finding on the Dutch): besides the plain-text maths already known, the Formula label "Moment of inertia about the y-axis" (English line 265) has the letter y as plain text, where the prose writes "the $y$-axis"; the Dutch label "Traagheidsmoment om de y-as" has the same, and the spotcheck does not flag it.

## Resolution (2026-12-03, by the translator)

| # | What was done |
|---|---|
| 1 | Applied: bracket moved to the intro link, "dubbele integralen in poolcoördinaten (polar coordinates), en hun toepassingen"; dropped from the Opgave 2 hint. |
| 2 | Applied: "het uitproduct (cross product)", "radialen (radians)", "die binnenste integraal (inner integral)", Step title "De buitenste integraal (outer integral), over $y$", "De partiële afgeleide (partial derivative) van v naar x", "de productformules (product formulas) voor sinussen". |
| 3 | Applied: "de dag waarop je haar kunt gaan maken"; "dus liggen zijn collegenummers twee hoger". |
| 4 | Applied: "geen primitieve (antiderivative) die je met de gebruikelijke functies kunt schrijven". |
| 5 | Applied: "De les zei hetzelfde in woorden". |
| 6 | Applied: "eens en voor altijd". |
| 7 | Applied (orchestrator decision): "de somformule (addition formula)". |
| 8 | Applied: Step title "Het gemiddelde, vergeleken met het maximum". |
| 9 | Applied: "zoals het bij een gemiddelde hoort". |
| 10 | Applied: "De vakken vragen naar de stukken ervan." |
| 11 | Applied: "dus worden de twee termen y/x opgeteld"; "dus verandert v met u". |
| 12 | Applied: "met de nieuwe variabelen in de teller". |
| 13 | Applied: "$\pi$ gedeeld door die jacobiaan, $\pi ab$". |
| 14 | Applied in part: "Een nummer zoals 3A-2". Not applied: "6e druk"; it stays "6e editie", as in Sets 1 to 5 and 8 (orchestrator correction, after a first change to "druk" was reverted). |

English page changed on the orchestrator's instruction (content/year-1/18.02/18-02-problem-set-7.mdx), with the same maths in the Dutch twin: maths between dollar signs in the Exercise title of Problem 5 ("$u = xy$, $v = y/x$"), the Step titles "Integrate over $y$", "The inner integral, over $x$", "The outer integral, over $y$", "The integral in $x$ and $y$", "The function in $u$ and $v$", "The sides of the region in $u$ and $v$", the Formula labels "The integral over $y$", "Moment of inertia about a line $L$", "Moment of inertia about the $y$-axis", "The change of variables, solved for $x$ and $y$", the Plot caption "$uv$-plane", and the order choices "$v$ first, then $u$" / "$u$ first, then $v$". translatedFrom updated to "a0cab45886bb". No calcs `shown` string referred to the changed text.

parity.py: OK. spotcheck.py: 1 hit (line 530, "ze" refers to the plural "termen": correct). content:check: 0 error(s), 0 warning(s). calc tests: passed. status: draft.

Orchestrator, 2026-12-03: fix pass and English plain-maths changes checked (git diff, parity.py); `status: reviewed`.
