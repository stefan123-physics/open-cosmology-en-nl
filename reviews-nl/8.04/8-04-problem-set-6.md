Reviewer: Opus. Pair: content/year-2/8.04/8-04-problem-set-6.mdx / content-nl/year-2/8.04/8-04-problem-set-6.mdx.

**Statements against their answer boxes.** I checked these part by part, and every Dutch statement still asks what its box checks. A script comparison of every `id`, `value`, `unit`, `tolerance`, `expr`, `calc`, `answer`, `vars` and every listed-mistake `expr` found them identical to the English; choice order is unchanged.
- 1(a): "Is $\Psi$ een energie-eigentoestand? Bepaal $\Psi(x, t)$"; `answer={0}` still "Nee: ze is een som van twee eigentoestanden met verschillende energieën". 1(b): the three probabilities "als decimaal getal", labels "Kans op …" in the same order. 1(c): $\langle x\rangle$ "alleen $a$, $\omega$ en $t$". 1(d): $\langle p\rangle$ "alleen met $\hbar$, $a$, $\omega$ en $t$ (zonder $m$)".
- 2(a), 2(b): show-parts, no box. 2(c): "Bereken hun $W$" (box `W =`), plus which step "niet opgaat". 2(d): `answer={0}` still "De stap over een nulpunt heen …".
- 3(a): $E_{n_x, n_y}$ and $N$ with $N > 0$. 3(b): symmetry choice `answer={0}` (swap of x and y, reflection in a diagonal); "hoeveel verschillende toestanden hebben $n_x^2 + n_y^2 = 50$" and "de volgende waarde … boven 50 waarbij een toevallige ontaarding optreedt", matching the two boxes. 3(c): show-part.
- 4(a): "met rechts alleen $\xi$: typ dat rechterlid", box `\eta\cot\eta =`. 4(b): number of states and $E_1/V_0$, $E_2/V_0$ "in minstens 4 significante cijfers"; labels keep "(4 significante cijfers)".
- 5(a): ground-state $e$ of the quartic potential, $C$ "uitgedrukt in $z_0$" with "(Het vak voor $C$ is onze toevoeging)", $E_3/V_0$ and $E_4/V_0$. 5(b): $E/V_0$ of the state with 8 knopen, $A_L/A_R$ read off ("accepteert waarden binnen 0,5%") and predicted.
- 6(a): lowest energy "in eV". 6(b): the sum "in eV" and the stability question; `answer={0}` still "Nee: zijn totale energie ligt boven …".

**Typing examples and notation.** The only typing examples are `a/2 + a*cos(w*t)/pi^2` and `cosh(xi)/sinh(xi)`, with no decimals; the symbol list (`hbar`, `w`, `xi`, `z0`, `Lx`, `Ly`, `nx`, `ny`) is unchanged. Numbers in prose are in Dutch notation ("0,65", "2,65 eV", "7,67 eV", "3,66 eV", "11,33 eV", "0,5%", "2,2"); numbers inside maths keep the point. Free-standing `\text{}` words translated: `\text{constante}`, `\text{elders}`; `E_\text{total}` is a subscript label and stays, as it should. The orchestrator's dollar-maths in the nine labels and Step titles matches the English ("De golffunctie op tijdstip $t$", "Verwachtingswaarde van $x$ in de superpositie", "De afgeleide van $W$", "$W$ is nul", "Bereken $W$", "$W$ voor de cosinus en de sinus", "Verwachtingswaarde van $x$/$p$ op tijdstip $t$").

**Terms.** As the term extract, earlier 8.04 sets and 8.05: "de oneindig / eindig diepe rechthoekige put", "ontaard / de ontaarding", "de wronskiaan (Wronskian)" (TERMEN, ze/haar, consistently "zoals onderdeel (a) zegt dat ze moet zijn"), "de zwevingsfrequentie" (from "de zwevingen"), "de wortel uit het gemiddelde kwadraat van de impuls (root-mean-square momentum)" (TERMEN, microcanonical-ensemble row), "de afnameconstante (decay constant)" (as square-wells), "de trede" (TERMEN, never "stap"), "de vierdemachtspotentiaal (quartic potential)" (8.05), "het zuivere getal" (8.04 Set 1 and 4), "de halve slag / de kwartslagen" (TERMEN), "de Bohrstraal (Bohr radius)", "de benadering van Born en Oppenheimer", "de bindingsenergie", "de afstoting".

The translator's questions:
- Problem 6, "H₂⁺ (two protons, one electron)" made its own sentence "Het waterstofmolecuulion (hydrogen molecular ion) H₂⁺ bestaat uit twee protonen en één elektron.": accepted. It keeps the bracketed content and lets the term bracket stand outside an aside; the next sentence "Om het na te bootsen, zet je …" keeps the instruction. "het waterstofmolecuulion" and "het modelion" are good Dutch compounds.
- "het niet-ontaard zijn (non-degeneracy)" in the introduction and "ontaard (degenerate)" in Problem 2: two English words, so two brackets is right; they are one term family (decision 15). "het niet-ontaard zijn" is acceptable; "het ontbreken van ontaarding" would read a little more smoothly but is not required.
- "gaat niet op" for a failing proof step (2(c), 2(d), and the choice "Alle stappen gaan op"): accepted. The note's "voldoet niet" fits a value or a function that fails a test; for a step of a proof "gaat niet op" is the natural Dutch. Suggest adding it to the term list.
- "de opwarmoefening" (warm-up): accepted.
- "Teken de golffunctie" for "Plot the wavefunction": accepted.

Spot-check script, four hits:
- "bracket 'impuls (momentum)' is not at the first use (line ~204)": the earlier use is in a listed-mistake note ("De kruisterm geeft een impuls die oscilleert"), where no bracket is allowed; it correctly moves to "De impuls (momentum)" in the solution. Accepted.
- "bracket 'hellingen (slopes)' is not at the first use (line ~280)": the earlier use is inside a bracketed aside ("(Bij een deltafunctie springen de hellingen …)"); the bracket correctly moves to 2(b). Accepted.
- "bracket 'niet nul (anders zou …)'": a false positive (an ordinary bracket, not a term bracket).
- Line 43 "de som … geef elk zijn eigen fase" and line 412 "de vergelijking … waar": false positives ("elk" refers to "eigentoestand", masculine; "waar" starts a new clause).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 2(b), Step "Over een nulpunt heen": "een oplossing van een tweede-ordevergelijking" | minor | TERMEN fixes "de tweedeordevergelijking" without a hyphen. | "een oplossing van een tweedeordevergelijking" |
| 2 | Opgave 1(c), label "De zwevingsfrequentie van de twee toestanden" | minor | New subject term without its English bracket; labels may carry the first-use bracket. | "De zwevingsfrequentie (beat frequency) van de twee toestanden" |
| 3 | Opgave 4, Het idee: "op elkaar aangesloten bij de trede (step)" | minor | "trede" first occurs in the body in the Formula label "De put met een trede" (and the Exercise title); the bracket belongs in that label. | Label "De put met een trede (step)"; "Het idee": "… op elkaar aangesloten bij de trede." |
| 4 | Opgave 5, intro: "met de beginwaarden (initial values)" | minor | The English says "starting values"; the bracket should give the page's English term. | "met de beginwaarden (starting values)" |
| 5 | Opgave 2(b), Hint 2: "Beide kanten zijn afgeleiden van logaritmen." | minor | For the two sides of an equation the 8.05 pages use "het linkerlid / het rechterlid" (this page too, elsewhere). | "Beide leden zijn afgeleiden van logaritmen." |
| 6 | Opgave 3(b): "vind ze en zeg welke symmetrie"; Opgave 4(b), Het idee: "en vind de oplossingen dan numeriek" | minor | 8.05 term list: "Find" is "Bepaal", never "Vind". | "zoek ze op en zeg welke symmetrie"; "en bepaal de oplossingen dan numeriek" |
| 7 | Opgave 4(b), Hint 1: "in welke gebieden van $\eta$ onder $z_0 = 2\pi$"; Step "Tel de oplossingen": "In elk van deze gebieden", "Elk gebied bevat" | minor | "gebied" is used on this page for regions of space (toegestaan / verboden gebied); for ranges of a number "interval" is clearer. | "in welke intervallen van $\eta$ …"; "In elk van deze intervallen …"; "Elk interval bevat dus precies één snijpunt" |
| 8 | Opgave 4(b), Plot caption: "Op de trede sterft ze snel uit, de lagere toestand het snelst." | minor | "ze" refers to "elke toestand"; "toestand" is masculine, and the page uses "hij/zijn" for a state elsewhere ("dus hij is even", "zijn eigen energie"). | "Op de trede sterft hij snel uit, de lagere toestand het snelst." |
| 9 | Opgave 5(a): "Zet dan voor de put met een trede $x = au$"; Hint 3: "Vertel je programma over de sprong van $f$ bij $u = 1$" | minor | Two calques ("put x = au", "tell your program about"). | "Stel dan voor de put met een trede $x = au$"; "Laat je programma rekening houden met de sprong van $f$ bij $u = 1$" |
| 10 | Opgave 5(a), Solution, Het idee and Step 1: "mik op een nul bij de rechterwand"; "eindigt de oplossing ver boven, bij $e = 0.70$ ver onder. Steeds opnieuw het interval halveren sluit in op" | minor | "een nul" for a zero of a function is "een nulpunt"; "ver boven / ver onder" lacks a direction word; "sluit in op" is not Dutch. | "mik op een nulpunt bij de rechterwand"; "eindigt de oplossing ver naar boven, bij $e = 0.70$ ver naar beneden. Door het interval steeds opnieuw te halveren, kom je uit op" |
| 11 | Opgave 6, intro: "op een kleine afstand $2\gamma a_0$ van elkaar, waarin $\gamma$ een klein positief getal is" | minor | "waarin" refers to nothing that contains γ; Dutch uses "waarbij". | "…, waarbij $\gamma$ een klein positief getal is" |
| 12 | Opgave 6(b), last Step: "Het model krijgt één ding goed … Het getal kan het niet goed krijgen." | minor | Calques of "gets one thing right / cannot get the number right". | "Eén ding doet het model goed: … Het getal zelf kan het niet goed voorspellen." |
| 13 | Opgave 1 intro, "Zo geef je antwoord": "(Opgaven 5 en 6 vragen ook een computer)" | minor | "vragen een computer" for "need a computer" is unidiomatic. | "(voor Opgaven 5 en 6 heb je ook een computer nodig)" |

Overall: the set is translated faithfully and every statement still asks exactly what its answer box checks; the boxes, mistakes, typing examples and orchestrator labels match the English, and there are no meaning, physics or number errors. The translator's open choices are all accepted. The findings are one hyphen against TERMEN, three bracket points, pronoun gender in one caption, and a handful of calques ("vind", "kanten", "sluit in op", "krijgt goed").

## Resolution (2026-12-04, by the translator)

1. Applied: "tweedeordevergelijking" (2(b), "Over een nulpunt heen").
2. Applied: label "De zwevingsfrequentie (beat frequency) van de twee toestanden".
3. Applied: label "De put met een trede (step)"; the bracket was removed from "Het idee" of 4(a).
4. Applied: "met de beginwaarden (starting values)".
5. Applied: "Beide leden zijn afgeleiden van logaritmen."
6. Applied: "zoek ze op en zeg welke symmetrie"; "en bepaal de oplossingen dan numeriek".
7. Applied: "intervallen" for ranges of $\eta$ (Hint 1, "In elk van deze intervallen", "Elk interval bevat"), and also in "Het idee" of 4(b) ("Tel de intervallen waar een oplossing kan liggen") for consistency.
8. Applied: "Op de trede sterft hij snel uit".
9. Applied: "Stel dan voor de put met een trede $x = au$"; "Laat je programma rekening houden met de sprong van $f$ bij $u = 1$".
10. Applied: "mik op een nulpunt"; "ver naar boven ... ver naar beneden. Door het interval steeds opnieuw te halveren, kom je uit op".
11. Applied: "waarbij $\gamma$ een klein positief getal is".
12. Applied: "Eén ding doet het model goed: ... Het getal zelf kan het niet goed voorspellen."
13. Applied: "(voor Opgaven 5 en 6 heb je ook een computer nodig)".

The orchestrator's dollar maths in the labels and Step titles is kept. Answer boxes unchanged. translatedFrom "3a006079d499" (current). parity.py: OK. No control characters. status: draft.
