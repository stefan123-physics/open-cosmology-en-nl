Reviewer: Opus. Pair: content/year-2/8.04/8-04-problem-set-5.mdx / content-nl/year-2/8.04/8-04-problem-set-5.mdx.

**Statements against their answer boxes.** I checked these part by part, and every Dutch statement still asks what its box checks. Ids, value, unit, tolerance, expr, vars, names, calc, choice order, `answer` indices and listed mistakes are all unchanged; the only changed attribute is `unit="graden"` in 5(c), on purpose.
- 1(a): $\Delta x$ and $\Delta p$ "in de plaatsruimte", with the bound $\Delta x\,\Delta p \ge \hbar/2$. 1(b): "Typ in het vak $\tilde\Phi(p)$ gedeeld door $N$", as in English.
- 2(a): $\Delta x$, $\Delta p$ "uitgedrukt in $|\Delta|$ en $\text{Re}(\Delta^2)$". 2(b): "het vak vraagt naar $|\tilde\Phi(p)|^2$ gedeeld door $N^2$, uitgedrukt in $|\Delta|$, $\text{Re}(\Delta^2)$, $p$ en $\hbar$". 2(c): the product with a goniometric function of $\phi_\Delta$. 2(d): "$\Delta p$ bij $t = 0$" and "$\text{Re}(\Delta^2)$ op tijdstip $t$", matching the two boxes.
- 3(a): phase with $\phi_n(0) = 0$ and $N$ "reëel en positief gekozen". 3(b), 3(c): the six boxes in the same order. 3(d): "$\Delta x\,\Delta p$ voor de grondtoestand $n = 1$ in eenheden van $\hbar$ (het vak accepteert waarden binnen 1%)"; the four choices in the same order, `answer={1}` still "Voldaan voor elke n, en nooit een gelijkheid". 3(e): `answer={2}` still "Geen enkele: ...".
- 4: "Schrijf in het eerste vak de energie met het golfgetal $k$ ..., en kies in het tweede ..."; `answer={1}` still "precies één toestand".
- 5(a): $\kappa$ "uitgedrukt in $m$, $V_0$, $E$ en $\hbar$". 5(b): $B/A$ "uitgedrukt in $k$ en $\kappa$". 5(c): "$\delta$ in graden voor $E = V_0/4$ (het vak accepteert waarden binnen 1%)"; `answer={0}` unchanged.
- 6(a): "typ die in het vak" ($\eta$ as a function of $\xi$). 6(b): "de waarde van $z_0$ die de put moet overschrijden ... (binnen 1%)". 6(c): 0,5% and 2% kept. 6(d): `answer={2}` still the odd states.
- 7: "geef het in het eerste vak" ($\xi$), "Elk vak accepteert waarden binnen 1%". 8(a): no box, self-marking. 8(b): `answer={3}` unchanged.

**Typing examples and notation.** The only typing example is `hbar/(a*sqrt(2))`, with no decimal; the symbol list (`hbar`, `D`, `R`, `phi`, `tau`, `V0`, `kappa`, `xi`) is unchanged. Percentages in prose are in Dutch notation ("0,5%", "0,1%"), numbers in prose too ("13,6 eV", "10,1 eV"). The free-standing `\text{}` words are translated ("op elk tijdstip", "voor", "dat wil zeggen"); `\text{Re}`, `V_\text{min}` and `\text{eV}`, `\text{m}` are left alone, as they should be.

**Orchestrator's maths fix.** The label "Energie-eenheid van een put met halve breedte $a_0$" matches the English. `parity.py` reports OK.

**spotcheck.py hits.**
- "kansdichtheid (probability density)" not at the first use: correct. The earlier use is in a listed mistake note of 1(a), where no bracket may go, so the bracket belongs at the first prose use, the Step of 1(a). Accepted.
- "twee lopende golven (running waves)" not at the first use: correct for the same reason (the earlier uses are in the mistake notes of 3(c)). Accepted.

**The translator's questions.**
- "de onbepaaldheid" for uncertainty, and "het onbepaaldheidsproduct", "de onbepaaldheidsongelijkheid", "de onbepaaldheidsrelatie van Heisenberg": accepted; these are 8.05's terms.
- Set-intro brackets right after each lesson link: accepted (as in Sets 1 to 4); but see finding 1 for the later duplicates.
- MIT's sheet "Problem Set 4" kept, the site's set "Opgavenset 4": accepted, as in Sets 1 to 4 ("Opgave 3 van zijn Problem Set 4 (op deze site: [Opgave 3 van 8.04 Opgavenset 4])").
- `unit="graden"`: accepted.
- "de grens bereiken" for saturate: accepted where used (Problem 1 title, 2(c), 2(d)); see finding 4 for Problem 3(d).
- Terms: "de trede" / "de potentiaaltrede" (rather than "potentiaalstap"), "de halve put", "de opsluiting (confinement)" (TERMEN), "de plaatsruimte" (as in Set 4), "de Fourier-getransformeerde" for the function and "de Fouriertransformatie" for the operation in the label (TERMEN row), "de rimpeling (ripple)", "het aansluiten (matching)", "de tak (branch)", "de voet" (of a branch), "door te proberen en te verbeteren", "de Gaussische functie" (as in 8.05 and the earlier 8.04 pages), "de afnameconstante (decay constant)" (TERMEN), "de drempel (threshold)", "de Bohrstraal (Bohr radius)", "de Gausseenheden", "het verboden gebied (forbidden region)": all accepted.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro bracket "(observables, uncertainty)", then 1(a) "de onbepaaldheden (uncertainties)"; intro "(stationary states, boundary conditions)", then 3(a) solution "een stationaire toestand (stationary state)" | minor | One bracket per term per page: both terms already have their bracket after the intro links, so the later brackets repeat them. | 1(a): "om de onbepaaldheden $\Delta x$ en $\Delta p$ te bepalen"; 3(a): "$\Psi_n$ is een stationaire toestand: haar fase draait ..." |
| 2 | Intro: "het onbepaaldheidsproduct van de grondtoestand in Opgave 3(d), de fase voor één gekozen energie in Opgave 5(c)" | minor | First prose uses of "grondtoestand" and "fase"; their brackets come only in 3(b) ("de grondtoestand (ground state)") and 2(c) ("een reële fase (phase)"). | "het onbepaaldheidsproduct van de grondtoestand (ground state) in Opgave 3(d), de fase (phase) voor één gekozen energie in Opgave 5(c)"; drop the two later brackets. |
| 3 | Problem 5, Part (a) check: "$1/\kappa$ is de diepte tot waar het deeltje in de trede doordringt" | minor | "de trede" (step) is first used here in prose but gets no bracket; the only bracket is "de potentiaaltrede (step potential)" at the end of Problem 5. | "... tot waar het deeltje in de trede (step) doordringt." |
| 4 | Problem 3(d): "Is ze een gelijkheid?", the choices "alleen voor n = 1 een gelijkheid", "nooit een gelijkheid", "Een gelijkheid voor elke n", Step title "Voldaan, geen gelijkheid" and "is nooit een gelijkheid" | minor | "Is ze (de ongelijkheid) een gelijkheid?" reads oddly, and Problems 1 and 2 use "de grens bereiken" for the same word "saturate" (the term extract's choice). The meaning is intact. | "Wordt de grens bereikt?"; choices "Voldaan voor elke n, en alleen voor n = 1 wordt de grens bereikt", "Voldaan voor elke n, en de grens wordt nooit bereikt: ...", "De grens wordt voor elke n bereikt, omdat ..."; Step title "Voldaan, maar de grens niet bereikt"; "De ongelijkheid geldt voor elke $n$, en de grens wordt nooit bereikt." |
| 5 | 1(b) Parseval: "De twee kanten zijn gelijk."; 3(a) hint: "Elke kant is een getal maal $\Psi_n$." | minor | The sides of an equation are "leden" in Dutch (the lessons say "linkerlid", "rechterlid", and 3(a)'s own solution does too). | "De twee leden zijn gelijk."; "Elk lid is een getal maal $\Psi_n$." |
| 6 | 2(d), second hint: "Op tijdstip $t$ geeft dezelfde vergelijking een complexe $\Delta^2$." | minor | "comparison" became "vergelijking", which here reads as "the same equation". | "Op tijdstip $t$ levert hetzelfde vergelijken van de exponenten een complexe $\Delta^2$ op." |
| 7 | 5(b) solution: "De derde, $A$, is de gewone vrije totale constante." | minor | "totale constante" is a calque of "overall constant". | "De derde, $A$, is de gebruikelijke vrije constante voor de hele golffunctie." |
| 8 | 5(c), choices 1 and 2: "bij elke energie in het gebied" | minor | In this problem "gebied" means the two regions $x \le 0$ and $x > 0$; "the range" is the energy interval. | "bij elke energie in dit interval" (both choices) |
| 9 | 5(c) check: "In lopende golven: $2\cos(kx + \delta) = \dots$: de gereflecteerde golf ..." | minor | Two colons in one sentence. | "Geschreven als lopende golven is $2\cos(kx + \delta) = \dots$, dus de gereflecteerde golf heeft dezelfde grootte als de inkomende, in fase verschoven over $-2\delta$." |
| 10 | 6(d), choices 1, 2, 3 and 4: "Ze heeft ...", "Haar gebonden toestanden ..." | minor | After "het verband tussen deze opgave en de eindig diepe rechthoekige put", "ze/haar" points to "deze opgave", not to the half well. | "De halve put heeft dezelfde gebonden toestanden ...", "Zijn gebonden toestanden zijn ...", "Hij heeft de gebonden toestanden van ..." |
| 11 | 6(d), Step "De even toestanden niet": "Daaronder is de grondtoestand van de hele put" | minor | "Daaronder is" is awkward for "That includes". | "Daaronder valt ook de grondtoestand van de hele put" |

Overall: a careful translation with no meaning, maths or number errors; every statement asks what its box checks, and all ids, values, choices and mistake notes are intact. The hints, solutions and mistake notes are clear Dutch and the terms follow 8.05. The findings are small: duplicate or late English brackets (findings 1 to 3), "gelijkheid" against the extract's "de grens bereiken", and a handful of calques and unclear pronouns.

## Resolution (2026-12-04, by the translator)

1. Applied: the repeated brackets "(uncertainties)" in 1(a) and "(stationary state)" in 3(a) are dropped; the intro brackets after the links stay.
2. Applied: the intro now reads "de grondtoestand (ground state) in Opgave 3(d), de fase (phase) voor één gekozen energie"; the later brackets in 3(b) and 2(c) are dropped.
3. Applied (orchestrator decision): "tot waar het deeltje in de trede (step) doordringt" in 5(a), the first use in prose.
4. Applied (orchestrator decision, "de grens bereiken" for saturate everywhere): "Wordt de grens bereikt?"; the three choices "... alleen voor n = 1 wordt de grens bereikt", "... de grens wordt nooit bereikt: ...", "De grens wordt voor elke n bereikt, omdat ..."; Step title "Voldaan, maar de grens niet bereikt"; "De ongelijkheid geldt voor elke $n$, en de grens wordt nooit bereikt." Choice order and answer index unchanged.
5. Applied: "De twee leden zijn gelijk." and "Elk lid is een getal maal $\Psi_n$."
6. Applied: "Op tijdstip $t$ levert hetzelfde vergelijken van de exponenten een complexe $\Delta^2$ op."
7. Applied: "De derde, $A$, is de gebruikelijke vrije constante voor de hele golffunctie."
8. Applied: "bij elke energie in dit interval" in both 5(c) choices.
9. Applied: "Geschreven als lopende golven is $2\cos(kx + \delta) = \dots$, dus de gereflecteerde golf heeft dezelfde grootte als de inkomende, ...".
10. Applied: the 6(d) choices now say "De halve put heeft ...", "Zijn gebonden toestanden zijn de even ...", "Zijn gebonden toestanden zijn de oneven ...", "Hij heeft ...". Order and answer index unchanged.
11. Applied: "Daaronder valt ook de grondtoestand van de hele put".

No answer box attribute other than choice text was changed. The orchestrator's label changes were kept. translatedFrom refreshed. parity.py: OK. spotcheck.py: two hits remain, both by rule: "kansdichtheid" and "lopende golven" first occur in listed mistake notes, where no bracket is allowed. status: draft.
