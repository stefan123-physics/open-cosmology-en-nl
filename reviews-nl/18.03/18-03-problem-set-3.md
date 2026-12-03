Reviewer: Claude Opus 5.5. Pair: content/year-2/18.03/18-03-problem-set-3.mdx / content-nl/year-2/18.03/18-03-problem-set-3.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 8(b) asks for the merging value of $a$ "in kilo-oryx per jaar", the larger equilibrium as a formula, and the kind of the single equilibrium (choices in English order, `answer={2}` is "semistabiel"). 8(c) asks for both populations "in dieren"; 8(d) keeps the start $y = 0.1$ "onder de kritieke populatie" with the four choices in order. 8(e) "$a =$". 9(a) $y_0$ and $\dot u$; 9(b) "Neem voor de willekeurige constante $c = 1$"; 9(c) the two excesses as multiples of $b$; 9(d) the four choices in order. 11(a) the polynomial in the form $ms^2 + bs + k$ and the two roots ("het dichtst bij nul" / "de andere"); 11(b) $c_1$, $c_2$ with `x0`, `v0`; 11(c) "Met $x_0 = 1$" for each exponential; 11(d) the boundary value, the number for $x_0 = 0.25$ and the direction choice; 12(a) the critical $b$ and the solution with $x(0) = 1$, $\dot x(0) = 0$; 12(b) real part $-\alpha$ and positive imaginary part; 12(c) the solution, the spacing "in dezelfde tijdseenheden als de deurvergelijking", the pseudo-period and the rate choice. All listed-mistake hints say the same as in English. Prose numbers are Dutch ("187,5"); decimals inside `$…$` are left to the build step (STIJL §3). No em dashes. parity.py: OK.

The points I was asked to judge:
- "het jachttempo (hunting rate)": good; it follows the run decision "tempo" for a rate (as "het relatieve uitstroomtempo") and avoids a bare "snelheid".
- "het afschot (harvest)": good; "afschot" is the usual Dutch word for the number of animals shot in game management, and it fits a hunting story better than the lesson's "oogst". The link to the lesson is kept where it matters: 8(a) says "de logistische vergelijking met constante oogst (constant harvesting) van de les", the lesson's own term.
- "de draagkracht (carrying capacity)": good; it is the standard Dutch ecological term. The autonomous-equations lesson (English and Dutch) never names the carrying capacity; it only says the solutions approach "a/b", so there is no conflict. TERMEN.md has "draagkracht" only as an alternative for "lift"; add a row for carrying capacity.
- "de vervalconstante (decay rate)": acceptable; it matches 18.03 Problem Set 2 ("vervalconstanten (decay constants)") and the number $\tfrac12$ per jaar is indeed a constant. But see finding 6: 9(b) calls the same number "de groeisnelheid" and "de factor".
- "de bergparabool": a school-book word (havo/vwo), and the only use in content-nl; the reviewed lesson autonomous-equations and TERMEN.md use "met de opening naar beneden" (finding 3).
- "de overdemping" / "de kritische demping": correct Dutch nouns for the cases the lessons call "overgedempt" / "kritisch gedempt"; the page uses the adjective forms too ("het overgedempte (overdamped) geval"), so it stays consistent. "overdemping" has its bracket; "kritische demping" has none (finding 9).
- Dutch decimals in plain-text choices and mistake hints ("ẋ₀ < −0,625", "c₂/c₁ = −0,6", "√19/4 = 1,09"): fine. The choice box checks an index (`answer={0}` is still "ẋ₀ < −0,625"), and the hints are display text only, so nothing a box checks changed; they match the labels' $0.25$, which the build shows as 0,25.
- Bracket placement for spring/dashpot: good. "het model van veer, massa en demper (spring–mass–dashpot)" brackets the whole phrase at its first use, "de gedempte veer (damped spring)" sits at its first use in the intro, and "Een goede demper (damper)" in Problem 11 is useful because the English uses a different word there.
- Spot check: one hit, the Step title "De waarde van b", which mirrors the English "The value of b" (note at the end).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 8(b): "heeft de vergelijking twee evenwichten (kritieke punten (critical points)), precies één, en geen?" | minor | A term bracket inside an aside bracket (as 18.03 Set 1 review, finding 1). | "Voor welke waarden van $a$ heeft de vergelijking twee evenwichten, ofwel kritieke punten (critical points), precies één, of geen?" |
| 2 | 8(b) second hint: "haar discriminant (discriminant)" | minor | Bracket repeats the identical word (run decision: no bracket when Dutch and English are the same). | "het teken van haar discriminant" |
| 3 | 8(b) Uitwerking, Stabiliteit: "is een bergparabool" | minor | School jargon; the lesson and TERMEN.md use "met de opening naar beneden". | "is een parabool met de opening naar beneden" |
| 4 | 8(e) Uitwerking, Controleer: "Dit is een parabool die naar links opent" | minor | TERMEN.md: never "die naar … opent". | "Dit is een parabool met de opening naar links, met haar top bij …" |
| 5 | 8(a) Uitwerking: "de letter $a$ is in deze opgave de jacht" | minor | $a$ is the hunting rate, not the hunting. | "de letter $a$ staat in deze opgave voor het jachttempo" |
| 6 | 9(b) first mistake hint "Het teken van de groeisnelheid"; third hint "De factor in de vergelijking is een half"; Uitwerking "De factor is het getal $-\tfrac12 = f'(y_0)$" and "is de factor de afgeleide van het rechterlid daar" | minor | English "rate" becomes "groeisnelheid" once and "factor" three times. "Factor" clashes with 9(c), where "dezelfde factor" is $e^{-1/2}$ per year, so the reader meets two different numbers under one name; and 9(c) then calls the same $\tfrac12$ "vervalconstante". | "Het teken van de groeiconstante"; "De groeiconstante in de vergelijking is een half"; "De groeiconstante is het getal $-\tfrac12 = f'(y_0)$"; "is de groeiconstante de afgeleide van het rechterlid daar" |
| 7 | 9(c) Uitwerking, Controleer: "en elk jaar vermenigvuldigt het met dezelfde factor" | minor | Intransitive "vermenigvuldigen" reads as "multiplies itself". | "en elk jaar wordt het met dezelfde factor $e^{-1/2} = 0.6065$ vermenigvuldigd" |
| 8 | 11(d) label "de beginsnelheden met een doorgang en die zonder doorgang"; second mistake hint "Er is dus geen doorgang." | minor | "doorgang" means a passage or doorway, confusing in a problem about a door; the English means a zero crossing. | "de beginsnelheden met een nuldoorgang en die zonder nuldoorgang"; "Er is dus geen nuldoorgang." |
| 9 | Problem 12 (title, label "De kritische dempingsconstante $b =$", Formula label "bij kritische demping") | minor | "kritische demping" never gets its English bracket. | label "De kritische dempingsconstante (critical damping constant) $b =$", or in the exercise intro "… maar verlaag nu de dempingsconstante (damping constant) $b$, tot kritische demping (critical damping) en verder." |
| 10 | 12(a) first hint: "Een kwadratische veelterm heeft een dubbele wortel (double root) als zijn discriminant nul is." | minor | Pronoun gender: de veelterm takes "haar". | "… als haar discriminant nul is." |
| 11 | 12(a) Uitwerking: "is de wortel $s = -b$ twee keer als $b^2 = \tfrac54$" | minor | Calque of "the root is … twice". | "is $s = -b$ een dubbele wortel als $b^2 = \tfrac54$" |
| 12 | 11(a) Uitwerking: "wordt de vergelijking $m\ddot x + b\dot x + kx = 0$ gelijk aan $(ms^2 + bs + k)\,e^{st} = 0$" | minor | "een vergelijking wordt gelijk aan een vergelijking" is clumsy. | "gaat de vergelijking $m\ddot x + b\dot x + kx = 0$ over in $(ms^2 + bs + k)\,e^{st} = 0$" |
| 13 | 12(c) Uitwerking, Het idee: "die liggen op gelijke afstanden van een halve periode" | minor | Clumsy; "afstanden van" reads as "distances from". | "en die liggen steeds een halve periode uit elkaar" |
| 14 | 11(d): "Leg de beginstand vast op $x(0) = x_0$" | minor | First use of the term, no bracket. | "Leg de beginstand (initial position) vast op $x(0) = x_0$" |

Overall: a faithful, careful translation with no meaning, maths or number errors. Every statement, label, choice and mistake hint asks and says what its English counterpart does, and the hunting vocabulary (jachttempo, afschot, draagkracht) is well chosen. The findings are style and terms: a nested bracket, "bergparabool" and "die naar links opent" against the site's parabola wording, "factor" for a rate in 9(b) that clashes with the factor of 9(c), "doorgang" for a zero crossing in a door problem, a missing bracket for "kritische demping" and one pronoun gender.

Terms for TERMEN.md: carrying capacity = de draagkracht; hunting rate = het jachttempo; harvest (hunting) = het afschot; excess (over equilibrium) = het overschot; zero crossing = de nuldoorgang; cross-hairs = het dradenkruis.

Note on the English page (maths as plain text, not a finding on the Dutch): Step title "The value of b"; mistake hints with plain-text maths (for example "(1 ± √(1 − 4a))/2", "c₂/c₁ = −0.6", "−e^(2t) is at most −1 for t ≥ 0", "√19/4 = 1.09") and the choices "ẋ₀ < −0.625" etc. The Dutch mirrors them.

## Resolution (2026-12-03, by the translator)

- 1: applied: "heeft de vergelijking twee evenwichten, ofwel kritieke punten (critical points), precies één, of geen?"
- 2: applied (bracket removed after "discriminant").
- 3: applied: "is een parabool met de opening naar beneden" (orchestrator decision: never "bergparabool").
- 4: applied: "Dit is een parabool met de opening naar links".
- 5: applied: "de letter $a$ staat in deze opgave voor het jachttempo".
- 6: applied (orchestrator decision "de groeiconstante"): the first and third mistake hints of 9(b) and both sentences of its Controleer step. "dezelfde factor" in 9(c) and "vervalconstante" stay.
- 7: applied: "wordt het met dezelfde factor $e^{-1/2} = 0.6065$ vermenigvuldigd".
- 8: applied (orchestrator decision "de nuldoorgang"): the 11(d) label and the second mistake hint. No bracket, because the English says only "a crossing".
- 9: applied with the first suggestion: label "De kritische dempingsconstante (critical damping constant) $b =$". The second suggestion would add words that the English does not have.
- 10: applied: "als haar discriminant nul is".
- 11: applied: "is $s = -b$ een dubbele wortel als $b^2 = \tfrac54$".
- 12: applied: "gaat de vergelijking … over in …".
- 13: applied: "en die liggen steeds een halve periode uit elkaar".
- 14: applied: "Leg de beginstand (initial position) vast op $x(0) = x_0$".

Nothing an answer box checks was changed, and the English page was not changed. "de draagkracht", "het jachttempo" and "het afschot" stay (orchestrator decision).

parity.py: OK. spotcheck.py: one hit, the Step title "De waarde van b", which mirrors the plain-text maths of the English "The value of b". status: draft.
