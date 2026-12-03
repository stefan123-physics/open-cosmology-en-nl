Reviewer: Claude Opus 5.5. Pair: content/year-2/18.03/18-03-problem-set-4.mdx / content-nl/year-2/18.03/18-03-problem-set-4.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 13(a) asks for the particular solution $x_p$ "die deze methode geeft" (not the general solution); 13(b) for $a$ ("het blijkt dat $b$ hetzelfde getal is") and "de faseachterstand $\phi$, in radialen, tussen $0$ en $\pi/2$"; 13(c) for the pseudoperiod "in de tijdseenheden van de vergelijking"; 13(d) for the amplitude of $x_p$, $x_p(0)$ and $\dot x_p(0)$; 13(e) for the formula of $x_h(t)$ under $x(0) = 0$, $\dot x(0) = 0$. 14(a) asks for the gain and the time lag ("de faseachterstand gedeeld door $\omega$"); 14(b) for $H(\omega)$ (choices identical), $g(\omega)$ and $\tan\phi$ "voor $0 < \omega < 2$". 15(a) to (c) each ask for one particular solution; 15(b) keeps "zonder constante term", 15(c) "$e^{2t}$ maal een veelterm van graad twee". 16(a) asks for $\omega_r$ and the largest gain; 16(b) for the positive $\omega$ with exactly $45^\circ$; 16(c) for the gain at the point with phase lag $\pi/4$ (and the sketch is self-marked); 16(d) for the gain at phase lag $\pi/2$ and the relation, whose four choices say the same as in English ("ω² = k, wat b ook is" is still the right one). Every mistake hint says what its English counterpart says, with "b = 0,5" in Dutch notation in plain text. parity.py: OK.

The terms I was asked to judge:
- "de versterking (gain)" / "de complexe versterking (complex gain)": good; the usual Dutch for gain (versterkingsfactor in electronics), used consistently in statements, labels and choices, with brackets at first use (intro paragraph and the Problem 14 statement). Pronouns follow the de-word ("Bij $\omega = 2$ is ze $4$", "haar poolvorm"). Worth a TERMEN row.
- "de exponentiële responsformule (ERF)": good, and correctly kept apart from "de stelling van de exponentiële invoer (exponential input theorem)", the name of the Dutch lesson exponential-input-theorem, exactly as the English page uses both names. The English abbreviation ERF stays, which is right for a name the reader meets in MIT's material; the bracket "(exponential response formula)" sits at the first use in the body.
- "de rustbeginvoorwaarden (rest initial conditions)" with "de rustvoorwaarden" for "the rest conditions": correct and consistent. The resonance lesson says "vanuit rust", which fits. Only the Formula label "Voorwaarden voor rustbeginvoorwaarden" reads oddly (finding 3).
- "de tijdsachterstand (time lag)": good; clear and parallel to "de faseachterstand". sinusoidal-input-response uses the description "achterstand in de tijd", which does not clash.
- "de aandrijving" for "forcing" ("zet de aandrijving op $\cos t$", "Zonder aandrijving", "de amplitude van de aandrijving (forcing amplitude)"): good, and consistent with resonance-and-beats ("aandrijffrequentie", "Drijf je … aan"). It does not conflict with the decision "forcing term: de stoorterm", which is a different phrase.
- "de frequentierespons (frequency response)": good, standard.
- "de praktische resonantiefrequentie": good; matches resonance-and-beats ("de frequentie van de praktische resonantie", "praktische resonantie (practical resonance)"). Keep.
- "maak de noemer reëel (rationalise)": good; idiomatic Dutch for rationalising a complex denominator, and the bracket is at its first use.
- "het opgavenblad": good; content-nl uses it in about fifteen places for MIT's sheet. The page then says "het blad" for "the sheet", which is fine after the first use.
- Agreement with the Dutch lessons: exponential-input-theorem and resonance-and-beats exist and agree (stelling van de exponentiële invoer, exponentiële verschuivingsregel, enkelvoudige wortel, praktische resonantie, aandrijf-). The link texts to the lessons do not match their Dutch titles (finding 1).

Spot check: three "haar/die?" hits are all correct (line 53 "daar moet ẋ + 2x …" is not a pronoun; line 154 "Haar oplossingen" refers to de vergelijking; line 709 has no pronoun). The three "maths as plain text" hits ("De vergelijking voor u", "Particuliere oplossing voor u", "Minimaliseer D") mirror the English; see the note at the end.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro "[het samennemen van een sinus en een cosinus]"; last section table "[een sinus en een cosinus samengenomen]" | minor | Two different link texts for one lesson, neither like its Dutch title "Sinus en cosinus combineren"; "samennemen" is a calque of "combined". | "[het combineren van sinus en cosinus]" in the intro; "[sinus en cosinus combineren]" in the table |
| 2 | 13(c) second hint: "De trillingstijd is $2\pi$ gedeeld door die hoekfrequentie." | minor | The rest of the part says "periode" (pseudoperiode, "de periode van hun argument", "per periode"); "trillingstijd" breaks the link with "pseudoperiode". | "De periode is $2\pi$ gedeeld door die hoekfrequentie." |
| 3 | 13(c) statement "waarop de oplossing nul passeert in dezelfde richting"; Uitwerking "Een oplossing passeert nul (in één richting)" | minor | "nul passeren" is a calque of "cross zero"; content-nl says "door nul gaan" (11 times) and has "de nuldoorgang". | "waarop de oplossing in dezelfde richting door nul gaat"; "Een oplossing gaat eenmaal per periode van $\cos\omega_d t$ (in één richting) door nul" |
| 4 | 13(c) second hint: "(de gedempte frequentie, of pseudofrequentie)" | minor | Subject terms without the English bracket at first use on the page. | "(de gedempte frequentie (damped frequency), of pseudofrequentie)" |
| 5 | 13(e) Formula label "Voorwaarden voor rustbeginvoorwaarden" | minor | "voorwaarden voor … voorwaarden" reads as a stutter (the English is also clumsy, but Dutch repeats the same word). | "Voorwaarden bij rustbeginvoorwaarden" or "De voorwaarden voor $x_h$ bij start vanuit rust" |
| 6 | 14(b) Uitwerking: "De poolvorm van een omgekeerde (college 7)" | minor | "een omgekeerde" as a bare noun is unusual; the site writes "het omgekeerde (reciprocal) van …", and the mistake hint on this page says "Het omgekeerde van 5 + 4i". | "De poolvorm van het omgekeerde (reciprocal) van een complex getal (college 7) zegt dat …" |
| 7 | 15(b) first hint: "werken niet direct met de gok $at^2 + bt + c$" | minor | "de gok" is colloquial for a trial solution in a university text. | "werken niet direct met de proefoplossing $at^2 + bt + c$" |
| 8 | 15(b) Formula label "Een vergelijking van de derde orde met een veeltermvormige invoer"; Controleer "de veeltermvormige invoer van graad $2$" | minor | "veeltermvormig" is an awkward coinage. | "… met een veelterm als invoer"; "de invoer, een veelterm van graad $2$, geeft een veeltermoplossing van graad $3$" |
| 9 | 16(b) Uitwerking: "Gelijkstellen $\dfrac{\omega/2}{4 - \omega^2} = 1$ geeft" | minor | Bare infinitive with a formula as its object reads as translation-ese. | "Stel je $\dfrac{\omega/2}{4 - \omega^2} = 1$, dan krijg je $\omega^2 + \tfrac12\omega - 4 = 0$, en de positieve wortel is" |
| 10 | 16(c) Uitwerking: "Teken de lijn vanuit de oorsprong onder $45^\circ$ onder de positieve reële as" | minor | "onder … onder" in one phrase, with two meanings. | "Teken vanuit de oorsprong de lijn die $45^\circ$ onder de positieve reële as ligt" |
| 11 | 16(d) statement: "Een faseachterstand van $\pi/2$ legt $H$ op de negatieve imaginaire as." | minor | Calque of "puts H on". | "Bij een faseachterstand van $\pi/2$ ligt $H$ op de negatieve imaginaire as." |
| 12 | 16(d) Uitwerking "De voorwaarde": "… blijft op de negatieve imaginaire as liggen, en alleen zijn lengte verandert." | minor | Pronoun gender: "de lijn" is a de-word. | "… en alleen haar lengte verandert." |
| 13 | 16(d) Uitwerking: "heeft precies dan een reëel deel nul als de noemer een reëel deel nul heeft" | minor | "een reëel deel nul" is clipped. | "heeft precies dan reëel deel nul als de noemer reëel deel nul heeft, dus als $k - \omega^2 = 0$" (or "een reëel deel gelijk aan nul") |
| 14 | Last section: "vergelijk daarna met [de uitwerkingen van MIT] waar die er een geeft" | minor | "die" (plural uitwerkingen) with singular "geeft"; the English "it" is MIT. | "… waar MIT er een geeft." |

Overall: a faithful and accurate translation with no meaning, maths or number errors; every statement, choice and mistake hint asks and says what its English counterpart does, with the same quantities, signs, ranges and precision. The requested terms (versterking, complexe versterking, exponentiële responsformule, rustbeginvoorwaarden, tijdsachterstand, aandrijving, frequentierespons, praktische resonantiefrequentie, de noemer reëel maken, opgavenblad) are all good and agree with the Dutch lessons exponential-input-theorem and resonance-and-beats. The findings are style: a few calques ("nul passeert", "legt H op", "gelijkstellen … geeft"), one pronoun-gender slip ("zijn lengte" for de lijn), a missing bracket, and link texts that differ from the lesson title.

Note on the English page (maths as plain text in titles and labels, not a finding on the Dutch): Step titles "The equation for u", "Minimise D", "Solve for ω"; Formula labels "Particular solution for u", "The characteristic polynomial at 2i", "Frequency with phase lag 45 degrees", "Frequency of the 90 degree phase lag", "Complex gain at the 90 degree frequency". The Dutch mirrors them ("De vergelijking voor u", "Particuliere oplossing voor u", "Minimaliseer D", "Los op naar ω", "De karakteristieke veelterm bij 2i", …), so both should get `$…$` together.

## Resolution (2026-12-03, by the translator)

- 1: applied, following the Dutch title "Sinus en cosinus combineren" (orchestrator decision): "[het combineren van sinus en cosinus]" in the intro, "[sinus en cosinus combineren]" in the table.
- 2: applied: "De periode is $2\pi$ gedeeld door die hoekfrequentie." The page now says "de periode" throughout (orchestrator decision).
- 3: applied, using "door nul gaan" (orchestrator decision): "waarop de oplossing in dezelfde richting door nul gaat"; "Een oplossing gaat eenmaal per periode van $\cos\omega_d t$ (in één richting) door nul".
- 4: applied without nesting brackets: "… heeft de hoekfrequentie (angular frequency) $\omega_d$: de gedempte frequentie (damped frequency), of pseudofrequentie (pseudo-frequency)."
- 5: applied: label "Voorwaarden bij rustbeginvoorwaarden".
- 6: applied: "De poolvorm van het omgekeerde van een complex getal (college 7) zegt …". The bracket "(reciprocal)" went to the first use, the 13(a) mistake hint "Het omgekeerde (reciprocal) van 5 + 4i" (spotcheck found that earlier use).
- 7: applied: "de proefoplossing".
- 8: applied: label "… met een veelterm als invoer"; "dus de invoer, een veelterm van graad $2$, geeft een veeltermoplossing van graad $3$".
- 9: applied as suggested.
- 10: applied as suggested.
- 11: applied as suggested.
- 12: applied: "alleen haar lengte verandert" (de lijn, following the site's ze/haar for de-words).
- 13: applied with the second option: "een reëel deel gelijk aan nul".
- 14: applied: "waar MIT er een geeft."
- Terms kept (orchestrator decision): versterking, ERF, rustbeginvoorwaarden, tijdsachterstand, aandrijving, frequentierespons.

Nothing an answer box checks was changed; the English page was not changed.

parity.py: OK. spotcheck.py: no bracket hits. The three "haar/die?" hits are correct as they are (the reviewer agrees). The three "maths as plain text" hits copy the English titles and labels. status: draft.
