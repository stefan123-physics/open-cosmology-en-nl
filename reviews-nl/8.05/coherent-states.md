Reviewer: Opus. Pair: content/year-3/8.05/coherent-states.mdx / content-nl/year-3/8.05/coherent-states.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the fourteen Formula labels and the `\text{}` words (`\text{als }`, `\text{ commuteert met }`, `\text{ en }` translated; `\text{Re}`, `\text{Im}` kept as notation), the reminder on $a_H$, the translation operator, the displaced ground state and its energy, the constant uncertainties, the Poisson distribution and the energy spread, the general coherent state and its time evolution, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right: "zonder correctie van Baker, Campbell en Hausdorff", "Een operator werkt van beide kanten op een andere operator", "dezelfde vorm naar rechts verschoven", "blijft op alle tijdstippen een gelijkheid" (saturated, as settled on 2026-12-04), "zodat de annihilatieoperatoren naast de grondtoestand staan en die vernietigen", "een half miljoen ... (het college zegt, losjes, een miljoen)", "Op een totale fase na". The bracket for "turning point" in the last step is placed so that nothing is stacked (the English aside became a clause), and "zie transcript, pagina 20" avoids a bracket after the bracketed terms. The leadsTo is a plain string; "Geknepen toestanden" is TERMEN's "de geknepen toestand". parity.py: OK.

spotcheck.py: one hit, line 44, the label "x en p verschuiven" has maths as plain text. It copies the English label "Translating x and p"; not a finding on the Dutch (see the note below).

Points the translator asked about:
- "translaties" ("Twee translaties commuteren"): fine without a bracket; "translatieoperator (translation operator)" in the summary already gives the English, and "translatie" is the ordinary Dutch word (TERMEN 18.02 "de eenparige translatie").
- "creatiedeel": its first use is "Om het creatiedeel en het annihilatiedeel te scheiden" (De coherente toestand in de energiebasis). "creation operator" is otherwise only in a Formula label, so the bracket belongs there in the prose (finding 7). "annihilatiedeel" needs none: "annihilatieoperator (annihilation operator)" is in the summary.
- BCH label "Formule van Baker, Campbell en Hausdorff, speciaal geval": correct (decision 2, three names with "en"); "speciaal geval" is normal Dutch maths. No English bracket needed, the names are the same. Keep.
- "de Gaussische functie": correct Dutch, and used the same way in the Dutch Lesson 12 page, but TERMEN's main list has "de Gaussfunctie ?" and the reviewed Lesson 2 page (one-d-spectrum-variational) writes "Gaussfunctie (Gaussian)". See the term recommendation; not a finding on this page, which is consistent in itself.
- "een tik" for "kick": acceptable, and it matches TERMEN's "de tik" (18.03, kick). "een zetje" would be equally natural; "een stoot" (impulse, decision 6) is also apt here, since the kick is a momentum change. Keep "een tik".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary: "In het Heisenbergbeeld oscilleert haar plaats als x₀ cos ωt en veranderen haar onbepaaldheden (uncertainties) nooit" | minor | The English "its" is the coherent state, which is masculine (de toestand: hij/zijn, binding); "haar" attaches it to "de Gaussische functie" instead. | "In het Heisenbergbeeld (Heisenberg picture) oscilleert zijn plaats als x₀ cos ωt en veranderen zijn onbepaaldheden (uncertainties) nooit" |
| 2 | Summary: "dus de Gaussische functie beweegt zonder uit te dijen"; Coherente tijdsevolutie: "zoals een vrij golfpakket (wave packet) uitdijt" | minor | "uitdijen" is the word for the expanding universe; a spreading wave packet or pulse "loopt uit" (TERMEN, 8.03: "de puls loopt uit"). | "dus de Gaussische functie beweegt zonder uit te lopen"; "zoals een vrij golfpakket (wave packet) uitloopt" |
| 3 | De coherente toestand bij t = 0: "Ze is geen plaatseigentoestand; ze is genormeerd (normalised) ..., en haar golffunctie is ..." | minor | The subject is the coherent state $\tilde\psi$ (de toestand: hij/zijn); the next section correctly says "dus hij verandert in de tijd". | "Hij is geen plaatseigentoestand; hij is genormeerd (normalised) omdat $T_{x_0}$ unitair is, en zijn golffunctie is ..." |
| 4 | Quiz 3, choices: "Hij vermenigvuldigt haar met $\alpha$", "Hij verlaagt haar aantal met één", "Hij vermenigvuldigt haar met $\alpha^*$" | minor | "haar" refers to the coherent state (masculine). | "Hij vermenigvuldigt hem met $\alpha$", "Hij verlaagt zijn aantal met één", "Hij vermenigvuldigt hem met $\alpha^*$" |
| 5 | Same section: "breng je de translatieoperatoren naar de operator en reken je in de grondtoestand" | minor | "reken je in de grondtoestand" is vague for "evaluate in the ground state". | "breng je de translatieoperatoren naar de operator en neem je de verwachtingswaarde in de grondtoestand" |
| 6 | Coherente tijdsevolutie: "Kwadrateer voor de breedte $\hat x_H(t)$:" | minor | The word order makes "de breedte $\hat x_H(t)$" read as one phrase ("the width $\hat x_H(t)$"). | "Voor de breedte kwadrateer je $\hat x_H(t)$:" |
| 7 | De coherente toestand in de energiebasis: "Om het creatiedeel en het annihilatiedeel te scheiden" | minor | "creation" never gets its English bracket on the page (otherwise only in the label "Coherente toestand uit creatieoperatoren"). | "Om het creatiedeel (creation part) en het annihilatiedeel te scheiden" |
| 8 | Same section, last paragraph: "toch is het, vergeleken met ..., klein met dezelfde grote factor $x_0/d_0$ (op $\sqrt{2}$ na)" | minor | "klein met een factor" is a calque of "small by a factor". | "toch is het, vergeleken met de gemiddelde energie boven de grondtoestand, $\frac{1}{2}m\omega^2x_0^2$, dezelfde grote factor $x_0/d_0$ kleiner (op $\sqrt{2}$ na)" |
| 9 | De algemene coherente toestand: "Een complexe $\alpha$ zet de Gaussische functie dus op haar plaats" | minor | "iemand op zijn plaats zetten" is the idiom for putting someone in their place (a rebuke); the English only means "positions it". | "Een complexe $\alpha$ bepaalt dus waar de Gaussische functie staat en geeft haar ook een tik." |
| 10 | Uitgewerkt voorbeeld, Opgave: "Vind voor $\psi_\alpha$ met ..." | minor | "Vind" for "find" is a calque in a problem statement. | "Bepaal voor $\psi_\alpha$ met ..." |

Note for the English page (plain-text maths): the summary writes its formulas as plain text (exp(−ip̂x₀/ħ), x₀ cos ωt, d₀² = ħ/mω, αe^(−iωt) ...); the label "Translating x and p" and the headings "Reminder: a and a† in the Heisenberg picture" and "The coherent state at t = 0" have plain maths; the Formula label "What α encodes" has a plain α. The Dutch copies all of them, as it should.

Overall: an accurate translation with no meaning, physics, maths or number errors; the translation operator, the Poisson distribution, the energy spread and the general coherent state are correctly explained, and the terms match TERMEN and the reviewed 8.05 pages. The findings are language points: the coherent state switches to feminine pronouns in three places, "uitdijen" for a spreading packet, the missing bracket for "creation", and a few calques ("klein met een factor", "op haar plaats zetten", "Vind").

## Resolution (2026-12-04, by the translator)

1. Applied: "oscilleert zijn plaats ... veranderen zijn onbepaaldheden".
2. Applied: "zonder uit te lopen" and "zoals een vrij golfpakket (wave packet) uitloopt".
3. Applied: "Hij is geen plaatseigentoestand; hij is genormeerd ..., en zijn golffunctie".
4. Applied: quiz 3 choices "hem", "zijn aantal", "hem".
5. Applied: "en neem je de verwachtingswaarde in de grondtoestand".
6. Applied: "Voor de breedte kwadrateer je $\hat x_H(t)$:".
7. Applied: "Om het creatiedeel (creation part) en het annihilatiedeel te scheiden".
8. Applied: "dezelfde grote factor $x_0/d_0$ kleiner (op $\sqrt{2}$ na)".
9. Applied: "Een complexe $\alpha$ bepaalt dus waar de Gaussische functie staat en geeft haar ook een tik."
10. Applied: "Bepaal voor $\psi_\alpha$ ...".

Term note: "de Gaussische functie" kept, by orchestrator decision (the form most 8.05 pages use).

parity.py: OK. spotcheck.py: one hit, line 44, label "x en p verschuiven" (plain maths copied from the English label "Translating x and p"; not a Dutch finding). status: draft.
