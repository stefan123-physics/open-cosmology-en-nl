Reviewer: Claude Opus 5.5. Pair: content/year-3/8.044/8-044-problem-set-5.mdx / content-nl/year-3/8.044/8-044-problem-set-5.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) asks for "de hoeveelheid waarmee ze niet voldoet, $S(\lambda N, \lambda V, T) - \lambda\,S(N, V, T)$, uitgedrukt in `lam`, `N` en `k`" (the box `p1-scale`, same letters), and for how many joules per kelvin the entropy of two moles in $2V$ exceeds twice that of one mole in $V$ (the label "Twee mol in $2V$ tegenover twee keer één mol in $V$: extra entropie $=$" with J/K: the excess, not the total). 1(b) asks for $\Delta S_2$ "uitgedrukt in `alpha`, `N` en `k`" and for $\Delta S_T$ in joule per kelvin "voor in totaal één mol atomen" with $\alpha = 0.25$ (the label "In totaal één mol" keeps "in all"); the choice `p1-work` still has the right answer at index 2 ("de druk op zijn twee zijvlakken gelijk is en hij in zijn eigen vlak beweegt, ...") and the three wrong reasons keep their English meaning. 1(c) asks for "de term tussen de haken, uitgedrukt in `N`, `V` en `k`", with the instruction to drop the term $kN$ (the box and the mistake note for `N*k*log(V/N) + N*k` agree); `p1-diff` has the same four choices in the same order. All mistake notes say what the English ones say ("Neem eind min begin", "De voorfactor is het aantal atomen van gas 2", "de faculteit heeft N factoren"), with no English-term bracket in any note or choice. Prose numbers are Dutch ("2,718…", "11,53 J/K", point label "0,5623"); numbers in maths are left to the build step. No em dashes. "Problem Set 5 van MIT", "druk op Controleren" and the "Zo geef je antwoord" text match Problem Sets 1 to 4. The quoted "p. 1", "p. 2", "p. 1" tot en met "p. 3" mirror the `at` citations, and the prose reference to MIT's table says "op pagina 3": both as the orchestrator rule says.

Spotcheck: the three bracket hits are false: "je werk (onze toevoeging)" and "grafiek (van ons)" are asides, not term brackets, and "druk (pressure)" is the first use of the noun (the earlier "druk op Controleren" is the verb). The hit on line 81 (Formula label "De tot nu toe gevonden entropie, als functie van N, V en T" with plain N, V, T) is inherited from the English label: see the note at the end.

The translator's choices:
- "scheidingswand (partition)" at the first use in the intro, then "de wand": good, and it keeps the partition apart from "de toestandssom (partition function)" in "Hoe het verder gaat". Pronouns are right throughout ("de doos met haar scheidingswand", "langs zijn eigen vlak", "terwijl hij eruit wordt getrokken").
- "mengentropie (entropy of mixing)": the standard Dutch compound; bracket at the first body use (intro), none in the summary, as earlier reviews did.
- "de paradox van Gibbs (Gibbs' paradox)": "van" form as STIJL §2 asks; the bracket is at the first body use (the summary's use is already inside brackets, so a bracket there would stack). Good.
- "mengproef": fine for "mixing experiment" (not a term needing a bracket).
- "hernummering" for "relabelling": acceptable; the atoms are labelled 1 to N, so renumbering is exactly what is meant.
- "twee gescheiden porties van één mol": understandable, but "portie" is an everyday (food) word, and part (a) already calls such an amount "monster" (TERMEN: het monster). See finding 9.
- "Hoe het verder gaat" for "Where this goes": natural and clear; no other Dutch page has this heading yet, so it sets the pattern. Good.
- `\text{eind}` and `\text{begin}` in $S_i(\text{eind}) - S_i(\text{begin})$: correct. The words are arguments of $S_i$, not subscript or superscript labels, so STIJL §3 has them translated; they also match the mistake note "Neem eind min begin".
- The English brackets "(the volume of all states with energy below $E$)" and "($\Omega$, and with it $\Phi$ and the density of states)" became "dat wil zeggen ..." and a colon, so no bracket stacks with a term bracket. Good.
- Terms consistent with the reviewed 8.044 lessons and sets: eenatomig, microkanoniek ensemble, toestandsvariabele, de toets (as in Problem Set 3), het monster, de voorfactor, de benadering van Stirling, de toestandsdichtheid, correcte Boltzmanntelling and ononderscheidbaar (canonical-examples), de toestandssom.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, second paragraph: "Zodat je je werk kunt controleren, hebben we antwoordvakken toegevoegd" | minor | A main clause opened by "Zodat" is spoken style, a calque of "So that you can ...". | "Om je werk te kunnen controleren, hebben we antwoordvakken toegevoegd, ..." |
| 2 | Opgave 1, intro: "In onderdelen (a) en (b) vind je ..."; Part (c): "de fouten uit onderdelen (a) en (b)" | minor | Dutch needs the article here. | "In de onderdelen (a) en (b) vind je ..."; "de fouten uit de onderdelen (a) en (b)" |
| 3 | Part (a), first sentence: "heet **extensief** (extensive) als de volgende toets werkt" | minor | "een toets werkt" is a calque of "the test works"; a quantity passes or fails a test (the page itself later says "aan de toets voldoet"). | "heet **extensief** (extensive) als ze aan de volgende toets voldoet." |
| 4 | Part (a), mistake note for `lam*N*k*lam`: "Het volume komt binnen via een logaritme" | minor | Calque of "enters through a logarithm". | "Het volume staat in een logaritme, en de schaalfactor dus ook: ..." |
| 5 | Part (b), "**Ten derde**: laat de twee gassen hetzelfde zijn." | minor | Calque of "let the two gases be the same". | "**Ten derde**: neem nu aan beide kanten hetzelfde gas." |
| 6 | Part (b), Ten derde: "Leg, om te zien waarom, uit waarom de inwendige energie ..." | minor | The inserted clause splits the separable verb and the double "waarom" reads clumsily. | "Om te zien waarom, leg je uit waarom de inwendige energie (internal energy) niet verandert, ..." |
| 7 | Part (b), second hint: "Welke term van $S(N, V, T)$ merkt dat op?" | minor | "iets opmerken" is "to remark"; "notices" is "merkt daar iets van". | "Welke term van $S(N, V, T)$ merkt daar iets van?" |
| 8 | Part (b), choice 3 of `p1-work` "de druk op zijn twee zijvlakken"; Solution, "Hetzelfde gas aan beide kanten": "Het gas duwt even hard op zijn twee zijvlakken" | minor | For a plate, "zijvlakken" suggests the thin side faces (as the lateral faces of a prism), not its two large faces. In the solution "zijn" follows the subject "het gas", so it reads as the gas's faces. | Choice: "de druk aan zijn beide kanten gelijk is en hij in zijn eigen vlak beweegt, ..."; solution: "Het gas duwt even hard op beide kanten van de wand, ..." |
| 9 | Part (b), Solution, "Controleer de uitkomst": "groter dan die van twee gescheiden porties van één mol, en wel met hun mengentropie" | minor | "portie" is an everyday word (food); part (a) and part (c) call such an amount "monster". | "groter dan die van twee gescheiden monsters van elk één mol, en wel met hun mengentropie." |
| 10 | Part (c), first sentence: "het gebruik van klassieke mechanica in plaats van quantummechanica (quantum mechanics)" | minor | "klassieke mechanica" is a subject term at its first use, without its bracket (the quantum one has it). | "het gebruik van de klassieke mechanica (classical mechanics) in plaats van de quantummechanica (quantum mechanics)" |
| 11 | Part (c), second paragraph: "Onze telling nam elke hernummering van de atomen als een nieuwe toestand" | minor | "nemen als" is a calque of "took as". | "Onze telling beschouwde elke hernummering van de atomen als een nieuwe toestand, ..." |
| 12 | Part (c), statement: "termen van orde $N$ ... termen van orde $N\ln N$"; Solution, "Controle met exacte faculteiten": "ver onder de termen van orde $N$" | minor | Standard Dutch is "van de orde", as the same paragraph ("van de orde $k\ln N$") and the 8.044 lessons write it. | "termen van de orde $N$ ... termen van de orde $N\ln N$"; "ver onder de termen van de orde $N$" |
| 13 | Part (c), Solution, "Hetzelfde gas mengt niet meer met zichzelf": "Bij de oude telling verschillen de twee kolommen met de mengentropie van onderdeel (b)" | minor | "verschillen met" also reads as "disagree with"; the English says the columns differ by that amount. | "Bij de oude telling is het verschil tussen de twee kolommen de mengentropie van onderdeel (b), ..." |
| 14 | Part (c), Solution, "Controle met exacte faculteiten": "en het sluiten van de wand legt die verdeling vast" | minor | One closes a door, not a wall; "het sluiten van de wand" is odd Dutch. | "en het terugzetten van de wand legt die verdeling vast." |

Overall: a faithful and careful translation. Every statement asks exactly what its box checks, the choices keep their order and their right and wrong reasons, mistake notes and choices have no English brackets, and the terms match the reviewed 8.044 lessons and Problem Sets 1 to 3. All fourteen findings are minor (calques, two article and idiom slips, one missing bracket, and the ambiguous "zijvlakken").

Note for the English page (not a finding on the Dutch): the Formula label "Entropy found so far, as a function of N, V and T" (Part (a), Solution, "Take the logarithm") has N, V and T as plain text; per AGENTS.md it should read "Entropy found so far, as a function of $N$, $V$ and $T$".

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Om je werk te kunnen controleren, hebben we antwoordvakken toegevoegd, ..." |
| 2 | Applied: "In de onderdelen (a) en (b) vind je ..."; "de fouten uit de onderdelen (a) en (b)". |
| 3 | Applied: "heet **extensief** (extensive) als ze aan de volgende toets voldoet." |
| 4 | Applied: "Het volume staat in een logaritme, en de schaalfactor dus ook: ..." (mistake note, no bracket). |
| 5 | Applied: "**Ten derde**: neem nu aan beide kanten hetzelfde gas." |
| 6 | Applied: "Om te zien waarom, leg je uit waarom de inwendige energie (internal energy) niet verandert, ..." |
| 7 | Applied: "Welke term van $S(N, V, T)$ merkt daar iets van?" |
| 8 | Applied: choice "de druk aan beide kanten van de wand gelijk is en hij in zijn eigen vlak beweegt, ..." (answer index unchanged, no bracket); solution "Het gas duwt even hard op beide kanten van de wand, ..." |
| 9 | Applied: "groter dan die van twee gescheiden monsters van elk één mol, en wel met hun mengentropie." |
| 10 | Applied: "het gebruik van de klassieke mechanica (classical mechanics) in plaats van de quantummechanica (quantum mechanics)". |
| 11 | Applied: "Onze telling beschouwde elke hernummering van de atomen als een nieuwe toestand, ..." |
| 12 | Applied: "termen van de orde $N$ ... termen van de orde $N\ln N$"; "ver onder de termen van de orde $N$". |
| 13 | Applied: "Bij de oude telling is het verschil tussen de twee kolommen de mengentropie van onderdeel (b), ..." |
| 14 | Applied: "en het terugzetten van de wand legt die verdeling vast." |

The note on the English Formula label (plain N, V, T) is left for the orchestrator; the Dutch label mirrors the English.

parity.py: OK. spotcheck.py: four hits, all known: three false bracket hits ("je werk (onze toevoeging)", "grafiek (van ons)", and "druk (pressure)" after the verb "druk op Controleren") and the plain-text label on line 81 inherited from the English. status: draft.
