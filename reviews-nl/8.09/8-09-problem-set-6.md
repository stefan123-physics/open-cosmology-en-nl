Reviewer: Opus. Pair: content/year-4/8.09/8-09-problem-set-6.mdx / content-nl/year-4/8.09/8-09-problem-set-6.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) asks for $(\partial W_r/\partial r)^2$ with $W = \alpha_\theta\theta + W_r(r)$, typed with `m`, `E`, `k`, `e`, `B`, `r`, `al`; 1(b) for $\dot\theta$ ("de hoeksnelheid $\dot\theta$ waarmee de richting van het deeltje vanuit het centrum draait", sign kept by asking for $\dot\theta$ itself), the angular frequency of the radial oscillation, and the shape of the path (choices in English order, `answer={2}` is still the rosette). 2(a) asks for $S(x, \alpha, t)$ with the same choice of $\alpha$ and of the additive constant; 2(b) for $x(t)$. 3(a) for $J(E)$; 3(b) for $\tau(E)$. 4(a) for $\partial W/\partial x$ for motion towards larger $x$; 4(b) the conditions (choices unchanged, `answer={0}`); 4(c) $J(E)$ and $\nu$ "in cycli per tijdseenheid"; 4(d) $\nu_0$ in cycles per unit time. 5(a) $H(J_1, J_2, J_3)$; 5(b) $J(x, p)$ of one direction; 5(c) $w_a$, $w_b$, $w_c$ and the two choice boxes (order kept, `answer={3}` "$w_c$", `answer={1}` "$w_b$ en $w_c$"). Every mistake note says what the English says. Prose numbers and points are fine; maths keeps the point. The only stand-alone `\text{}` words ("een constante", "en") are Dutch. No em dashes.

spotcheck.py: one hit, "after 'de grafiek' ... sommige keuzes" (introduction): no pronoun refers to "de grafiek" there ("waar ze staan" refers to "keuzes"). No finding.

The translator's choices:
- "het kanonieke impulsmoment (canonical angular momentum)": right (TERMEN "de kanonieke impuls" + "het impulsmoment").
- "de cyclotronfrequentie (cyclotron frequency)": TERMEN term; its bracket is at the first use from the top (the mistake note of p1b-rate). Right.
- "de rozet (rosette)": TERMEN term (orbits-and-epicycles), but the bracket comes one use late (finding 3).
- "een afstand met teken": right; "met teken" is the wording of earlier Dutch pages (18.02 Set 4, High School sets).
- "de put (well) / de berg (hill)": both natural; "put" matches TERMEN's "de potentiaalput". Fine.
- "de cosecans": the Dutch name, as on Dutch 18.01; no bracket because it stands in a bracketed aside (binding rule). Fine.
- "de werking-hoekmethode": consistent with "werking-hoekvariabelen"; fine without its own bracket.
- "de polaire werking" / labels "Polaire werking", "Polaire werking uitgerekend": understandable, but the Dutch Kepler lesson (action-angle-variables-kepler) labels the same equations "Werking van de poolhoek" and "Werking van de poolhoek, uitgerekend" (finding 2).
- "de optelconstante": not an established term; "de additieve constante" is (TERMEN "additive: additief") (finding 4).
- "tempo" for a rate of turning: "in een constant tempo draait" follows TERMEN and the Dutch action-angle lessons ("toeneemt in het tempo $\nu_i$"); fine. The plural noun forms ("Hun tempo's", "de tempo's van de nieuwe hoeken", "verhouding van de tempo's") read awkwardly, and "groeit met $\nu_i$" reads as an amount (finding 6).
- "trillingstijd" for "period" in Problem 3, 4(c) and the summary: see finding 1 (TERMEN: "de periode" for a general periodic motion; the Dutch action-angle lesson calls $\tau = dJ/dE$ "de periode (period)"). "De trillingstijd van een harmonische oscillator" in 5(a) is a pure oscillation and can stay.
- Missing brackets for "rotatie" (4(b), "(of een rotatie, die deze potentiaal niet kan geven)") and "centrifugaalkracht" (1(b) Controle, "(de magnetische kracht min de centrifugaalkracht)"): both only uses are inside bracketed asides, where the binding 8.09 rule forbids an English-term bracket. No finding.
- "libratie (libration)", "ontaarding (degeneracy)", "corioliskracht (Coriolis force)" (lower case as in TERMEN and the 8.09 lesson), "Lorentzkracht", "faseruimte", "genererende functie van type 2", "de toets", "trillingsfrequentie", "bodemwaarde" for "floor": all fine.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary "De trillingstijd (period) van een deeltje in de potentiaal $F|x|$"; Opgave 3 statement "de trillingstijd van de beweging"; 3(b) statement, Step title "De trillingstijd", label "Opgave 3(b): de trillingstijd in de $|x|$-potentiaal", "dus de trillingstijd is $\tau = 1/\nu$", mistake notes "een halve trillingstijd", "een kwart van de trillingstijd", Controle "groeit de trillingstijd met de energie"; 4(c) Controle "dezelfde trillingstijd" | minor | TERMEN (2026-12-05): "de periode" for a general periodic motion, "trillingstijd" only for a pure oscillation; the Dutch action-angle-variables lesson, which this set practises, calls $\tau = 1/\nu = dJ/dE$ "de periode (period)". The motion in $F|x|$ and csc² is not harmonic. | "De periode (period) van een deeltje ..."; "de periode van de beweging"; "De periode"; "Opgave 3(b): de periode in de $|x|$-potentiaal"; "een halve periode"; "een kwart van de periode"; "groeit de periode met de energie"; "dezelfde periode". Keep "de trillingstijd van een harmonische oscillator" in 5(a). |
| 2 | 4(c) statement "voor de polaire werking van het Keplerprobleem"; Solution "herken de integraal van de polaire werking"; labels "Polaire werking", "Polaire werking uitgerekend" | minor | The Dutch Kepler lesson names $J_\theta$ "de werking van de poolhoek" (same equations (4.202), (4.207)); keep the set consistent with it. | "voor de werking van de poolhoek van het Keplerprobleem"; "herken de integraal van de werking van de poolhoek"; labels "Werking van de poolhoek", "Werking van de poolhoek, uitgerekend" |
| 3 | 1(b), choice of p1b-path "een rozet: heen-en-weergaande bewegingen ..."; bracket now in Step "De beweging": "een rozet (rosette) van lussen" | minor | The English-term bracket is not at the first use from the top (the choice comes first, as the cyclotron bracket already sits in the earlier mistake note). | Choice: "een rozet (rosette): heen-en-weergaande bewegingen door het centrum langs een draaiende lijn"; then "een rozet van lussen door het centrum" |
| 4 | Introduction "de optelconstante van $S$ in Opgave 2"; 2(a) "leg de optelconstante van $S$ zo vast" | minor | "optelconstante" is not an established term. | "de additieve constante van $S$" (both places) |
| 5 | 5(c), mistake notes of p5c-wa and p5c-wc: "$w_a$ moet met hen haakje nul hebben", "$w_c$ moet met hen haakje nul hebben" | minor | "hen" is only for persons. | "$w_a$ moet met die twee haakje nul hebben"; "$w_c$ moet met die twee haakje nul hebben" |
| 6 | 5(c) Step "Hun tempo's": "Elke $w_i$ groeit met $\nu_i$"; label "Opgave 5(c): de tempo's van de nieuwe hoeken"; Step "Ontaarding": "$w_a$ groeit nog steeds met $\nu_3$"; 1(b) caption "met onze eigen verhouding van de tempo's" | minor | "groeit met $\nu_i$" reads as an amount (rate vs amount); the plural "tempo's" is clumsy in a title and label. The lessons say "toeneemt in het tempo $\nu_i$". | "Elke $w_i$ neemt toe in het tempo $\nu_i$"; "$w_a$ neemt nog steeds toe in het tempo $\nu_3$"; Step title "Hoe snel ze toenemen"; label "Opgave 5(c): hoe snel de nieuwe hoeken toenemen"; caption "met een eigen gekozen verhouding, $eB/(2m) = 0.15\,\Omega$ en $eB > 0$, ..." |
| 7 | 4(a), Step "Controle": "$\partial W/\partial x$ is de impuls, ... Ze is alleen reëel waar $E \ge V$" | minor | Pronoun gender: de impuls is "hij". | "Hij is alleen reëel waar $E \ge V$" |
| 8 | 5(b) statement: "(Dit volgt ook uit het feit dat $W$, dat de hoekvariabelen bepaalt, een genererende functie ... is.)" | minor | $W$ is de karakteristieke functie: "die". | "dat $W$, die de hoekvariabelen bepaalt, een genererende functie (generating function) van type 2 is" |
| 9 | 4(c) Solution "Het idee": "keer om om $E(J)$ te krijgen" | minor | "om om" stumbles. | "keer de betrekking om, zodat je $E(J)$ krijgt, en differentieer" |
| 10 | 4(d) Solution "Het idee": "Het resultaat van (c) moet daartoe terugvallen als $E \to a$" | minor | "terugvallen tot" is a calque of "reduce to". | "Het resultaat van (c) moet daarin overgaan als $E \to a$" |
| 11 | 5(b) Solution "Het idee": "bereken hun haakjes naar het kanonieke paar $(x, p)$" | minor | "naar" is for derivatives; a Poisson bracket is taken "ten opzichte van" a canonical pair. | "bereken hun haakjes ten opzichte van het kanonieke paar $(x, p)$" |

Note for the orchestrator (English page): no maths as plain text in Formula labels, Step/Exercise titles, Answer labels or the caption, apart from "csc²" (orchestrator decision, not reported).

Overall: a faithful, careful translation; every statement asks what its box checks, the choices keep their order and right answers, and the physics wording (signs of $\dot\theta$, "de helft van de cyclotronfrequentie", "afstotende wand", "een aantrekking die onbegrensd groeit") is right. The findings are terms (period, the polar action, a late rosette bracket, the additive constant) and wording.

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "de periode" for $\tau$ in the summary ("De periode (period)"), the Opgave 3 statement, 3(b) statement, Step title, label, "Het idee", both mistake notes, the 3(b) Controle and the 4(c) Controle. "de trillingstijd van een harmonische oscillator" in 5(a) kept (binding rule). |
| 2 | Applied: "de werking van de poolhoek" in the 4(c) statement and "Het idee"; labels "Werking van de poolhoek" and "Werking van de poolhoek, uitgerekend". |
| 3 | Applied: bracket moved to the p1b-path choice "een rozet (rosette): …"; the Step now reads "een rozet van lussen". |
| 4 | Applied: "de additieve constante van $S$" in both places. |
| 5 | Applied: "met die twee haakje nul hebben" in both mistake notes. |
| 6 | Applied: "neemt toe in het tempo $\nu_i$" / "$\nu_3$"; Step title "Hoe snel ze toenemen"; label "Opgave 5(c): hoe snel de nieuwe hoeken toenemen"; caption "met een eigen gekozen verhouding, …". |
| 7 | Applied: "Hij is alleen reëel waar $E \ge V$". |
| 8 | Applied: "dat $W$, die de hoekvariabelen bepaalt, …". |
| 9 | Applied: "keer de betrekking om, zodat je $E(J)$ krijgt, en differentieer". |
| 10 | Applied: "moet daarin overgaan als $E \to a$". |
| 11 | Applied: "ten opzichte van het kanonieke paar $(x, p)$". |

parity.py: OK. spotcheck.py: 1 hit, not real ("waar ze staan" refers to "keuzes", as the review notes). Control characters: none. status: draft.
