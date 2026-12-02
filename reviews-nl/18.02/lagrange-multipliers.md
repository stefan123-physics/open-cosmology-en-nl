Reviewer: Opus. Pair: content/year-1/18.02/lagrange-multipliers.mdx / content-nl/year-1/18.02/lagrange-multipliers.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, two leadsTo lines), every heading, the seven Formula labels, the worked example (problem and three steps), the cosmology Callout and the summary. Meaning, order and maths match the English; the quiz choices keep the English order and stay right or wrong in the same way. Terms follow TERMEN.md and the earlier 18.02 pages: "de multiplicatoren van Lagrange (Lagrange multipliers)", "de hyperbool (hyperbola)", "de oorsprong (origin)", "de hoogtelijnenkaart (contour plot)", "de niveaulijn (level curve)", "de raaklijn (tangent line)", "de normaalvectoren (normal vectors)", "de gradiënten (gradients)", "het stelsel lineaire vergelijkingen (linear system)", "de eenheidsvector (unit vector)", "het zadelpunt (saddle point)", "de tweede-afgeleidetest (second derivative test)", "het uitproduct (cross product)", "de stationaire punten (critical points)" (as on critical-points-and-least-squares and second-derivative-test), "de zwartelichaamsstraling (black-body radiation)", "de kosmische achtergrondstraling (cosmic microwave background)". Each bracket stands at the term's first use in the body. Pronouns are right: "los je haar op", "als ze te ingewikkeld is" (de nevenvoorwaarde), "Hij heet multiplicator" (de multiplicator), "verandert ze niet" (de functie $f$), "hij staat loodrecht" (de gradiënt), "in haar fundament" (de statistische fysica).

Points the orchestrator asked about:
- "de nevenvoorwaarde" for constraint: right, and the better choice here. In optimisation ("minimaliseer f onder de nevenvoorwaarde g = c") it is the standard Dutch word, and the 18.01 pages (max-min-problems, related-rates, newtons-method, Problem Set 8) already use it. "De dwangvoorwaarde" belongs to mechanics (constraint forces, Lagrangian mechanics); TERMEN.md row 125 should name "de nevenvoorwaarde" as the term in calculus and optimisation (18.01, 18.02) and keep "de dwangvoorwaarde" for mechanics.
- "de niveauverzameling" for level set: right; it is the usual Dutch mathematical term, and it keeps the distinction from "de niveaulijn" (level curve) and "het niveauoppervlak" (level surface, gradient page), as the English does. Add it to TERMEN.md.
- Brackets merged with citations ("(saddle point; transcript, pagina's 6, 11; …)", "(Lagrange multipliers; pagina 1)", "(linear system; pagina 7; …)"): acceptable and readable, and better than two brackets in a row. The English term comes first and is separated by a semicolon, so it cannot be mistaken for part of the citation. Keep it, and apply it the same way on other pages.
- `\text{minimise }` and `\text{subject to}`: stand-alone English words in a formula, which STIJL §3 says are translated; earlier 18.02 pages translated theirs (planes-and-linear-systems, matrices, differentials-and-chain-rule), so content:check allows it. `A_{\text{base}}` is a subscript label and stays.

Spot-check script: one hit, line 54, the label "Een stelsel lineaire vergelijkingen voor x en y" with x and y as plain text. The English label "A linear system for x and y" has them as plain text too, so this is not a finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Een voorbeeld: het dichtst bij de oorsprong, Formula "Het probleem" | minor | Stand-alone English words in `\text{}`: "minimise" and "subject to" (STIJL §3). | `\text{minimaliseer } f(x, y) = x^2 + y^2 \quad\text{onder de nevenvoorwaarde}\quad g(x, y) = xy = 3` |
| 2 | Quiz 2, explanation, "$x$, $y$ en $\lambda$, met evenveel vergelijkingen" | minor | The English "matched by three equations" names the number; "evenveel" drops the word "three" (a number word the parity check may count). | "$x$, $y$ en $\lambda$, met drie vergelijkingen: …" |
| 3 | Een voorbeeld, "De afstand … minimaliseren is hetzelfde als haar kwadraat minimaliseren" | minor | "de afstand" is masculine (Woordenlijst: m.), so "haar" is the wrong pronoun. | "… is hetzelfde als het kwadraat ervan minimaliseren" |
| 4 | Een voorbeeld, "Daar **raakt** de cirkel aan de hyperbool" | minor | The English bold term "tangent" has no English bracket; it is the key idea of the section (the bracket comes only with "raaklijn (tangent line)" two sentences later). | "Daar **raakt** de cirkel aan de hyperbool (tangent)" |
| 5 | De vergelijkingen van Lagrange, "afhankelijk van of de gradiënten dezelfde kant op wijzen" | minor | "afhankelijk van of" is clumsy Dutch. | "afhankelijk van de vraag of de gradiënten dezelfde kant op wijzen" (or "naargelang de gradiënten …") |
| 6 | De vergelijkingen oplossen, "en op de figuur is $\nabla f$ inderdaad twee keer $\nabla g$" | minor | A thing is shown "in" a figure in Dutch, not "op". | "en in de figuur is $\nabla f$ inderdaad twee keer $\nabla g$" |
| 7 | Minimum of maximum?, "Wat overblijft is de **waarden vergelijken** van $f$ in alle oplossingen" | minor | Word order: the object is split from its verb, which reads as translation-ese. | "Wat overblijft, is de waarden van $f$ in alle oplossingen **vergelijken**, of meetkundig redeneren" |
| 8 | Callout, "gebruikt multiplicatoren van Lagrange in haar fundament" and "Zo komt de temperatuur binnen" | minor | Two calques ("at its foundation", "how temperature enters"). | "De statistische fysica (statistical physics) gebruikt multiplicatoren van Lagrange al in haar grondslagen: …" and "Zo komt de temperatuur in de theorie terecht, en dat leidt tot …" |

The translation is faithful and accurate, with good, consistent terms ("nevenvoorwaarde", "niveauverzameling", "middelpunt van de ingeschreven cirkel (incenter)") and correct brackets. The findings are small: the untranslated `\text{}` words in one formula, one dropped "three" and some phrasing that reads as translated.

## Resolution (2026-12-02, by the translator)

1. Applied: `\text{minimaliseer } f(x, y) = x^2 + y^2 \quad\text{onder de nevenvoorwaarde}\quad g(x, y) = xy = 3`. `A_{\text{base}}` stays.
2. Applied: "$x$, $y$ en $\lambda$, met drie vergelijkingen: …".
3. Applied: "is hetzelfde als het kwadraat ervan minimaliseren".
4. Applied, merged with the citation bracket that follows: "Daar **raakt** de cirkel aan de hyperbool (tangent; pagina's 2–3; aantekeningen, pagina 2)".
5. Applied: "afhankelijk van de vraag of de gradiënten dezelfde kant op wijzen".
6. Applied: "en in de figuur is $\nabla f$ inderdaad twee keer $\nabla g$".
7. Applied: "Wat overblijft, is de waarden van $f$ in alle oplossingen **vergelijken**, of meetkundig redeneren".
8. Applied: "gebruikt multiplicatoren van Lagrange al in haar grondslagen" and "Zo komt de temperatuur in de theorie terecht, en dat leidt tot …".

parity.py: OK. spotcheck.py: one hit, the label "Een stelsel lineaire vergelijkingen voor x en y", which matches the English label (not a finding). status: draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
