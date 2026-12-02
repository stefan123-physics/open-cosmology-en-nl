Reviewer: Opus. Pair: content/year-1/8.02/biot-savart-law.mdx / content-nl/year-1/8.02/biot-savart-law.mdx.

What I checked: frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the Formula labels, the Plot labels and caption, the worked example with its four steps, and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth ("trekken elkaar aan"; "nul"; "$1/a$"). Physics wording is right: "een gebogen draad van $a$ naar $b$ voelt dezelfde kracht als een rechte draad tussen dezelfde uiteinden", "de rechte aansluitdraden (leads) dragen niets bij ($d\vec s$ evenwijdig aan $\hat r$)", "de componenten dwars op de as heffen elkaar op door de symmetrie", "naar draad 2 toe voor stromen in dezelfde richting, ervan af voor tegengestelde stromen", "N per meter, aantrekkend". Maths and Plot attributes untouched; "0,1 m", "0,2 m", "0,5 T" in prose; no em dashes, no abbreviations.

The translator's choices: "de stroomdraad (current-carrying wire)" matches hs-6 (magnetic-fields-and-force, towards-the-universe) and is introduced cleanly ("een draad waar een stroom door loopt, een stroomdraad"). "de trekspanning (tension)" for the tension along field lines is the binding term (TERMEN.md, Account A, cosmological-constant) and avoids "spanning" (voltage) on an electricity page: good, also in the heading "Druk en trekspanning van het veld". "de wet van Biot en Savart" (decision 2), "de permeabiliteit van het vacuüm", "de resulterende kracht (net force)" (decision 18), "homogeen", "uitproduct", "evenwijdige stromen", "spoel", "windingen", "driftsnelheid" agree with the term extract, TERMEN.md and hs-6 (fields-from-currents). Pronouns: "de wet ... Ze lijkt", "de draad ... zijn kleine stukjes", "een lange rechte draad ... zijn veld", "een lading ... haar ... aan haar": right.

spotcheck.py: one hit, false. "richting (naburige lijnen stoten elkaar af)" is an explanatory aside, not an English term in brackets.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | De wet van Biot en Savart, "met het uitproduct (cross product) als het nieuwe ingrediënt: ... (rechterhandregel (right-hand rule), dia 20)" | minor | Brackets inside brackets are hard to read (and a screen reader reads two opening brackets). | "... (de rechterhandregel, right-hand rule; dia 20)" or put the term in the sentence: "het veld staat volgens de rechterhandregel (right-hand rule) loodrecht op de stroom ... (dia 20)" |
| 2 | Een cirkelvormige lus, "Op de as": "(een opmerking van de pagina zelf)" | minor | As in rc-circuits: "de pagina zelf" can be read as MIT's page; the English means this site's own remark. | "(een opmerking van deze pagina, niet van MIT)" |
| 3 | Druk en trekspanning van het veld: "(ze proberen recht te trekken)" | minor | "rechttrekken" is transitive (to straighten something); the lines straighten themselves. | "(ze proberen zich te strekken)" or "(ze willen recht worden)" |
| 4 | Same paragraph: "terwijl de gebogen veldlijnen achter haar aan haar trekken als uitgerekt elastiek" | minor | "achter haar aan haar" is clumsy and first reads as "achter haar aan" (following her). | "terwijl de gebogen veldlijnen achter de lading als uitgerekt elastiek aan haar trekken" |
| 5 | Uitgewerkt voorbeeld, problem (b): "Een spoel met straal 0,1 m en 100 windingen voert 5 A" | minor | "windingen" (turns) is a subject term used here for the first time without its English bracket. | "Een spoel met straal 0,1 m en 100 windingen (turns) voert 5 A" |

Overall: a faithful and physically correct translation with no errors. The key choices ("de stroomdraad", "de trekspanning" for field tension, "de wet van Biot en Savart", "de resulterende kracht") are right and consistent with TERMEN.md and the High School pages. The findings are small: nested brackets around the right-hand rule, the ambiguous "de pagina zelf", "recht te trekken" used intransitively, a clumsy "achter haar aan haar", and a missing bracket for "windingen".

## Resolution (2026-12-02, by the translator)

All 5 findings applied:
1. "(de rechterhandregel, right-hand rule; dia 20)".
2. "(een opmerking van deze pagina, niet van MIT)".
3. "(ze proberen zich te strekken)".
4. "terwijl de gebogen veldlijnen achter de lading als uitgerekt elastiek aan haar trekken".
5. "Een spoel met straal 0,1 m en 100 windingen (turns) voert 5 A".

parity.py: OK. spotcheck.py: one hit, the same false hit as in the review (the bracketed aside "(naburige lijnen stoten elkaar af)"). Status stays draft.
