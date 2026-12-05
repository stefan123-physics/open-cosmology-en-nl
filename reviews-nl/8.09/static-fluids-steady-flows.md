Reviewer: Opus. Pair: content/year-4/8.09/static-fluids-steady-flows.mdx / content-nl/year-4/8.09/static-fluids-steady-flows.mdx.

What I checked: every sentence of the summary, quiz (choices in English order, still right or wrong in the same way), flashcards, leadsTo, body, labels, the caption, both worked examples and the cosmology callout, side by side with the English. The physics wording is right throughout: "de druk daalt gelijkmatig als je omhoog gaat", "neemt naar beneden toe met $\rho g$ per eenheid van diepte", "de energie per massa-eenheid", "(en van baan tot baan kan verschillen)", the bracketed note on the notes' stray half, "één deel op ongeveer 830 in $v^2$ (de helft daarvan in $v$)". Numbers in prose use the decimal comma (8,8 km; 7,3 km; 1,8 m; 0,5 / 4,5 / 7,5 kPa); maths keeps the point. The only stand-alone `\text{}` word ("or") is now "of". No em dashes, no control characters. parity.py: OK.

Terms: het fluïdum / de ideale vloeistof / het vloeistofelement (orchestrator decision), de stationaire stroming, de stroomlijn, de baanlijn for flow line (paths of elements), het stuwpunt, de pitotbuis, de schaalhoogte, de wet van Archimedes, het uitproduct, "de snelheid ten opzichte van de lucht" for airspeed (TERMEN), de cluster van sterrenstelsels, "een aanwijzing voor donkere materie" (TERMEN "direct evidence": aanwijzing): all as in TERMEN. Brackets checked from the top; each at the first use, none directly before another bracket, none in link text or an aside.

spotcheck.py:
- "bracket 'stroming (steady incompressible flow)' is not at the first use": the bracket marks the new term "stationaire onsamendrukbare stroming" at the first use of "onsamendrukbaar" in the body; "stationaire stroming (steady flow)" has its own bracket in the summary. No finding.
- line 99 "after 'de kromme' ... baanlijnen zijn": "zijn" is the verb. No finding.
- line 67 caption "maths as plain text ['J', 'K', 'm']": these are the units after `$R' = 287$`, as in English. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | "Stuwpunten en de pitotbuis", second paragraph "... en de hydrostatica in de stilstaande lucht van de buis ..." | minor | "hydrostatica" / "hydrostatisch evenwicht" never get an English-term bracket on the page (title, labels and callout title cannot hold one); this is the first prose use of the noun. | "... en de hydrostatica (hydrostatics) in de stilstaande lucht van de buis en in de vloeistof geeft $P_m$ op twee manieren" |
| 2 | "Stationaire stromingen", "Een buis die nauwer wordt": "Water op kamertemperatuur is bijna onsamendrukbaar" | minor | "very nearly" is weakened to "bijna". | "Water op kamertemperatuur is vrijwel onsamendrukbaar (pagina 117)." |
| 3 | "Stuwpunten en de pitotbuis", second paragraph "... waar de lucht met de snelheid van de vrije stroming (free-stream speed) langs gaat" | minor | Separable verb in a subordinate clause is written as one word. | "... waar de lucht met de snelheid van de vrije stroming (free-stream speed) langsstroomt." |

Note for the orchestrator (English page): no maths as plain text in Formula labels, Step or WorkedExample titles, the Callout title or the Plot caption.

Overall: a faithful and natural translation; every sentence is there in order, the quiz and flashcards say what the English says, and the terms follow TERMEN and the orchestrator's decisions. The three findings are one missing English-term bracket and two small wording points.

## Resolution (2026-12-05, by the translator)

1. Applied: "de hydrostatica (hydrostatics) in de stilstaande lucht van de buis".
2. Applied: "Water op kamertemperatuur is vrijwel onsamendrukbaar".
3. Applied: "... (free-stream speed) langsstroomt."

parity.py: OK. No control characters, no em dashes. translatedFrom unchanged ("21cb8126253f", equal to nl:hash). status: draft.
