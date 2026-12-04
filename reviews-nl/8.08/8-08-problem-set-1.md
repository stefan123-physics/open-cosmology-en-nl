Reviewer: Claude Opus 5.5. Pair: content/year-4/8.08/8-08-problem-set-1.mdx / content-nl/year-4/8.08/8-08-problem-set-1.mdx.

**Answer boxes first.** Part by part, every Dutch statement asks what its box checks: 1(a) the number of states for $N = 3$, $q = 4$; 1(b) $\Gamma(q, N)$ (choice order kept, "N^q, omdat elk quantum naar elk van de N oscillatoren kan" first); 1(c) $S/k_B$ with the stated replacements; 1(d) $q/N$ as a function of $y$; 1(e) $q/N$ at $y = 0.8$ "in drie decimalen"; 2(a) the count for $N = 12$, $L = 4a$; 2(b) $S/k_B$ to order $L^2$ and $E$ (sign: $L$ measured downward, kept); 2(c) $T$; 2(d) $L$ "tot op de orde van onderdeel (b)"; 2(e) $L/a$ in two decimals; 3(a) $Q(L)$ (order kept, "Γ(L), het aantal toestanden met lengte L" last); 3(b) $A$; 3(c) $\tau$ and $\tau$ in pN; 3(d) where the work goes (order kept, "stroomt als warmte naar het warmtebad" first) and the heat in units of $k_BT$; 4(a) $Q_1$; 4(b) $\bar E/N$; 4(c) $\langle z\rangle$ in km. Every mistake note still explains its own wrong expression and carries no English-term bracket. "Zo geef je antwoord" keeps the typing names (`kB`, `lam`, `sigma`, `log`).

Then the language: frontmatter, the introduction, "Zo geef je antwoord", the notation paragraph, every Exercise and Step title, the Formula labels, hints, solutions and mistake notes. Terms follow the term extract and the earlier 8.08 and 8.044 pages: "de toestandssom" (decision 10), "het kanonieke ensemble", "het warmtebad", "de spankracht", "de schakel", "de formule van Stirling", "de thermische golflengte", "de warmtecapaciteit", "de equipartitie", "de Boltzmannfactor", "hoofdstuk I", "de factor tussen de rechte haken" (never "de haak"), "vallen tegen elkaar weg", "de quanta verdwijnen exponentieel" (no "sterven uit"). Numbers in prose use the decimal comma (0,3%; 4,003 u; 4,6%), numbers inside maths keep the point.

The translator's choices asked about:
- "de vaste stof van Einstein (Einstein solid)": right, the "X van Name" pattern of decision 1, with "ze/haar" for "de vaste stof" used correctly throughout ("Hoeveel toestanden heeft ze?").
- "harmonische quantumoscillatoren (quantum harmonic oscillators)": right, as the term list has it (creation-annihilation-operators) and as 8.04 and 8.044 Set 1 use it.
- "het gemiddelde bezettingsgetal van Planck (Planck's mean occupation number)": right; "het bezettingsgetal" is the main-list term.
- "een entropische kracht (entropic force)": right.
- "een optisch pincet (optical tweezers)": right, the usual Dutch name (singular for the instrument).
- "de barometrische hoogteformule (barometric formula)": right, the standard Dutch name.

spotcheck.py hits, judged:
- "bracket 'dan (onze toevoeging)' is not at the first use": the page's own aside ("Then (our addition)"), not a term bracket; a false hit.
- "bracket 'kinetische energie (kinetic energy)' is not at the first use; 'kinetische energie' already occurs earlier (body line ~767)": the earlier use is the mistake note of 4(b) ("Dat is alleen de kinetische energie"); the bracket rightly stands at the first reader-visible use after it, in the Step "Controleer de uitkomst" of 4(b). The same holds for "(equipartition)" and "(Boltzmann factors)". No finding.
- line 517 "after 'de som' ... (check: haar/die?)": "$Q$ is de som van ... over de toestanden waarin de keten kan zijn" has no pronoun; a false hit.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, second paragraph, "(het tellen van de toestanden van een vaste stof van Einstein, en het kanonieke ensemble van een gas in een gravitatieveld (gravitational field))" | minor | Term bracket inside a bracketed aside, and directly before the closing bracket of that aside (rules of this run). This is the first body use of "gravitatieveld". | Turn the aside into a colon clause: "over onderwerpen uit de eerste week: het tellen van de toestanden van een vaste stof van Einstein, en het kanonieke ensemble van een gas in een gravitatieveld (gravitational field)." |
| 2 | Opgave 1(a), first hint, "Zet de toestanden op een rij naar de waarde van $n_1$." | minor | "op een rij zetten naar" is not idiomatic for "list by". | "Orden de toestanden naar de waarde van $n_1$." |
| 3 | Opgave 1(e), "Geef het in drie decimalen."; Opgave 2(e), "Geef het in twee decimalen." | minor | The Dutch idiom is "op ... decimalen". | "Geef het op drie decimalen."; "Geef het op twee decimalen." |
| 4 | Opgave 2(e), "Houd de volledige entropie van onderdeel (b) aan, van vóór de ontwikkeling" | minor | "aanhouden" is unidiomatic here (the same point as in reviews-nl/8.07/8-07-problem-set-8.md, finding 2). | "Gebruik de volledige entropie van onderdeel (b), van vóór de ontwikkeling, en bepaal ..." |
| 5 | Opgave 2(e), Step "Controleer de uitkomst", "([supplement over statistische ensembles](...), de wet van Curie (Curie's law))" | minor | Term bracket inside a bracketed aside and directly before the aside's closing bracket. "De wet van Curie" occurs nowhere else on the page. | "Dit is dezelfde tanh als voor het magnetisch moment (magnetic moment) van spins in een veld; zie de wet van Curie (Curie's law) in het [supplement over statistische ensembles](/courses/8-08/counting-states-spins-ideal-gas)." |
| 6 | Opgave 3(c), second hint, "Houd elke lengte in meter." | minor | "een lengte in meter houden" is a calque of "keep every length in metres". | "Reken alle lengten in meter." |
| 7 | Opgave 3(d), statement, "als het polymeer van onderdeel (c) langzaam van $L = 0$ tot $L = 50$ nm wordt uitgetrokken" | minor | "uittrekken" also means "pull out, extract"; the page elsewhere uses "uitrekken" for stretching. | "... langzaam van $L = 0$ tot $L = 50$ nm wordt uitgerekt" |
| 8 | Opgave 4, intro, "een zeer hoge verticale cilinder met een doorsnede (cross-section) met oppervlakte $\sigma$ ... De zwaartekracht $g$ wijst omlaag" | minor | "met ... met" stacks; and $g$ is an acceleration, so "de zwaartekracht $g$" names a force by an acceleration (Set 2 calls $g$ "de valversnelling"). | "een zeer hoge verticale cilinder met een doorsnede (cross-section) van oppervlakte $\sigma$ ... De valversnelling $g$ wijst omlaag" |
| 9 | Opgave 4(a), Step "De integralen", "De drie integralen over de impuls (momentum)" | minor | Bracket not at the first reader-visible use: "impuls" already stands in the first hint of 4(a) ("drie integralen over de impuls"). | Move the bracket to the hint: "drie integralen over de impuls (momentum)"; drop it in the Step. |
| 10 | Opgave 4(c), statement, "(De atmosfeer van de Aarde is niet isotherm (isothermal) en zit niet in een uniform veld, dus dit is alleen het model.)" | minor | Term bracket inside a bracketed aside; "isotherm" occurs nowhere else on the page. | Make the aside a plain sentence: "De atmosfeer van de Aarde is niet isotherm (isothermal) en zit niet in een uniform veld, dus dit is alleen het model." |
| 11 | Opgave 3(a), Formula "Toestandssom van de keten bij vaste lengte", `\sum_{n:\,\text{length } L}` (twice) | minor | A stand-alone English word in `\text{}` (STIJL §3); it is a condition in words, not a symbol label. The page translates the same kind of `\text{}` elsewhere ("termen zonder"). | `\sum_{n:\,\text{lengte } L}` (both sums) |

The bracket "(magnetic moment)" in 2(e) and "(heat capacity)" in 4(b) stand at their first uses; "(Boltzmann factors)" in 3(a) is the first reader-visible use after the mistake note of 1(d). No findings.

Plain maths in the English labels, titles and captions: none found.

Overall: an accurate and natural translation; every statement asks exactly what its box checks, and the physics (the signs of $E$ and $T$ for the hanging chain, the negative temperature, the heat that the stretched chain gives to the bath, the extra $k_BT$ of the gravitational term) is intact. The findings are four term brackets in the wrong place (three of them inside bracketed asides), one English word left in `\text{}`, and a handful of calques; none changes the meaning.

## Resolution (2026-12-04, by the translator)

1. Applied: the aside is now a colon clause, "over onderwerpen uit de eerste week: het tellen van de toestanden van een vaste stof van Einstein, en het kanonieke ensemble van een gas in een gravitatieveld (gravitational field)."
2. Applied: "Orden de toestanden naar de waarde van $n_1$."
3. Applied: "Geef het op drie decimalen."; "Geef het op twee decimalen."
4. Applied: "Gebruik de volledige entropie van onderdeel (b), van vóór de ontwikkeling, en bepaal ..."
5. Applied as suggested: "...; zie de wet van Curie (Curie's law) in het [supplement over statistische ensembles](...)."
6. Applied: "Reken alle lengten in meter."
7. Applied: "wordt uitgerekt".
8. Applied: "met een doorsnede (cross-section) van oppervlakte $\sigma$" and "De valversnelling $g$ wijst omlaag" (orchestrator decision: "de valversnelling" for $g$).
9. Applied: bracket moved to the first hint of 4(a), "drie integralen over de impuls (momentum)", and dropped in the Step.
10. Applied: the aside is now a plain sentence, with the bracket "isotherm (isothermal)".
11. Not applied (orchestrator decision): `\text{length } L` sits in a subscript of the sum, so it is a sub/superscript label and stays as in English (STIJL §3, translator brief).

parity.py: OK. spotcheck.py: three hits, all judged false or accepted in the review ("dan (onze toevoeging)", the "kinetische energie" use in a mistake note, line 517 "de som"). status: draft.
