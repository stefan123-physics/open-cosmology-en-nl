Reviewer: Opus. Pair: content/year-4/8.09/potential-flow.mdx / content-nl/year-4/8.09/potential-flow.mdx.

What I checked: title, summary, quiz (choices in English order, still right or wrong in the same way), flashcards, leadsTo, every paragraph of the body, Formula labels, the plot's labels and caption, the worked example and the bracketed notes on the slips in the notes (the sign of the shift of $\phi$, $\theta \to \pi - \theta$, the non-commuting total derivative, "behouden langs baanlijnen"), side by side with the English. The physics wording is right throughout: "de puntbron $1/r$ valt af: haar stroming wijst recht uit de bol naar buiten", "anderhalf keer zo snel als de stroming" (half again as fast), "het hoogst ... in het voorste en het achterste stuwpunt", "een element zonder vorticiteit" (only the weaker statement), "die naam is van ons". Numbers in prose use the decimal comma; maths keeps the point ($\Gamma = 0.5$). No em dashes, no control characters, no stand-alone English `\text{}` words. parity.py: OK.

Terms: de potentiaalstroming, de snelheidspotentiaal, rotatievrij, onsamendrukbaar, de puntbron, de potentiaalwervel, de uniforme stroming, het stuwpunt, de stroomlijn, de baanlijn (flow lines), het vloeistofelement, de grenslaag, het zog (wakes), de weerstandskracht (drag, fluids), de rotatie (curl), het fluïdum / de ideale vloeistof (orchestrator decision): all as in TERMEN. Brackets checked from the top (summary included): each at the first use, none directly before another bracket, none inside an aside or link text. Pronouns: de vergelijking ... haar vorm, de puntbron ... haar/ze, de dipool ... hij/zijn, de stroming ... ze, de druk ... hij, het drukpatroon ... zijn: all right.

spotcheck.py:
- line 3 "after 'de grafiek': ... zijn van onszelf": "zijn" is the plural verb ("het uitgewerkte voorbeeld en de grafiek zijn van onszelf"). No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "Voor een bol met straal $R$ ... voldoet een dipool (dipole) bij de uniforme stroming opgeteld aan de randvoorwaarde" | minor | The participle phrase "bij de uniforme stroming opgeteld" between subject and verb reads clumsily. | "voldoet de uniforme stroming plus een dipool (dipole) aan de randvoorwaarde (boundary condition) met $A = R^3/2$" |
| 2 | Summary, last sentence: "voor de oplossing is viscositeit (viscosity) nodig" | minor | "the resolution" (of the paradox) as "de oplossing" reads as the solution of the flow equations, on a page full of solutions. | "voor de verklaring is viscositeit (viscosity) nodig" |
| 3 | Stroming om een bol, paragraph 1: "Op hetzelfde neer komt, en eenvoudiger is: houd de bol stil ...; de twee snelheidsvelden verschillen alleen met de constante $-\vec u$." | minor | Inverted, translated-sounding opening; "verschillen met" means "differ from", not "differ by". | "Gelijkwaardig, en eenvoudiger: houd de bol stil ...; de twee snelheidsvelden verschillen alleen een constante $-\vec u$." |
| 4 | De druk op de bol: "houdt $P + \tfrac12\rho v^2$ zijn waarde van het oneindige" | minor | "zijn waarde van het oneindige" is not idiomatic. | "heeft $P + \tfrac12\rho v^2$ de waarde die het in het oneindige heeft" |
| 5 | Is de stroming echt rotatievrij?, "dus een element zonder vorticiteit krijgt er nooit een" (also flashcard 5) | minor | "er ... een" counts an uncountable quantity (calque of "never gains any"). | "dus een element zonder vorticiteit krijgt nooit vorticiteit" |
| 6 | Last paragraph before the summary: "Als je de vloeistof ideaal houdt" | minor | Fluid in general is "het fluïdum" (orchestrator decision); "de ideale vloeistof" is only the fixed term. | "Als je het fluïdum ideaal houdt" |

A careful, faithful translation: every sentence is there, the physics and the bracketed corrections of the notes are rendered exactly, and the terms match the fluid pages before it. The findings are small matters of idiom.

## Resolution (2026-12-05, by the translator)

1. Applied: "voldoet de uniforme stroming plus een dipool (dipole) aan de randvoorwaarde (boundary condition) met $A = R^3/2$".
2. Applied: "voor de verklaring is viscositeit (viscosity) nodig".
3. Applied: "Gelijkwaardig, en eenvoudiger: houd de bol stil ...; de twee snelheidsvelden verschillen alleen een constante $-\vec u$."
4. Applied: "heeft $P + \tfrac12\rho v^2$ de waarde die het in het oneindige heeft".
5. Applied in the body and in flashcard 5: "krijgt nooit vorticiteit".
6. Applied: "Als je het fluïdum ideaal houdt" (orchestrator decision).

parity.py: OK. No control characters, no em dashes. translatedFrom equals nl:hash. status: draft.
