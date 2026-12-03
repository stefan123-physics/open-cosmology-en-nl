Reviewer: Opus. Pair: content/year-1/8.02/8-02-problem-set-5.mdx / content-nl/year-1/8.02/8-02-problem-set-5.mdx.

What I checked first for this problem set. Each statement still asks what its answer box checks. 1(a) is a choice box with the four choices in the English order; their meaning and right/wrong status are unchanged. 1(b) asks for $J$ "in $\text{A}/\text{m}^2$", $v_d$ "in m/s" and the time "in minuten". 2(a) asks "in ohm". 2(b) asks for "de oppervlakte van de doorsnede van draad 1 gedeeld door die van draad 2". 3(a) asks "uitgedrukt in $\rho_1$, $I$ en $A$". 3(b) asks "uitgedrukt in $\rho_1$, $\rho_2$, $d$ en $A$". 3(c) asks for the drop across the middle layer. 3(d) asks for $\sigma_a$ and $\sigma_b$ "uitgedrukt in $\varepsilon_0$, $V$, $d$, $\rho_1$ en $\rho_2$". 4(a) and 4(b) ask for $I_s$ and $I_p$ in $\varepsilon$, $r$, $R$. Opgave 5 asks "in ampère", with the box order 2,0 Ω, 4,0 Ω, 5,0 Ω. Opgave 6 asks "in ampère", "in microcoulomb" and "in microseconden". All 22 listed-mistake hints say the same as in English. The hints, solutions and choices keep their meaning, and every `<Answer>` attribute except labels and hint text is unchanged. "Zo geef je antwoord" follows the earlier sets: "Controleren", and the typing example `3,7e6` with a decimal comma.

Terms match the extract and the reviewed 8.02 lessons and Sets 1 to 3. These include stroomdichtheid, driftsnelheid, soortelijke weerstand, emk, inwendige weerstand, klemspanning, knooppuntsregel, lusregel, de regels van Kirchhoff, spanningsdeler, spanningsval, stationaire toestand, vervangingsweerstand, eindlading, tijdconstante, pillendoosje, plaatcondensator, de wet van Gauss, de polen, aanvullende opgave and begripsvraag. I agree with all of the translator's choices: het contactslot (but see #1 for the verb), de startmotor, de accu (only for the car), het trekijzer, de geleidingselektronen, de gelaagde weerstand, het grensvlak, de stationaire stroom, het ladingsbehoud, de lekstroom, de verlengstukken, de vergelijking van de eerste orde (as in rc-circuits), de serieschakeling / de parallelschakeling, de takstroom, "Maak je keuze in het vak", "het blok (slab)" and "wordt $A$ door 3 gedeeld". The "weerstand (resistor)" bracket is fine as a second bracket. "Resistance" is already bracketed in the link text of the first sentence, and the separate bracket tells the reader that one Dutch word covers both English words.

Numbers in prose and labels use Dutch notation ("85,5 cm", "6,0 Ω", "52,6 minuten", "5,53 A", "0,263 A"). There are no em dashes. `\text{serie}` and `\text{parallel}` are translated correctly. `\sum_{\text{closed loop}}` stays English as a subscript label (STIJL §3), the same as in the reviewed dc-circuits lesson.

Spotcheck hits:
- "weerstand (resistor)": accepted (see above).
- "vak (onze toevoeging)" and "emk (serie)": false positives, because these brackets are not English terms.
- Plain-text maths at lines 189, 636, 646 and 650: the already-known English items (Answer label line 206, Step titles 653 and 663, Formula label 667), so they are not reported.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 1(b), "Als het contactslot (ignition switch) van een auto wordt omgedraaid" | minor | You turn the key in the contactslot, not the slot itself. "Het contactslot wordt omgedraaid" reads oddly. | "Als het contact (ignition switch) van een auto wordt aangezet" or "Als je de sleutel in het contactslot (ignition switch) van een auto omdraait" |
| 2 | Opgave 3(c), statement, "Bepaal de spanningsval over elk van de drie lagen" | minor | The only "(potential drop)" bracket is in a mistake hint of 3(a), which most readers never see. The statement is the first use in the body, and it has no bracket. | "Bepaal de spanningsval (potential drop) over elk van de drie lagen" (the hint can keep or drop its bracket) |
| 3 | Opgave 6(a), Step title "De vervangingsweerstand" | minor | This is the only use of "vervangingsweerstand" (equivalent resistance) on the page, and it has no English bracket. | "De vervangingsweerstand (equivalent resistance)" |
| 4 | Opgave 3(b), "Bepaal de totale weerstand $R$ … en typ die in het vak. Controleer dat ze de verwachte uitkomst geeft" | minor | "de weerstand" is masculine, and the page itself uses "zijn" for it elsewhere ("in de richting van zijn stroom"). "ze" is the wrong pronoun here. | "Controleer dat hij de verwachte uitkomst geeft als $\rho_1 = \rho_2$." |
| 5 | Intro, last sentence "de factor voor $dq/dt$"; Opgave 6(c), Het idee "de factor voor de afgeleide" and Stap "De factor voor $dV_C/dt$ is" | minor | "voor" can be read as "for". The English means "in front of" (TERMEN: accent wherever "voor" could read as "for"). The reviewed rc-circuits lesson has the same "voor": both could follow. | "de factor vóór $dq/dt$", "de factor vóór de afgeleide", "De factor vóór $dV_C/dt$ is" |
| 6 | Opgave 3(d), second hint, "Schrijf de velden van onderdeel (a) uit in $V$"; Opgave 5, second hint, "Schrijf dan elke takstroom uit in $U$" | minor | "uitschrijven" means writing something out in full. "In terms of" is "uitdrukken in", as the 18.02 pages write it. | "Druk de velden van onderdeel (a) uit in $V$, met de stroom van onderdeel (c)."; "Druk dan elke takstroom uit in $U$" |
| 7 | Opgave 3(d), statement, "en neem het veld binnen de metalen platen nul" | minor | This calques "take the field … to be zero". | "en neem aan dat het veld binnen de metalen platen nul is" |
| 8 | Opgave 4(b), hint "dus door de symmetrie voert elk de helft"; mistake hint "gaat er in elk minder spanning verloren"; Het idee "de potentiaal die in elk verloren gaat" | minor | "elk" standing alone for "de batterij" reads stiffly. "door de symmetrie" sounds like the symmetry causes it. | "dus vanwege de symmetrie voert elke batterij de helft …"; "gaat er in elke batterij minder spanning verloren"; "de potentiaal die in elke batterij verloren gaat" |
| 9 | Opgave 4(c), Stap "Wat het betekent", "krijgt een lamp van 10 Ω in serie … A, maar parallel maar …" | minor | "maar" appears twice in a row. | "… in serie $3/11 = 0.273$ A, maar parallel slechts $3/20.5 = 0.146$ A." |
| 10 | Opgave 6(b), hint, "welk potentiaalverschil deelt de condensator dan met hen?" | minor | "hen" is for people only. For resistors, use a demonstrative or "ermee". | "en welk potentiaalverschil heeft de condensator dan gemeen met die weerstanden?" |
| 11 | Opgave 6(b), Het idee, "voor de stationaire toestand is hij een onderbreking van de kring" | minor | "for the steady state" means "in that state". "voor" reads as "for the benefit of". | "in de stationaire toestand is hij een onderbreking van de kring" |
| 12 | Opgave 6(c), Controle, "dus de eerste stroom de condensator in is …" | minor | The noun phrase is clumsy, and TERMEN has "de beginstroom" for initial current. | "dus de beginstroom naar de condensator is …" |
| 13 | Opgave 6(d), statement, "de grootste lading … die de condensator kan bevatten" | minor | TERMEN: a capacitor "draagt" a charge, never "bevat". | "de grootste lading … die de condensator kan dragen" |
| 14 | Opgave 6(d), Stap "Lees het af", "valt er geen spanning over hem" and "hier bepaalt de deler $R_1$, $R_2$" | minor | "over hem" for a component is stiff ("erover"). "de deler" on its own is vague; the page already has "spanningsdeler". | "valt er aan het eind geen spanning over"; "hier bepaalt de spanningsdeler van $R_1$ en $R_2$ …" |
| 15 | Opgave 3(a), statement, "(De aantekeningen noemen de lagen in dit onderdeel "diëlektrische materialen" (dielectric materials); …)" | minor | This nests one bracket inside another, which the 8.01 model review flagged. | "(De aantekeningen noemen de lagen in dit onderdeel "dielectric materials", diëlektrische materialen; het zijn de lagen met weerstand.)" |
| 16 | Opgave 3(d), Stap "De wet van Gauss bij een grensvlak", "Neem een plat pillendoosje met vlakken met oppervlakte $A'$" | minor | "met" twice in a row reads stiffly. | "Neem een plat pillendoosje waarvan de vlakken de oppervlakte $A'$ hebben, dwars door een grensvlak, …" |
| 17 | Opgave 4(a), hint, "één voor elke weerstand die de stroom doorloopt" | minor | The subject is ambiguous: this can read as a resistance that runs through the current. | "één voor elke weerstand waar de stroom doorheen gaat" |
| 18 | Opgave 1(a), Stap "Controleer de eenheden", "een stroom per oppervlakte-eenheid, zoals een stroomdichtheid moet hebben" | minor | The ending does not fit grammatically ("zoals … moet hebben" has no object). | "een stroom per oppervlakte-eenheid, zoals bij een stroomdichtheid hoort" |
| 19 | Wat je uit de lessen nodig hebt, "Weerstanden in serie (in series) en parallel (in parallel) combineren als" | minor | "combineren als" calques "combine as". | "Voor weerstanden in serie (in series) en parallel (in parallel) geldt" |

Overall: a faithful and careful translation. Every answer box, unit, typing instruction, choice and listed mistake matches the English, and the circuit descriptions of Opgaven 4 to 6 (pole directions, branch order) are exact. There are no errors. The findings are two missing English brackets (spanningsval in the body, vervangingsweerstand), one wrong pronoun for "de weerstand", "voor" that should be "vóór", and a number of stiff phrases and calques.

English page: no physics or number slips found, and no plain-text maths beyond the items already known.

## Resolution (2026-12-03, by the translator)

All 19 minor findings applied:
1. "Als je de sleutel in het contactslot (ignition switch) van een auto omdraait".
2. Bracket "(potential drop)" moved to the 3(c) statement; removed from the 3(a) mistake hint.
3. Step title "De vervangingsweerstand (equivalent resistance)".
4. "Controleer dat hij de verwachte uitkomst geeft".
5. "vóór" in the three places (intro, 6(c) Het idee, 6(c) Stap).
6. "Druk de velden … uit in $V$"; "Druk dan elke takstroom uit in $U$".
7. "en neem aan dat het veld binnen de metalen platen nul is".
8. "vanwege de symmetrie voert elke batterij"; "in elke batterij minder spanning"; "die in elke batterij verloren gaat".
9. "maar parallel slechts".
10. "heeft de condensator dan gemeen met die weerstanden?"
11. "in de stationaire toestand is hij een onderbreking".
12. "dus de beginstroom naar de condensator is".
13. "die de condensator kan dragen".
14. "valt er geen spanning over" ("aan het eind" is already in the clause before it); "de spanningsdeler van $R_1$ en $R_2$".
15. "(… "dielectric materials", diëlektrische materialen; …)".
16. "Neem een plat pillendoosje waarvan de vlakken de oppervlakte $A'$ hebben, dwars door een grensvlak, …".
17. "één voor elke weerstand waar de stroom doorheen gaat".
18. "zoals bij een stroomdichtheid hoort".
19. "Voor weerstanden in serie (in series) en parallel (in parallel) geldt".

English changes (orchestrator's instruction), copied exactly into the Dutch: maths between dollar signs in the p3-e choices ($V$; the ε₀ parts stay plain text because they need a backslash), the p4-c choices ($R = r$, $R > r$, $R = 2r$, $R > 2r$), the p6-d choices ($R_1$, $R_2$, $R_3$; "Cε" stays plain text), the Step titles "Branch currents in terms of the potential of $T$" and "The junction rule at $T$", and the Formula label "Junction rule at $T$". The p2-b Answer label "Area of wire 1 / area of wire 2 =" became "Area of wire 1 divided by area of wire 2:" (Dutch "Oppervlakte van draad 1 gedeeld door die van draad 2:"), because dollar signs there would bring in new symbols A₁, A₂. data/symbols.json: a meaning for T scoped to 8-02-problem-set-5 (the top junction). calcs: the `shown` of p4-equal now quotes ", and the parallel circuit wins" so that it points to one place. translatedFrom updated to "1ba4dedc191c".

parity.py: OK. spotcheck.py: 3 hits, all accepted or false positives (weerstand (resistor), vak (onze toevoeging), emk (serie)). status: draft.

Orchestrator, 2026-12-03: fix pass, English changes, the symbol meaning for T and the calcs `shown` change checked (git diff, parity.py); the reworded p2-b label is accepted; `status: reviewed`.
