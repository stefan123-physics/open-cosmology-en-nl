Reviewer: Opus. Pair: content/year-2/18.03/sinusoidal-input-response.mdx / content-nl/year-2/18.03/sinusoidal-input-response.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eleven Formula labels (including the translated `\text{argument van}`), the Plot labels and caption, the worked example and the summary. Meaning, order and maths match the English; the quiz choices keep their order and stay right or wrong in the same way. Terms follow the term extract and Lessons 1 to 6: "de stationaire oplossing / toestand (steady state)", "het transiënte deel (transient)", "de integrerende factor", "de particuliere oplossing", "de faseachterstand (phase lag)", "de poolvorm", "complexificeren", "de geleidbaarheid (conductivity)" as in linear-first-order-equations, "de reeksen van Fourier" (decision 1).

The translator's new choices:
- "de invoer (input)" / "de respons (response)": "invoer" matches the main list ("de stelling van de exponentiële invoer") and complex-exponentials; "de respons" is the usual Dutch systems word (systeemrespons, frequentierespons) and is used consistently (26 times on the two pages, plural "responsen"). Accepted; it should go into the term list. The main list's "responsfunctie" agrees; its alternative "impulsresponsie" for weight function does not, so that row should become "impulsrespons" if it is ever used.
- "de hoekfrequentie (angular frequency), ook cirkelfrequentie (circular frequency)": "hoekfrequentie" is what every earlier Dutch page uses for ω (8.02: 20+ times; damped-oscillations); "cirkelfrequentie" appears only here, as the translation of the English "(or circular)", which is correct and also a real Dutch term. Accepted.
- "Cartesisch werken (going Cartesian)": clear, with the bracket at its first use. Accepted.

Spot-check script: two hits. Line 27 "ervan" refers to the superposition statement, not to "de vergelijking": correct as it is. Line 37 "Oplossing met constante k": a real finding (1); the script missed the same problem in the label "Respons op cos ωt" (2).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Stationaire toestand en transiënt deel, Formula label "Oplossing met constante k" | minor | The English label has `$k$`; the Dutch has a plain k (maths as plain text, content:check fails, read-aloud says the letter as a word). | `label="Oplossing met constante $k$"` |
| 2 | Amplitude en faseachterstand, Formula label "Respons op cos ωt" | minor | The English label is "Response to $\cos\omega t$"; the Dutch writes the formula as plain Unicode text. | `label="Respons op $\cos\omega t$"` |
| 3 | Summary "tellen de responsen op opgetelde invoeren op", and Samenvatting bullet 2 | minor | A word-for-word rendering of "responses to added inputs add"; the double "op" is hard to parse. | "is de respons op een som van invoeren de som van de responsen" (summary: "en omdat de vergelijking lineair is, is de respons op een som van invoeren de som van de responsen") |
| 4 | Stationaire toestand en transiënt deel, "laten zich niet zo natuurlijk zo schrijven" | minor | Double "zo" reads clumsily. | "laten zich niet zo natuurlijk in deze vorm schrijven" |
| 5 | Same section, "en het draagt de beginwaarde (initial value)" | minor | Calque of "it carries the initial value". | "en het bevat de beginwaarde (initial value)" |
| 6 | Amplitude en faseachterstand, Formula label "Poolvorm van een omgekeerde" | minor | "een omgekeerde" leaves the noun open; the Dutch school word for 1/α is "het omgekeerde". | "Poolvorm van het omgekeerde" |
| 7 | Quiz 1, choice "Ze verschillen alleen in $Ce^{-kt}$, dat naar 0 gaat" | minor | "verschillen in" means "differ in (a respect)", not "differ by (an amount)". | "Ze verschillen alleen een term $Ce^{-kt}$, die naar 0 gaat" or "Hun verschil is alleen $Ce^{-kt}$, dat naar 0 gaat" |
| 8 | Quiz 3, choice "geen verandering" after the stem "dan heeft de respons…" | minor | "de respons heeft geen verandering" is not idiomatic. | "dezelfde amplitude en faseachterstand als eerst" |
| 9 | Amplitude en faseachterstand, "Het college eindigt door "de andere" aan de klas over te laten" | minor | "eindigen door" + infinitive is stiff. | "Aan het eind laat het college "de andere" aan de klas over" |
| 10 | Worked example, Problem, "Een klein kamertje staat in een bad" | minor | "klein kamertje" doubles the diminutive. | "Een kleine kamer staat in een bad" (title can stay "Een kamertje in een waterbad") |

Overall: a faithful and readable translation with no meaning, physics or number errors. The new terms "invoer", "respons" and "hoekfrequentie / cirkelfrequentie" are sound and consistent with the earlier pages. Findings 1 and 2 (plain maths in two Formula labels) must be fixed before the build; the rest are style points.

## Resolution (2026-12-03, by the translator)

1. Applied: `label="Oplossing met constante $k$"` (the English label now has `$k$` too).
2. Applied: `label="Respons op $\cos\omega t$"` (matches the changed English label).
3. Applied in the summary and in Samenvatting bullet 2: "is de respons op een som van invoeren de som van de responsen".
4. Applied: "laten zich niet zo natuurlijk in deze vorm schrijven".
5. Applied: "en het bevat de beginwaarde (initial value)".
6. Applied: "Poolvorm van het omgekeerde".
7. Applied: "Hun verschil is alleen $Ce^{-kt}$, dat naar 0 gaat".
8. Applied: "dezelfde amplitude en faseachterstand als eerst".
9. Applied: "Aan het eind laat het college "de andere" aan de klas over".
10. Applied: "Een kleine kamer staat in een bad" (title unchanged).

translatedFrom refreshed to "21f0d652f5a6" after the English label change. "de hoekfrequentie" kept for ω (orchestrator decision).

parity.py: OK. spotcheck.py: one hit (line 27, "ervan" refers to the superposition statement, correct as the reviewer says). status: draft.
