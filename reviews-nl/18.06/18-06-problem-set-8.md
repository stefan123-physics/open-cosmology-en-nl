Reviewer: Opus. Pair: content/year-2/18.06/18-06-problem-set-8.mdx / content-nl/year-2/18.06/18-06-problem-set-8.mdx.

I first checked, part by part, that every Dutch statement still asks exactly what its answer box checks: 1(a) the larger and smaller eigenvalue, 1(b) c₂ and u₂(t) (eigenvectors with first components 1), 1(c) the time of the maximum and the largest value, 2(a) the number below which a gives stability, 2(b) the larger eigenvalue as a formula in a, 2(c) the real part, the positive imaginary part and the choice about the solutions, 2(d) the choice for B, 3(a) the (1, 2) entry of e^{At}, 3(c) the (1, 1) entry at t = 0,5, 3(d) the choice for the exponential series and the upper limit of t for the geometric series, 4(a) c₁₁ and c₁₃, 4(b) the largest eigenvalue of C, 4(c) y''(0), 5(a) the other eigenvalue and the choice of eigenvector, 5(b) the people in P in the steady state, 5(c) the people in P in year k, 5(d) the first year below 610, 6(b) the larger and smaller of the other two eigenvalues, 6(c) the members of the second and third club, 6(d) the choice about uₖ, 7(a) x₃ and x₄, 7(b) b₁ and b₃. Every value, tolerance, expr, vars and choices/answer pair is unchanged; the seven listed mistakes keep their expressions, and their notes say the same in Dutch, with Dutch decimals in prose ("0,7 is een element van A", "het spoor 1,5"). The show-it steps (1(d), 2(d) second half, 3(b), 4(b) first half, 5(b) first half, 6(a), 7(a) first half) keep their "geen vak" notes. Then I read the How-to-answer text, the lesson summary, all hints, solutions, Steps and the two Plot captions for language.

Terms follow the term extract and the earlier 18.06 and 18.03 pages: "de zuivere exponentiële oplossing", "de algemene oplossing (general solution)", "het reële deel (real part)", "de stationaire toestand (steady state)", "exploderen (blow up)" as in the lesson of college 23, "het spoor (trace)", "de matrixexponentiaal (matrix exponential)", "de meetkundige reeks (geometric series)", "de karakteristieke veelterm (characteristic polynomial)", "het stationaire punt (stationary point)" (decision 19), "de abc-formule (quadratic formula)", "het complex geconjugeerde paar (conjugate pair)", "de faculteiten (factorials)", "de blokgolf (square wave)" as in 18.03, "uitsterven" for decay as in 18.03 Problem Sets 7 and 8. Free-standing `\text{}` words are translated ("en", "mensen in P", "tweede component van"); `\operatorname{trace}` stays as decided. Pronouns: "de matrixexponentiaal ... zijn reeks / hij", "de oplossing ... haar afgeleide", "de vergelijking ... schrijf haar", "de blokgolf ... haar reeks". No em dashes.

parity.py: inline maths differs only in the title and labels the English just changed (finding 1). spotcheck.py: four pronoun hits, all correct ("de determinant ... beide eigenwaarden", "de reeks", "de som", "de vergelijking": no wrong pronoun follows); plain maths in the Exercise title, three labels and the caption (finding 1); "Mensen in P in de stationaire toestand:" and "Mensen in P in jaar $k$:" have the region name P as plain text, as the English labels do (a name, not maths: no finding).

Translator's questions:
- 6(d) label "Als $k$ groeit, dan geldt voor $u_k$:" with choices "het gaat naar …": the label works, and "(0,5; 0,5)" is the right Dutch notation in a plain-text choice (STIJL §4). But the choices use "het" for uₖ while the solution says "Hij springt voorgoed heen en weer"; a vector is "hij" (finding 9).
- "(orthonormal bases, Fourier series; college 24)": accepted. Both terms are glossed in their order, with the lecture after the semicolon, as the orchestrator rule allows; it reads clearly.
- New terms: "de regio" for region (a population area) is natural Dutch and fine; "het stationaire punt" follows decision 19.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Exercise title, Formula labels and the Plot caption of 7(b) | minor | The English now has its maths in dollars; the Dutch still has the old plain forms: Exercise title "du/dt = Au oplossen", labels "Eigenwaarden van A", "S en haar inverse", "De exponentiaal van A", "Bevolking in jaar k", and in the caption of 7(b) "b₁ sin x + b₃ sin 3x (gestreept)". | `title="$\frac{du}{dt} = Au$ oplossen"`, "Eigenwaarden van $A$", "$S$ en haar inverse", "De exponentiaal van $A$", "Bevolking in jaar $k$", caption "…, $b_1 \sin x + b_3 \sin 3x$ (gestreept), …" |
| 2 | Wat je nodig hebt, Differentiaalvergelijkingen: "met eigenvector (eigenvector) $x_i$" | minor | Bracket with the same word as the Dutch (STIJL §2); the earlier 18.06 pages have none. | "met eigenvector $x_i$" |
| 3 | Wat je nodig hebt: "één eigenwaarde $0$ met de andere met negatief reëel deel" | minor | "met ... met" in a row reads badly. | "één eigenwaarde $0$ en de andere met negatief reëel deel" |
| 4 | Wat je nodig hebt: "is hij opgebouwd uit $S$ en de diagonale $\Lambda$" | minor | "de diagonale $\Lambda$" leaves the noun out. | "is hij opgebouwd uit $S$ en de diagonaalmatrix $\Lambda$" |
| 5 | 1(d) Hint and 5(b) Hint: "Waartoe telt elke kolom van $A$ op?" | minor | "Waartoe" is unidiomatic here. | "Waar telt elke kolom van $A$ toe op?" |
| 6 | 3(b) statement: "Controleer daarna beide aan je matrix uit onderdeel (a)"; Step title "Aan de matrix" | minor | "aan" is a calque of "on"; Dutch checks "met" or "bij" a matrix. | "Controleer daarna beide met je matrix uit onderdeel (a)"; Step "Met de matrix" |
| 7 | 2(b) De abc-formule: "De grootste neemt het plusteken." | minor | Calque of "takes the plus sign". | "De grootste hoort bij het plusteken." |
| 8 | 5(b) idea: "Kolommen die optellen tot 1 houden het totaal behouden" | minor | "houden ... behouden" doubles the verb. | "Kolommen die optellen tot 1 behouden het totaal" |
| 9 | 6(d) choices: "het gaat naar de stationaire toestand (0,5; 0,5)", "het blijft op (1, 0)", "het springt heen en weer", "het sterft uit tot (0, 0)" | minor | uₖ is a vector ("hij"), as the solution says ("Hij springt voorgoed heen en weer"); "het" does not refer to it. | "hij gaat naar de stationaire toestand (0,5; 0,5)", "hij blijft op (1, 0)", "hij springt heen en weer", "hij sterft uit tot (0, 0)" |
| 10 | 2(c) and 2(d) choices "draait rond op een vaste grootte"; 2(d) Step "ze draaien rond op een vaste grootte" | minor | "op een vaste grootte" is a calque of "at a fixed size". | "draait rond met een vaste grootte"; "ze draaien rond met een vaste grootte" |
| 11 | Opgave 6, statement: "Leden verhuizen elk jaar tussen drie clubs" | minor | "verhuizen" is moving house; members change clubs. | "Leden stappen elk jaar over tussen drie clubs volgens de Markovmatrix" |
| 12 | Opgave 5, statement: "Bij het begin (jaar 0)" | minor | The Dutch idiom is "aan het begin". | "Aan het begin (jaar 0)" |

Overall: an accurate translation with no meaning, maths or number errors; every statement asks what its box checks, and all values, choices and listed mistakes are unchanged. The findings are the title, four labels and a caption to mirror the English change, one same-word bracket, the pronoun in the 6(d) choices, and wording points.

## Resolution (2026-12-04, by the translator)

1. Applied: Exercise title "$\frac{du}{dt} = Au$ oplossen", labels "Eigenwaarden van $A$", "$S$ en haar inverse", "De exponentiaal van $A$", "Bevolking in jaar $k$", and in the 7(b) caption "$b_1 \sin x + b_3 \sin 3x$ (gestreept)". "P", the region name in two labels, stays plain (orchestrator).
2. Applied: same-word bracket "(eigenvector)" removed.
3. Applied: "één eigenwaarde $0$ en de andere met negatief reëel deel".
4. Applied: "de diagonaalmatrix $\Lambda$".
5. Applied in both hints: "Waar telt elke kolom van $A$ toe op?".
6. Applied: "met je matrix" and Step "Met de matrix".
7. Applied: "hoort bij het plusteken".
8. Applied: "behouden het totaal".
9. Applied: "hij gaat / blijft / springt / sterft ...".
10. Applied in both sets of choices and in the 2(d) Step: "met een vaste grootte".
11. Applied: "Leden stappen elk jaar over tussen drie clubs".
12. Applied: "Aan het begin (jaar 0)".

translatedFrom refreshed (0b979eaf2e64). parity.py: OK. spotcheck.py: four pronoun hits, all correct (as the review found), and "P" in two labels (a region name, left plain). status: draft.
