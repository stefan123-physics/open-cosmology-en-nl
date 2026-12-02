Reviewer: Opus. Pair: content/year-1/8.02/faradays-law.mdx / content-nl/year-1/8.02/faradays-law.mdx.

What I checked: the frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section, the five Formula labels, the worked example with its two steps, and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth. The physics wording is right: "de inductiestroom loopt zo dat zijn eigen magnetisch veld de fluxverandering tegenwerkt die hem veroorzaakt", "tegen de klok in gezien van bovenaf", "tot het elektrisch veld die kracht compenseert: $E = vB$", "Niet het magnetisch veld, want dat verricht geen arbeid", "het kan niet met een potentiaal worden beschreven", "rondgaand in de richting die de wet van Lenz geeft", "luidsprekers en gelijkstroommotoren ... op de magnetische kracht op een stroom". Terms follow the extract and hs-6: "de inductiewet van Faraday" (with "de wet van Faraday" in the summary list as the extract allows), "de wet van Lenz", "de elektromagnetische inductie", "de magnetische flux", "de inductiestroom (induced current)", "de emk (emf)", "de wervelstroom", "de generator", "het krachtmoment (torque)", "de wisselspanning (alternating emf)" (as hs-6), "homogeen (uniform)", "de windingen (turns)", "de solenoïde", "de topwaarde" for the peak (as hs-6; the extract's "topspanning" is for a voltage, and "de topwaarde van de emk" is fine). "collegeaantekeningen" without bracket follows the extract's 8.02 rule. Pronouns: "de inductiewet ... haar wiskundige vorm", "de emk ... ze lijkt", "de magneet ... zijn noordpool", "de spoel ... haar inductiestroom ... dat ze levert" (feminine, as hs-6 does for "spoel"/"lus"): right. Numbers in prose are Dutch ("0,2 m", "0,5 T", "0,6 Ω", "0,01 m²", "0,2 T"); maths and attributes untouched; no em dashes, no abbreviations.

spotcheck.py: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opening: "Sessie 20 introduceert ... (Maxwell's equations; aan de wet van Ampère wordt later nog één term toegevoegd)" | minor | First use of "de wet van Ampère" has no bracket; the bracket comes only later, in "Geïnduceerde elektrische velden" ("de wet van Ampère (Ampère's law)"). The aside is also merged into the term bracket, which reads awkwardly. | "Sessie 20 introduceert de vierde en laatste van de vergelijkingen van Maxwell (Maxwell's equations) en de basis van een groot deel van de moderne techniek: de **inductiewet van Faraday** (Faraday's law; dia 8). Aan de wet van Ampère (Ampère's law) wordt later nog één term toegevoegd." and drop the bracket at the later place: "... en de wet van Ampère maakt dit ..." |
| 2 | Inductie: "een magneet die stilligt naast een lus doet niets" | minor | First use of "de lus" on the page, no English term (8.02 and hs-6 pages bracket it: "gesloten lus (closed loop)", "lus (loop)"). | "een magneet die stilligt naast een lus (loop) doet niets" |
| 3 | Emk door beweging: "De flux door de stroomkring is $B\ell x$" | minor | First body use of "de stroomkring", no bracket (rc-circuits and hs-6 write "stroomkring (circuit)"). | "De flux door de stroomkring (circuit) is $B\ell x$ ..." |
| 4 | Emk door beweging: "Een geleidende staaf met lengte $\ell$" / Generatoren: "in massieve geleiders" | minor | "de geleider" (conductor) gets no bracket at its first use; earlier 8.02 pages bracket it. Optional. | "Een geleidende staaf (conducting rod) met lengte $\ell$ ..." or, at the noun, "in massieve geleiders (conductors)" |
| 5 | Magnetische flux en de inductiewet: "**Drie manieren om de flux te veranderen** $BA\cos\theta$" | minor | The formula now trails after the verb, so it reads as if $BA\cos\theta$ were something separate; in English it stands right after "the flux". Keeps the same inline maths. | "**Drie manieren om de flux** $BA\cos\theta$ **te veranderen** (paragraaf 10.1.1, ...)" |
| 6 | Geïnduceerde elektrische velden, last sentence: "maakt dit de lijst van vergelijkingen van Maxwell compleet, voorlopig" | minor | Trailing ", voorlopig" is English word order ("for now"). | "... maakt dit de lijst van vergelijkingen van Maxwell voorlopig compleet (dia 35)." |
| 7 | Generatoren: "luidsprekers en gelijkstroommotoren ... werken in plaats daarvan op de magnetische kracht op een stroom" | minor | "werken op" reads as "act on (the force)"; "run on" here means "are based on". | "... berusten in plaats daarvan op de magnetische kracht op een stroom (dia's 36–42)." |
| 8 | Flashcard "Wet van Lenz": "De inductiespanning en de inductiestroom werken de fluxverandering tegen die ze veroorzaakt." | minor | The rest of the page says "emk", not "inductiespanning"; and "die ze veroorzaakt" can be read as "which they cause" (subject and object swapped). | "De geïnduceerde emk en de inductiestroom werken de fluxverandering tegen waardoor ze ontstaan." |

Overall: a faithful, physically correct translation with no errors; the induction terms agree with the term extract and hs-6. The findings are first-use brackets (wet van Ampère, lus, stroomkring, optionally geleider), two pieces of English word order, "werken op" for "run on", and a flashcard that switches to "inductiespanning" with an ambiguous relative clause.

## Resolution (2026-12-02, by the translator)

All 8 findings applied:
1. Opening now reads "Sessie 20 introduceert de vierde en laatste van de vergelijkingen van Maxwell (Maxwell's equations) en de basis van een groot deel van de moderne techniek: de **inductiewet van Faraday** (Faraday's law; dia 8). Aan de wet van Ampère (Ampère's law) wordt later nog één term toegevoegd." The later bracket is dropped ("en de wet van Ampère maakt dit ..."). Because the new sentence put the Ampère law between, the next sentence now reads "Je kwam de wiskundige vorm van de inductiewet al tegen" (was "haar wiskundige vorm"), so the pronoun cannot point to the wet van Ampère.
2. "een magneet die stilligt naast een lus (loop) doet niets".
3. "De flux door de stroomkring (circuit) is $B\ell x$".
4. (optional) "Een geleidende staaf (conducting rod) met lengte $\ell$".
5. "**Drie manieren om de flux** $BA\cos\theta$ **te veranderen**" (same inline maths).
6. "maakt dit de lijst van vergelijkingen van Maxwell voorlopig compleet (dia 35)".
7. "berusten in plaats daarvan op de magnetische kracht op een stroom".
8. Flashcard: "De geïnduceerde emk en de inductiestroom werken de fluxverandering tegen waardoor ze ontstaan."

parity.py: OK. spotcheck.py: no hits. Status stays draft.

Orchestrator, 2026-12-02: fix pass checked by grep; `status: reviewed`.
