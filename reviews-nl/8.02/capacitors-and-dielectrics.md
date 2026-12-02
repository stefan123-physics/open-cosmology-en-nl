Reviewer: Opus. Pair: content/year-1/8.02/capacitors-and-dielectrics.mdx / content-nl/year-1/8.02/capacitors-and-dielectrics.mdx.

What I checked: frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, leadsTo), the opening, every section and bullet, the Formula labels, the worked example with both steps and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth ("wordt $\kappa$ keer zo klein" is the right answer, as "falls by $\kappa$"). Physics wording is right: "positief op het zijvlak naar de negatieve plaat", "een veld ... dat tegen het oorspronkelijke in werkt", "Als de batterij aangesloten blijft, blijft de spanning en levert de batterij meer lading", "het veld verricht arbeid door het diëlektricum naar binnen te trekken". The number list "lucht 1,00059; papier 3,7; glas 4 tot 6; water 80" uses decimal commas and semicolons; "88,5 pF" in prose. No em dashes, no abbreviations ("vergelijking", "paragrafen" written out). Brackets at first use in the body: geleiders, afscherming, ijsemmer van Faraday, condensatoren, isolatoren, holte, Gaussoppervlak, nettolading, ideale batterij, potentiaalverschil, in serie, spanningen, parallel, diëlektricum, capaciteit, diëlektrische constante, doorslagsterkte, dipolen, polaire moleculen, dipoolmomenten, krachtmoment, warmtebeweging, apolaire moleculen, polarisatie, oppervlakteladingsdichtheid, elektrische susceptibiliteit, wet van Gauss, vrije lading, vervangingscapaciteit: all at the first use; only "polen" lacks one (finding 1). Pronouns: "een ideale batterij ... haar polen ... zie haar", "een holle geleider ... zijn binnenkant", "een diëlektricum ... zijn gerichte dipolen", "de condensator ... zijn lading": all right. `q_{\text{free}}` and `C_{\text{eq}}` are subscript labels. spotcheck.py: two hits, both false: "polaire moleculen (polar molecules)" and "vrije lading (free charge)" are the first uses of those two-word terms; the bare words "moleculen" and "lading" before them are ordinary words.

The translator's new terms on this page:
- "de afscherming", "afschermen": standard Dutch; keep.
- "de ijsemmer van Faraday": the usual Dutch name (decision 1 "van" form); keep.
- "de polen" (terminals of a battery): standard Dutch; give it a bracket (finding 1).
- "de potentiaalheuvel": fine for the slides' "hill of potential" image; not a technical term, so no bracket needed.
- "de vervangingscapaciteit" (equivalent capacitance): the standard Dutch school and university term (as "vervangingsweerstand"); keep.
- "apolair" / "polair": standard Dutch chemistry; keep ("niet-polair" would also do).
- "de warmtebeweging" (thermal motion): standard; keep.
- "de elektrische susceptibiliteit": standard; keep.
- "het waspapier" (waxed paper): correct Dutch ("paraffinepapier" is the other name); keep.
- "induceert $-q$", "geïnduceerde oppervlakteladingen/dipolen": right in every sentence here. These sentences say what one charge or field causes on a surface or in a molecule; "de influentie" (TERMEN) names the process of charging a conductor by induction and fits none of them. A Dutch text could say "influentielading" for the ice-pail sentence, but "geïnduceerd" is equally standard.
- "wordt $\kappa$ keer zo groot/klein" for "rises/falls by $\kappa$": right and natural; it says a factor, not a difference. "het veld wordt $\kappa$ keer zo zwak" (quiz 3 explanation) is understandable but less usual than "$\kappa$ keer zo klein" (finding 8).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Batterijen: "houdt een vast potentiaalverschil (potential difference) tussen haar polen in stand" | minor | "polen" (terminals) is a subject term without its English bracket. | "tussen haar polen (terminals) in stand" |
| 2 | Condensatoren parallel en in serie: "**In serie**, de een na de ander, zijn de binnenste platen" | minor | "de een na de ander" is used for people or events in time; for components in a row Dutch says "achter elkaar". | "**In serie**, achter elkaar geschakeld, zijn de binnenste platen eerst ongeladen" |
| 3 | Same section: "en elk bevat $Q_i = C_i\,\Delta V$"; "elke condensator bevat dezelfde lading"; quiz 1 explanation "elke condensator bevat $Q$" | minor | "bevat" (contains) for the charge on a capacitor is a calque of "holds"; Dutch says a capacitor "draagt" a charge or the charge "zit op" it. | "en elke condensator draagt een lading $Q_i = C_i\,\Delta V$"; "elke condensator draagt dezelfde lading"; "elke condensator draagt $Q$" |
| 4 | Diëlektrica: "Tussen de platen van een opgeladen condensator verlaagt het het potentiaalverschil ertussen" | minor | "verlaagt het het" stumbles. | "Breng je het tussen de platen van een opgeladen condensator, dan daalt het potentiaalverschil tussen de platen" |
| 5 | Waarom?, first bullet: "door de warmtebeweging (thermal motion) blijft die richting maar gedeeltelijk" | minor | "blijft die richting maar gedeeltelijk" does not say clearly that the alignment stays partial. | "door de warmtebeweging (thermal motion) blijven ze maar gedeeltelijk gericht" |
| 6 | Waarom?: "het dipoolmoment per eenheid van volume" | minor | Calque of "per unit volume"; the Dutch pages more often write "per volume-eenheid" (4 against 2). | "het dipoolmoment per volume-eenheid" |
| 7 | Uitgewerkt voorbeeld, Problem (a): "in serie met $C_3 = 3\ \mu$F, over 12 V" | minor | "over 12 V" is a calque of "across 12 V"; Dutch uses "over" for the voltage across a component, not for the source the network is connected to. | "in serie met $C_3 = 3\ \mu$F, aangesloten op 12 V" |
| 8 | Quiz 3 explanation: "het veld wordt $\kappa$ keer zo zwak" | minor | "keer zo zwak" is unusual; the body uses "$\kappa$ keer zo klein" for the same statement. | "het veld wordt $\kappa$ keer zo klein" |
| 9 | Experiment 3: "de lading die aan de buitenkant van de emmer wordt geïnduceerd, meet de lading van het voorwerp" | minor | A charge does not "meten"; it is a measure of the other charge. | "... is een maat voor de lading van het voorwerp" (or "geeft de lading van het voorwerp") |
| 10 | Frontmatter summary: "in serie hebben ze één lading en tellen hun omgekeerde capaciteiten op" | minor | "omgekeerde capaciteiten" reads as "reversed capacitances"; Dutch says "de omgekeerden" or "de reciproke waarden". | "in serie hebben ze dezelfde lading en tellen de omgekeerden van hun capaciteiten op" |
| 11 | Samenvatting, bullet 1: "ladingen buiten laten het veld binnenin nul; een lading binnenin induceert haar tegengestelde op de binnenwand" | minor | Both halves copy the English ("leave ... zero", "its opposite"). | "ladingen buiten veranderen het veld binnenin niet, dat blijft nul; een lading binnenin induceert een even grote, tegengestelde lading op de binnenwand" |

Overall: a faithful and physically correct translation with no errors; the translator's new terms (afscherming, ijsemmer van Faraday, vervangingscapaciteit, apolair, warmtebeweging, susceptibiliteit, waspapier, "κ keer zo groot/klein") are all sound, and "induceert" is the right word in each sentence where it appears. The findings are one missing bracket (polen) and calques: "bevat" for the charge on a capacitor, "over 12 V", "de een na de ander", "omgekeerde capaciteiten".

## Resolution (2026-12-02, by the translator)

All 11 findings applied:
1. "tussen haar polen (terminals) in stand".
2. "de een na de ander" is now "achter elkaar geschakeld".
3. "bevat" is now "draagt" in three places: "elke condensator draagt een lading $Q_i = C_i\,\Delta V$", "elke condensator draagt dezelfde lading" and, in the quiz 1 explanation, "elke condensator draagt $Q$".
4. Now reads "Breng je het tussen de platen van een opgeladen condensator, dan daalt het potentiaalverschil tussen de platen".
5. Now reads "door de warmtebeweging (thermal motion) blijven ze maar gedeeltelijk gericht".
6. "per eenheid van volume" is now "per volume-eenheid".
7. "over 12 V" is now "aangesloten op 12 V".
8. In the quiz 3 explanation, "keer zo zwak" is now "keer zo klein".
9. "meet de lading van het voorwerp" is now "is een maat voor de lading van het voorwerp".
10. The summary now reads "in serie hebben ze dezelfde lading en tellen de omgekeerden van hun capaciteiten op".
11. Samenvatting bullet 1 now reads "ladingen buiten veranderen het veld binnenin niet, dat blijft nul; een lading binnenin induceert een even grote, tegengestelde lading op de binnenwand".

parity.py: OK. spotcheck.py has two hits, "moleculen (polar molecules)" and "lading (free charge)". The review already found both false: they are the first uses of the two-word terms.

Orchestrator check (2026-12-02): the fixes checked by grep in the page (draagt for a capacitor's charge, brackets for plaatcondensator, bolcondensator, oerknal, polen; aangesloten op, achter elkaar, omgekeerden, een maat voor, volume-eenheid); parity.py OK.
