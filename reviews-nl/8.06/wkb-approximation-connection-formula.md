Reviewer: Opus. Pair: content/year-3/8.06/wkb-approximation-connection-formula.mdx / content-nl/year-3/8.06/wkb-approximation-connection-formula.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, four flashcards, the leadsTo string), every heading, all fifteen Formula labels, the opening, "De WKB-vergelijking", "De WKB-oplossingen", "Wanneer is ze geldig?", "Een aansluitformule en een quantisatieregel", the worked example (problem and three steps) and the summary. Meaning, order, physics and numbers match the English; no sentence is left out or added. Directions and comparisons are kept: "beweging naar rechts of naar links", "een naar rechts lopende plus een naar links lopende golf", "een groeiende exponentiële functie … plus een afnemende exponentiële functie", "waar het langzaam beweegt en meer tijd doorbrengt", "met het toegestane gebied links en het verboden gebied rechts", "een zuivere afnemende exponentiële functie voorbij het keerpunt legt de in fase verschoven cosinus vóór het keerpunt vast, en een oscillatie vóór het keerpunt legt de groeiende exponentiële functie erna vast, maar geen van beide werkt omgekeerd", "de aantekeningen tekenen de eerste van rechts naar links", "Alleen de sinusterm is nul bij $x = 0$", "de afwijkingen worden kleiner naarmate $n$ groeit". The quiz keeps its choices in order; the right one stays right and the wrong ones stay wrong.

Relative clauses checked for reversal: "een niet-lineaire …, waarvan je de oplossingen niet mag optellen", "het verboden gebied nodig, waar de golffunctie afneemt", "vlak bij het keerpunt, waar de potentiaal lineair is", "de grondtoestand, waarvan de golffunctie maar $3\pi/4$ aan fase bevat", "de golffunctie …, en haar fase loopt van 0 tot iets meer dan $n\pi$", "de $n$ knopen (nodes) die de $n$-de toestand moet hebben", summary "bij keerpunten, die door aansluitformules worden overbrugd". None is reversed.

`\text{}` in tex: `\text{or}` → `\text{of}`, `\text{beyond }` → `\text{voorbij }`, `\text{before }` → `\text{vóór }`; all right, and nothing else in any tex or inline maths changed (checked by diff).

parity.py: `wkb-approximation-connection-formula: OK`. spotcheck.py: one hit, line 42 label "De vergelijking voor S" (maths as plain text); the English label "The equation for S" has the same plain S, so the Dutch copies it correctly (rule: report, do not fix the English). No em dashes; "Bepaal" in the problem; no "hen".

Numbers in prose: "2,3203; 4,0818 en 5,5172", "2,3381; 4,0879 en 5,5206", "0,76%; 0,15% en 0,06%", "(WKB: 1,40 peV)", "(WKB: 13,6 μm)" are in Dutch notation with semicolons; numbers inside $…$ are unchanged.

Terms asked about:
- "de aansluitformule (connection formula)" (main list), "het keerpunt (turning point)" (TERMEN 8.05 PS11), "de Airyfunctie (Airy function)" (main list): accepted, brackets at first use (summary, summary, body line 92).
- "de quantisatieregel (quantization rule)" (summary) and "de quantisatievoorwaarde (quantization condition)" (label line 110): accepted; the English uses both words and each gets its own bracket. "een quantisatievoorwaarde van Bohr en Sommerfeld" (line 112): accepted (decision 1, two names). The flashcard's "een voorwaarde van het type van Bohr en Sommerfeld" for "a Bohr–Sommerfeld-type condition" is accepted.
- "de basis-WKB-oplossing (basic WKB solution)", "de semiklassieke ontwikkeling (semiclassical expansion)": accepted. Recasting line 58 so that the bracket does not stand before the transcript citation was right.
- "de groeiende / afnemende exponentiële functie (growing / decaying exponential)": accepted, consistent with "de lokale afnameconstante" and "de afnamelengte" of the previous lesson.
- "aansluiten" (de afnemende oplossing sluit aan op …), "de aangesloten golffunctie": accepted.
- "de voorfactor" does not occur on this page.
- Also accepted: "de vergelijking van Schrödinger (Schrödinger equation)", "de lokale golflengte van De Broglie (local de Broglie wavelength)", "de kinetische energie (kinetic energy)", "de potentiaal (potential)", "de harde wand (hard wall)", "de lokale impuls (local momentum)", "de golffunctie (wavefunction)", "de vlakke golf (plane wave)", "de storingstheorie (perturbation theory)", "de kansdichtheid (probability density)", "de kansstroom (probability current)", "de energie-eigentoestand (energy eigenstate)", "gebonden toestanden (bound states)", "de grondtoestand (ground state)", "knopen (nodes)", "het linkerlid", "homogeen krachtveld", "pico-elektronvolt".
- Brackets: all at the first use from the top, none in quiz choices or asides, none stacked, none before a citation bracket.

| # | Line | Kind | Dutch text | Problem | Suggested Dutch |
|---|---|---|---|---|---|
| 1 | 44 | minor | "en voor een potentiaal die langzaam varieert, zou hij klein moeten blijven" | The comma between the relative clause and the verb "zou" breaks the sentence; Dutch does not put a comma there. | "en voor een potentiaal die langzaam varieert zou hij klein moeten blijven" |
| 2 | 74 | minor | "dwingt $J$ constant te zijn" | Calque of "forces J to be constant". | "dus volgt uit het behoud van waarschijnlijkheid, $\partial\rho/\partial t + dJ/dx = 0$, dat $J$ constant moet zijn" |
| 3 | 76 | minor | heading "Wanneer is ze geldig?" | "ze" has no clear antecedent: the paragraph just before ends with $J$, "energie-eigentoestand" and "behoud"; the English "it" is the approximation. | "Wanneer is de benadering geldig?" |
| 4 | 92 | minor | "(hier met $\lambda = \hbar/p$; de aantekeningen houden de $2\pi$)" | "houden de $2\pi$" is not idiomatic for "keep the 2π". | "de aantekeningen houden de $2\pi$ aan" or "de aantekeningen nemen de $2\pi$ mee" |
| 5 | 102 | minor | "De vreemd ogende $-\pi/4$ is wat de aansluiting laat werken." | Calque of "is what makes the connection work". | "Juist de vreemd ogende $-\pi/4$ zorgt ervoor dat de aansluiting werkt." |
| 6 | 104 | minor | "Laat $V(x)$ een harde wand hebben bij $x = 0$ en onbegrensd stijgen voor $x > 0$." | Calque of "Let V(x) have …". | "Neem een potentiaal $V(x)$ met een harde wand bij $x = 0$ die voor $x > 0$ onbegrensd stijgt." |
| 7 | 134 | minor | "nauwkeurig tot beter dan 1%" | Word order of "accurate to better than 1%" is English. | "tot op beter dan 1% nauwkeurig" |

## Resolution (2026-12-04, by the translator)

All seven findings fixed as suggested:
1. Comma removed: "en voor een potentiaal die langzaam varieert zou hij klein moeten blijven".
2. "dus volgt uit het behoud van waarschijnlijkheid, $\partial\rho/\partial t + dJ/dx = 0$, dat $J$ constant moet zijn".
3. Heading now "Wanneer is de benadering geldig?".
4. "de aantekeningen houden de $2\pi$ aan".
5. "Juist de vreemd ogende $-\pi/4$ zorgt ervoor dat de aansluiting werkt."
6. "Neem een potentiaal $V(x)$ met een harde wand bij $x = 0$ die voor $x > 0$ onbegrensd stijgt."
7. "tot op beter dan 1% nauwkeurig".

No tex, cite, at, digit or inline maths changed; status stays draft. parity.py: OK.
