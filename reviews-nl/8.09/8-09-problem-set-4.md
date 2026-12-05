Reviewer: Opus. Pair: content/year-4/8.09/8-09-problem-set-4.mdx / content-nl/year-4/8.09/8-09-problem-set-4.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) asks for $\tau_1$ and $\tau_2$ along the body axes $x$ and $y$ in `m`, `g`, `R`, `th`, `psi`; 1(b) for $\omega_3$ along the symmetry axis and the reason (choices in English order, `answer={3}` is still the $\tau_3 = 0$, $I_1 = I_2$ choice); 1(c) for the smallest $\omega'$ with $I_1 > I_3$, $0 < \theta < \pi/2$, the toy top's smallest spin in rad/s (tolerance 1%) and which tops standing above the fixed point always manage (order kept, `answer={2}` short, wide tops). 2(a) asks for the largest normal-mode angular frequency and the list of three (order kept); 2(b) for the equation of the coordinate proportional to $\theta_1 + \theta_2 + \theta_3$ (order kept); 2(d) for $\theta_1(t)$ in `w0`, `w`, `t`. 3(a) asks for $T_{12}$ and $V_{11}$ with $T = \frac12 T_{ij}\dot\theta_i\dot\theta_j$, $V = \frac12 V_{ij}\theta_i\theta_j$; 3(b) for the larger $\omega^2$ and the ratio of the higher to the lower angular frequency for equal lengths "als decimaal getal"; 3(c) for $\theta_2/\theta_1$ in the faster mode. 4(a) asks for the natural length, the coordinates (order kept) and $I$ in $\frac12 I\dot\phi^2$; 4(b) for $V_{33}$ and $V_{13}$ with the same coordinate order and signs; 4(c) for $\omega^2$ of the rocking mode to first order, its angular frequency in rad/s with the same numbers, and what changes for $\theta_0 = 0$ (order kept, `answer={2}`). Every `expr`, `value`, `vars`, `names`, `tolerance`, `calc` and mistake `expr` is unchanged, and all mistake notes say the same as in English. `\text{and}` and `\text{so for }` are translated ("en", "dus voor "); `\text{const}` is kept as a symbol. Decimals in maths keep the point; the one prose decimal ("16,4") has a comma. No em dashes.

spotcheck.py hits:
- "rechteruiteinde optilt (onze keuze)" and "s² (onze getallen)": not English-term brackets; the brackets are the page's "our choice" / "our numbers" marks, as in English. No finding.
- "terugdrijvende kracht (restoring force)" not at first use: the earlier use is a choice of the 4(c) box, where no bracket may go; the bracket at the first prose use is right.

The translator's choices:
- "de eenparige precessie" (steady precession), "de zware symmetrische tol" (heavy symmetric top): right, and "eenparig" follows the binding rule.
- "de snelheid van de eigenrotatie" for "rate of spin", then "eigenrotatie" for the rate $\omega'$ ("de kleinste eigenrotatie $\omega'$"): fine; English also uses "spin" for both the motion and its rate.
- "de hoogstegraadsterm (leading term)": right for a polynomial and the Dutch school word (the term of highest degree, here the $\Omega^2$ term). TERMEN has "de hoofdterm" for "leading term" (8.07, "all"), which fits an expansion's dominant term; for the leading term of a polynomial "de hoogstegraadsterm" is more precise. Keep it, and add the split to TERMEN.
- "de punt" for the tip of a top ("een horizontale as door de punt"): right; for a spinning top "de punt" is the natural word (Set 3 used "de top" for a cone, which would clash with "tol" here).
- "de hoekuitwijkingen (angular displacements)", "de patroonmatrix" (the English "pattern matrix" is itself an ad hoc name; the Dutch is clear from the formula just above), "het scharnier" (the joint between the rods), "de bol" (ball), "de spankracht" (TERMEN), "de terugdrijvende kracht" (TERMEN), "de rotatie-energie (rotational kinetic energy)" (as in moment-of-inertia-tensor), "de kanteling" (TERMEN tilt): all right.
- "wordt niet aangeslagen" for "is not excited" (a mode): acceptable; "een eigentrilling aanslaan" is used in Dutch for oscillations, as on the 8.03 pages.
- "op en neer veren" / "zwaaien" / "wippen", "de wipbeweging (rocking)": good, vivid and consistent; "wippen" for see-sawing about the centre is exactly right, and the bold mode names "Op en neer", "Zwaaien", "Wippen" match "Bounce", "Swing", "Rock".
- "parallel geschakelde veren": right (TERMEN "in parallel": "parallel geschakeld").
- "ons rekenbestand": right, and used on 7 other Dutch pages.
- "weight" as "de zwaartekracht" (decision 24): correct physics everywhere; it reads stiffly in two places (findings 2 and 3), where a small rewording keeps the decision.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 1(b), box p1b-why, fourth choice: "τ3 = 0 en I1 = I2 ω3 vastleggen, zodat …" | minor | In the subordinate clause the object $\omega_3$ follows "I2" directly, so the correct choice reads as "I1 = I2 ω3", a false equation. The English separates them with the verb ("keep"). | "ω3 door τ3 = 0 en I1 = I2 vastligt, zodat ook ω′ = ω3 − Ω cos θ vastligt" |
| 2 | 3(a), Step "Controle": "Elk element van $\hat V$ is een zwaartekracht maal een lengte, zoals bij een enkelvoudige slinger, …" | minor | "een zwaartekracht maal een lengte" reads stiffly (decision 24 kept, so only rephrase); and TERMEN's term for "simple pendulum" is "de mathematische slinger" (8.03 Set 3; 8.09 Set 1 uses it with the bracket), with the English bracket at its first use on this page. | "Elk element van $\hat V$ is het product van een zwaartekracht en een lengte, zoals bij een mathematische slinger (simple pendulum), waarvan $V$ gelijk is aan $\frac12mg\ell\theta^2$." |
| 3 | 4(b), Step "Controle": "de stijfheid van een slinger met lengte $a$ en zwaartekracht $mg$" | minor | "een slinger … met zwaartekracht $mg$" is stiff (a pendulum does not "have" a gravity). | "de stijfheid van een slinger met lengte $a$ waarop de zwaartekracht $mg$ werkt" |
| 4 | 3(b), Step "Controle": "een enkelvoudige slinger met lengte $\ell_1$" | minor | As finding 2: TERMEN term. | "een mathematische slinger met lengte $\ell_1$" |
| 5 | 3(c), Step "Controle": "orthogonaal met $\hat T$ als gewicht (weight)" | minor | On a page where "weight" means $mg$ and is "de zwaartekracht" (decision 24), "gewicht (weight)" invites confusion; here it is a weighting, not a term needing a bracket. | "orthogonaal met $\hat T$ als gewichtsmatrix:" |
| 6 | 1(a), mistake note of box p1a-tau1: "De arm ligt langs de symmetrieas …"; bracket now in 1(a) Step "Controle" "de horizontale arm (lever arm)" | minor | The bracket is not at the first use (STIJL §2; Set 3 review, finding 2, counted mistake notes). | "De arm (lever arm) ligt langs de symmetrieas …"; then "de horizontale arm $R\sin\theta$" without bracket |
| 7 | 3(a), mistake note of box p3a-t12: "de kruisterm bevat m2 = m"; bracket now in the 4(a) hint "kruistermen (cross terms)" | minor | Same: the bracket belongs at the first use. | "de kruisterm (cross term) bevat m2 = m, niet m1 + m2"; then "geen kruistermen heeft" without bracket |
| 8 | 2(a), second hint: "De matrix $\hat V$ heeft een eenvoudig patroon: wat doet hij met $(1, 1, 1)$?" | minor | Pronoun gender: the Dutch 8.09 and 18.06 pages refer to "de matrix" with ze/haar. | "wat doet ze met $(1, 1, 1)$?" |
| 9 | Opgave 1, intro: "Een zware symmetrische tol, $I_1 = I_2$, heeft één punt van zijn symmetrieas (symmetry axis) vast." | minor | "heeft … vast" is a calque of "has … fixed". | "Van een zware symmetrische tol, $I_1 = I_2$, ligt één punt van de symmetrieas (symmetry axis) vast." |
| 10 | 1(a), Step "Controle": "zoals de aantekeningen gebruiken. Het krachtmoment … dus het verandert $L_z$ nooit, de impuls $p_\phi$." | minor | "gebruiken" lacks an object; the apposition after "nooit" is awkward. | "waarvan de aantekeningen gebruikmaken. … dus het verandert $L_z$, de impuls $p_\phi$, nooit." |
| 11 | Introduction, second paragraph: "maar het blad stelt haar volledig" | minor | Calque of "states it in full". | "maar het blad geeft haar volledig" |
| 12 | Opgave 3, intro: "Neem de dubbele slinger in een vlak van [Opgavenset 1](…), Opgave 2" | minor | Reads as "in a plane of Problem Set 1". | "Neem de vlakke dubbele slinger van [Opgavenset 1](/courses/8-09/8-09-problem-set-1), Opgave 2" |
| 13 | 4(a) statement "Kies een geschikte set coördinaten"; box label "Een geschikte set coördinaten is:" | minor | "set" is an anglicism here; "stel" is the usual word. | "Kies een geschikt stel coördinaten"; label "Een geschikt stel coördinaten is:" |
| 14 | 4(c) statement: "Wat zijn de eigentrillingen bij kleine trillingen?" | minor | Repetitive; the 8.09 rule is "kleine uitslagen". | "Wat zijn de eigentrillingen bij kleine uitslagen?" |
| 15 | 2(c), Step "Controle": "zoals het moet als ze los van eigentrilling 1 moeten staan. … is elke menging ervan ook een eigentrilling"; 2(d) Controle "de menging van de eigentrillingen 2 en 3" | minor | "moet … moeten" is clumsy; "menging" for a linear mix of modes is unusual ("combinatie"). | "zoals nodig is om los van eigentrilling 1 te staan. … is elke combinatie ervan ook een eigentrilling"; "de combinatie van de eigentrillingen 2 en 3" |
| 16 | 2(a), Step "De genormeerde eigentrillingen": "dus elke twee orthonormale vectoren waarvan de componenten optellen tot nul zijn even goed" | minor | "elke twee" is a calque of "any two"; the long subordinate clause runs into "zijn". | "dus elk ander paar orthonormale vectoren waarvan de componenten optellen tot nul, voldoet even goed" |
| 17 | 3(b), Step "Positief en reëel": "Dus beide $\lambda$ zijn positief" | minor | Written Dutch inverts after "Dus". | "Dus zijn beide $\lambda$ positief en beide $\omega$ reëel" |

Overall: a faithful and careful translation. Every statement asks exactly what its box checks, the physics wording is right throughout (signs, "naar binnen", "dwars op haar lijn", "in de tweede orde"), and the translator's term choices are sound. The findings are wording and bracket placement only; the most useful fixes are the ambiguous correct choice in 1(b) (finding 1) and "mathematische slinger" with its bracket (findings 2 and 4).

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied: fourth choice of p1b-why "ω3 door τ3 = 0 en I1 = I2 vastligt, zodat ook ω′ = ω3 − Ω cos θ vastligt" (order of choices and `answer={3}` unchanged). |
| 2 | Applied: "het product van een zwaartekracht en een lengte, zoals bij een mathematische slinger (simple pendulum), waarvan …". |
| 3 | Applied: "de stijfheid van een slinger met lengte $a$ waarop de zwaartekracht $mg$ werkt". |
| 4 | Applied: "een mathematische slinger met lengte $\ell_1$". |
| 5 | Applied: "orthogonaal met $\hat T$ als gewichtsmatrix:". |
| 6 | Applied: mistake note "De arm (lever arm) ligt langs …"; bracket removed from "de horizontale arm $R\sin\theta$". |
| 7 | Applied: mistake note "de kruisterm (cross term) bevat m2 = m"; bracket removed from the 4(a) hint ("geen kruistermen heeft"). |
| 8 | Applied: "wat doet ze met $(1, 1, 1)$?". |
| 9 | Applied: "Van een zware symmetrische tol, $I_1 = I_2$, ligt één punt van de symmetrieas (symmetry axis) vast." |
| 10 | Applied: "waarvan de aantekeningen gebruikmaken" and "dus het verandert $L_z$, de impuls $p_\phi$, nooit." |
| 11 | Applied: "maar het blad geeft haar volledig". |
| 12 | Applied: "Neem de vlakke dubbele slinger van [Opgavenset 1](…), Opgave 2". |
| 13 | Applied: "Kies een geschikt stel coördinaten"; label "Een geschikt stel coördinaten is:". |
| 14 | Applied: "Wat zijn de eigentrillingen bij kleine uitslagen?". |
| 15 | Applied: "zoals nodig is om los van eigentrilling 1 te staan"; "elke combinatie ervan"; "de combinatie van de eigentrillingen 2 en 3". |
| 16 | Applied: "dus elk ander paar orthonormale vectoren waarvan de componenten optellen tot nul, voldoet even goed;". |
| 17 | Applied: "Dus zijn beide $\lambda$ positief en beide $\omega$ reëel". |
| Orchestrator changes | Kept: labels "$\omega'$ blijft constant omdat:" and "Met verticale veren, $\theta_0 = 0$:", Step title "De vergelijking voor $\theta$", translatedFrom "475663fe9d25". |

Every statement still asks what its answer box checks; no attribute, expr, value or choice order was changed; inline maths and Formula tex still identical to the English (445 spans). Control-character grep: nothing.

parity.py: OK. spotcheck.py: three hits, as in the review: "(onze keuze)" and "(onze getallen)" are not term brackets, and "terugdrijvende kracht (restoring force)" is at the first prose use (the earlier use is a 4(c) choice). status: draft.
