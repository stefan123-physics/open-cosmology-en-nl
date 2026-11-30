Reviewer: Claude Opus 5.5. Pair: content/year-0/hs-7/colours-of-stars.mdx / content-nl/year-0/hs-7/colours-of-stars.mdx.

Review of 2026-11-30 (language and meaning; formulas, components and numbers were checked by script). Checked with care: Wien's law and the Stefan–Boltzmann law (decision 2: "de wet van Stefan en Boltzmann", "de verschuivingswet van Wien" as in lesson 7.2), "lichtkracht" (term extract), every quiz question, choice and explanation ("drie keer zo grote straal", "Hoeveel keer zo groot is de lichtkracht"), the flashcards, the Sirius A/B worked example, the spectral-class table, "hoofdreeks", "reuzen en superreuzen", "witte dwergen", "diagram van Hertzsprung en Russell" / "HR-diagram", "10,000" as "10 000", decimal commas in the HR caption, L_Sun kept as a symbol name (STIJL §3).

Translator's questions:
- "Betelgeuze": the established Dutch spelling of the star's name (as "Galilei" for Galileo, STIJL §3). Correct; keep it.
- OBAFGKM mnemonic kept in English and marked "het Engelse": right. A mnemonic only works in its own language, and there is no standard Dutch one; translating it would lose the initials.
- "(of spectraalklasse, spectral class)": an English gloss inside a bracket that already holds a Dutch alternative reads awkwardly, and it is not the first use of the term (the heading "Spectraalklassen" and the section under it come first). See finding 1.
- Plot labels on a phone: the curve labels are no longer than the English ("R = 100 zonsstralen" 19 against 17 characters; the others equal), and the point label "Zon" is shorter. The xLabel "oppervlaktetemperatuur T (1000 K)" is 3 characters longer than the English and its first word cannot break; axis labels are drawn by the plotting library and are not checked by content:check, so check it in `npm run test:labels` at 320 px; if it is cut off, "temperatuur T (1000 K)" is enough, since the caption says it is the surface temperature. "zonsstraal" (like "zonsmassa") is a good choice: "zonnestraal" would mean a sunbeam.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Spectral classes, "zette de klassen in de volgorde"; HR diagram, "(of spectraalklasse, spectral class)" | minor | Bracket not at the first prose use and awkward inside an "of" bracket (see above). | "zette de spectraalklassen (spectral classes) in de volgorde die nu nog wordt gebruikt"; later "(of hun spectraalklasse)" |
| 2 | Introduction, "Deze kleuren zijn geen toeval van het oog" | minor | Calque of "not an accident of the eye". | "Deze kleuren zijn geen gezichtsbedrog" |
| 3 | Stars glow like black bodies, "gedraagt zich heel erg als een zwart lichaam" | minor | "heel erg" is colloquial. | "gedraagt zich vrijwel als een zwart lichaam" |
| 4 | Caption of the first graph "Het spectrum van het zwarte lichaam van een ster"; In visible light "onder elke kromme van het zwarte lichaam" | minor | "het zwarte lichaam van een ster" suggests the star owns a black body; English "black-body spectrum/curve". | "Het zwartelichaamsspectrum van een ster"; "onder elke zwartelichaamskromme" (as "zwartelichaamsstraling" in the term list) |
| 5 | Sirius worked example and quiz 4: "Sirius en zijn kleine begeleider", "Sirius B is aan zijn oppervlak", "Hij staat", "Hij is piepklein" | minor | Every other star on the page is "ze/haar" (de ster), including Betelgeuze ("zou ze ... opslokken"); Sirius alone is "hij/zijn". Choose one; "ze/haar" matches the rest of the page. | "Sirius en haar kleine begeleider"; "Sirius B is aan haar oppervlak"; "Ze staat heel ver weg"; "Ze is piepklein: ... dus haar oppervlakte ..." (and "haar straal", "haar licht" in the explanation) |
| 6 | Worked example, step "In zichtbaar licht", "maar die van Sirius B ligt veel verder weg" | minor | "verder weg" next to a star reads as distance; English "much further out" means further into the ultraviolet. | "maar die van Sirius B ligt veel verder in het ultraviolet" |
| 7 | Same step, "maar maar ongeveer 6 %" | minor | "maar maar" doubled. | "maar slechts ongeveer 6 %" |
| 8 | HR diagram, "zette Ejnar Hertzsprung, en in 1913 Henry Norris Russell, elk sterren uit naar hun lichtkracht tegen hun temperatuur" | minor | "sterren uitzetten naar" is not idiomatic; one plots a quantity against another. | "zetten Ejnar Hertzsprung (in 1911) en Henry Norris Russell (in 1913) elk de lichtkracht van sterren uit tegen hun temperatuur (of spectraalklasse)" |
| 9 | Main sequence list, "Sirius B is er een." | minor | Numeral needs the accent. | "Sirius B is er één." |
| 10 | Callout, "Temperaturen meten uit spectra is hoe de kosmologie leerde" | minor | Calque of "is how". | "Door temperaturen uit spectra te meten, leerde de kosmologie dat het heelal ooit heet en dicht was." |
| 11 | leadsTo, "leidt het spectrum van het zwarte lichaam af en de T⁴-wet die …" | minor | The separable verb "afleiden" splits off before the second object. | "De statistische fysica leidt het zwartelichaamsspectrum en de T⁴-wet af die deze les op sterren toepast: …" |

The meaning, physics and numbers carry over exactly: the quiz choices keep their truth values, and the size, luminosity and temperature reasoning is stated correctly in Dutch. The findings are language points only. The most visible are the switch to "hij" for Sirius, "verder weg" for a peak that lies further into the ultraviolet, and the awkward "spectral class" bracket.

## Resolution (2026-11-30, by the translator)

All 11 minor findings fixed (no errors were found); Sirius is "ze/haar" like the other stars, "Betelgeuze" and the English mnemonic kept, the axis label shortened to "temperatuur T (1000 K)". Status set to reviewed.
