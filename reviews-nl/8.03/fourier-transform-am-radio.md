Reviewer: Opus. Pair: content/year-2/8.03/fourier-transform-am-radio.mdx / content-nl/year-2/8.03/fourier-transform-am-radio.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the eleven Formula labels, the dispersive-media section with the ionic crystal, building a wave from a signal and the no-dispersion check, the delta function with the bracket on the notes' factors, the mode picker, the AM section (carrier, product of cosines, narrow band, Taylor expansion, the result, skywave), the simulation, the worked example and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way. Terms agree with TERMEN and the reviewed 8.03 pages: "de omhullende (envelope)", "de draaggolf (carrier)" (TERMEN: for a signal), "dispersieloos", "de blokpuls (square pulse)", "de lopende golf (travelling wave)", "de dispersierelatie", "de eigentrillingskiezer (mode picker)", "de reeks van Fourier" (decision 1), "de Fouriertransformatie", "de amplitudemodulatie", "de Taylorontwikkeling", "de stijfheid (stiffness)", "de onbepaaldheidsrelatie" (decision 29) in leadsTo. "de oppervlakte (area)" of the delta pulse is correctly the area, not "het oppervlak". No em dashes; numbers inside maths unchanged; prose numbers in Dutch notation ("0,1 tot 30 MHz").

Points the orchestrator asked about:
- Lee's "1.1 to 30 megahertz" kept as an English quote: accepted. It is a verbatim transcript quote that differs from the notes' 0.1, the same situation as the accepted "is now the constant" on dispersion-phase-group-velocity; quoting it in English keeps the exact words (and the decimal point belongs to the quote).
- "en dat is logisch" for "which makes sense": accepted. Lee's remark is an ordinary quotation, not a slip, so it is translated (STIJL §5), and this is the natural Dutch phrase.
- "ruimtegolf" for skywave: accepted. It is the standard Dutch radio term (ground wave / sky wave = "de grondgolf" / "de ruimtegolf"), with the English in brackets and the explanation right after it. See finding 5 for the verb with it.
- "duizenden mijlen": acceptable as faithful, but see finding 6 (optional).
- "de deltafunctie van Dirac": accepted. TERMEN gives "de deltafunctie" (also "diracdeltafunctie"); the "van" form is the one the reviewed 18.03 page impulse-inputs-delta-function uses ("de deltafunctie δ(t) van Dirac", flashcard "Deltafunctie van Dirac"), so the two pages agree. Strictly, decision 1 lists no "functions" among the "van" forms; the term list should record "Dirac delta function | de deltafunctie van Dirac" so the choice is settled.
- `\text{dispersieloos, }`: correct and required. The English `\text{non-dispersive, }` is a stand-alone word in a formula (STIJL §3), and "dispersieloos, ω = vk:" reads well.

spotcheck.py hit: line 69 ("after 'de kromme': … geven, en de getallen zijn alleen een ill…"): false positive; "zijn" is the plural verb of "de getallen", not a possessive.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opening paragraph, "en dat twee golven met bijna gelijke golfgetallen een omhullende (envelope) vormen" | minor | First body use of "golfgetal"; the bracket "(wave number)" comes only later, in "Een golf opbouwen uit een signaal" ("het golfgetal (wave number) $k(\omega)$"). The bracket belongs at the first use. | "en dat twee golven met bijna gelijke golfgetallen (wave numbers) een omhullende (envelope) vormen"; then drop the later bracket. |
| 2 | Summary "Om een signaal f(t) te volgen dat in één uiteinde van een lange snaar wordt geschud"; Samenvatting bullet 2 "Een signaal dat in een medium wordt geschud" | minor | "in een uiteinde schudden" is a calque of "shaken into"; in Dutch you shake the end itself, not something into it. | Summary: "Om een signaal f(t) te volgen waarmee je één uiteinde van een lange snaar heen en weer beweegt, …"; Samenvatting: "Een signaal dat je aan een medium oplegt, wordt …" |
| 3 | Dispersieve media, ionic crystal, "Straling (radiation) die het kristal treft onder $\omega_b$, kan zich er niet in voortplanten" | minor | "die het kristal treft onder ω_b" can be read as hitting the crystal "underneath" something; the English means radiation with a frequency below ω_b. | "Straling (radiation) met een frequentie onder $\omega_b$ die het kristal treft, kan zich er niet in voortplanten" |
| 4 | AM-radio, "zijn componenten komen op verschillende tijden aan" | minor | "op verschillende tijden" is a calque of "at different times"; Dutch says "tijdstippen". | "zijn componenten komen op verschillende tijdstippen aan" |
| 5 | Het resultaat, last paragraph, "doordat de atmosfeer ze terugbuigt"; "radiogolven die door de atmosfeer worden teruggebogen" | minor | The ionosphere returns the waves by refraction; STIJL §5a keeps "buigen/buiging" for diffraction, so a physics reader may read "terugbuigen" as diffraction. | "doordat de atmosfeer ze terugstuurt"; "radiogolven die door de atmosfeer worden teruggestuurd" (or "… door breking terugstuurt" if the mechanism should be named) |
| 6 | Het resultaat, "plaatsen die duizenden mijlen verderop liggen" | minor | Faithful, but the mile is not a Dutch unit and "duizenden mijlen" reads as translated; "duizenden kilometers" is just as true (thousands of miles are thousands of kilometres) and natural. Optional. | "plaatsen die duizenden kilometers verderop liggen" |
| 7 | Waarom dat helpt, "Hoe wild $\omega(k)$ ook is" | minor | "wild" for a curve is a calque; Dutch says "grillig". | "Hoe grillig $\omega(k)$ ook verloopt" |

Overall: a faithful, careful translation; the Fourier transform pair, the delta-function argument with the bracket on the notes' factors, the AM derivation and the meaning of the group velocity are rendered correctly, and the worked example matches the English. The findings are language only: one late term bracket, two calques ("schudden in", "op verschillende tijden", "wild"), one ambiguous word order, and two word choices around the skywave sentence. English page: no maths as plain text in titles, labels or captions (the summary's plain maths is frontmatter, as on every page).

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "twee golven met bijna gelijke golfgetallen (wave numbers) een omhullende (envelope) vormen"; the later bracket in "het golfgetal $k(\omega)$" is dropped. |
| 2 | Applied: summary "Om een signaal f(t) te volgen waarmee je één uiteinde van een lange snaar heen en weer beweegt, …"; Samenvatting "Een signaal dat je aan een medium oplegt, wordt …". |
| 3 | Applied: "Straling (radiation) met een frequentie onder $\omega_b$ die het kristal treft, kan zich er niet in voortplanten …". |
| 4 | Applied: "op verschillende tijdstippen aan". |
| 5 | Applied: "doordat de atmosfeer ze terugstuurt"; "radiogolven die door de atmosfeer worden teruggestuurd". |
| 6 | Not applied (orchestrator rule): "duizenden mijlen" is kept, because the translation never converts units. |
| 7 | Applied: "Hoe grillig $\omega(k)$ ook verloopt". |

parity.py: OK. spotcheck.py: one hit (line 69, "zijn" is the plural verb of "de getallen"), a false positive as the review says. status: draft.
