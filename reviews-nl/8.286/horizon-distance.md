# Review: horizon-distance (Dutch)
Reviewer: Opus, fresh session (side by side with English). Date: 2026-11-30.
Translated from English hash: 344ce65faeec

| # | Place | Problem | Suggested fix | Kind (meaning / number / term / bracket / maths / style) |
|---|---|---|---|---|
| 1 | Body, "Definitie", second sentence | "Met "fysische" (of **eigen**) afstand (proper distance)" gives "eigen afstand" (two words). TERMEN.md's main list has "de eigenafstand" for proper distance (still open decision 13, so STIJL §2 says copy the main list exactly). | "Met "fysische afstand" (of **eigenafstand**, proper distance) bedoelen we de afstand die nu gemeten wordt met linialen die stilstaan ten opzichte van de materie in de buurt." | term |
| 2 | Quiz 1, explanation | "de huidige (eigen) afstand": same split form as #1. | "Het is de huidige afstand (eigenafstand) van de verste materie waarvan het licht sinds de oerknal tijd heeft gehad om ons te bereiken." | term |
| 3 | Body, "De berekening", "Voor het vlakke materiegedomineerde heelal" | First use of the subject term "matter-dominated" in the page body has no English term in brackets (D6). | "Voor het vlakke materiegedomineerde (matter-dominated) heelal geldt $a = b\,t^{2/3}$:" | bracket |
| 4 | Body, "De berekening", "een coördinaatafstand $x_\text{max} = …$" | First use of the subject term "coordinate distance" (in TERMEN.md) has no English term in brackets. | "heeft het een coördinaatafstand (coordinate distance) $x_\text{max} = \int_0^{t_0} c\,dt/a(t)$ afgelegd." | bracket |
| 5 | Body, "Was alles ooit met elkaar in contact?", "groeien de terugwijksnelheden ($H = 2/(3t)$) onbegrensd" | First use of the subject term "recession velocities" has no English term in brackets. The term is also not in TERMEN.md, so STIJL §2 asks the translator to add it there. | "groeien de terugwijksnelheden (recession velocities) ($H = 2/(3t)$) onbegrensd", or to avoid two brackets in a row: "groeien de terugwijksnelheden (recession velocities, $H = 2/(3t)$) onbegrensd"; add "recession velocity \| de terugwijksnelheid" to TERMEN.md. | bracket |

Verdict: 5 findings (2 term, 3 bracket); none changes meaning. Meaning, numbers ("29 miljard lichtjaar", "9,7 miljard lichtjaar", digits as in English), maths and component attributes all match; `npm run content:check` passes with 0 errors and 0 warnings.

## Notes (not findings)

- Heading "Did everything start in contact?" became "Was alles ooit met elkaar in contact?" ("ever" rather than "at the start"). The section's first question says the same, so the meaning holds; "Was alles in het begin met elkaar in contact?" would be closer.
- The link text "coördinatensnelheid van het licht" carries no English term in brackets; acceptable inside a link, and the term is not in TERMEN.md.
- "kosmische tijd" in the y/x labels and "singulariteit", "inflatie" without brackets: fine (labels; words nearly the same as the English).
- "Hubble-lengte" follows TERMEN.md's spelling, which waits on open decision 1.

## Resolution (2026-11-30, by the translator, Account A)

All 5 findings fixed as suggested: "eigenafstand" as one word in the body (#1) and the quiz explanation (#2); English terms in brackets at first use for matter-dominated (#3), coordinate distance (#4) and recession velocities (#5, put together with the existing bracket: "(recession velocities, $H = 2/(3t)$)"). "terugwijksnelheid" (recession velocity) goes into Account A's section of TERMEN.md once that file is on `nl/a`, with "maatstaf" (figure of merit) and "coördinatensnelheid van het licht". Status set to reviewed. The owner's spot check (DUTCH-PLAN.md §6 step 5) is still open.
