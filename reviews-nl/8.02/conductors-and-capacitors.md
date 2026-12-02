Reviewer: Opus. Pair: content/year-1/8.02/conductors-and-capacitors.mdx / content-nl/year-1/8.02/conductors-and-capacitors.mdx.

What I checked: frontmatter (title, summary, three quiz questions with choices and explanations, three flashcards, both leadsTo lines), the opening, all four sections, the four numbered properties, every Formula label, the worked example with its steps, the cosmology callout and the summary, side by side with the English. Every sentence has its counterpart and says the same; quiz choices keep their order and their truth ("wordt vier keer zo groot" for "quadruples"). Physics wording is right: "vlak buiten de geleider staat het veld loodrecht op het oppervlak", "Veldlijnen ... wijzen van hoge naar lage potentiaal", "induceert $-q$ op de wand van de holte, dus ... $Q + q$ op zijn buitenoppervlak", "een kleinere afstand betekent een kleinere spanning bij dezelfde lading", "de oppervlakte $A$" for the plate area. Numbers in prose untouched; no em dashes; no abbreviations ("paragraaf", "pagina", "voorbeeld" written out). Brackets at first use in the body, counted from the top: geleiders, condensator, elektrostatische kracht, isolator, homogeen (uniform), elektrostatisch evenwicht, nettolading, Gaussoppervlak, gelijknamige ladingen, equipotentiaalvlak, pillendoosje, oppervlakteladingsdichtheid, hoogtelijnen, veldlijnen, arbeid, holte, bliksemafleider, potentiaalverschil, spanning, capaciteit, randveld, bolschillen, puntlading, geïsoleerde bol, energiedichtheid, zwartelichaamsstraling: all at the first use. Missing: "plaatcondensator", "bolcondensator" and "oerknal" (findings 1 and 2). Pronouns: "een condensator ... zijn capaciteit ... Hem opladen", "lading ... haar gelijknamige ladingen", "een geleider ... zijn buitenoppervlak": right; one doubtful case in finding 3. `\text{volume}` is the same word in Dutch. spotcheck.py: no hits.

The translator's new terms on this page:
- "het randveld (fringing field)": acceptable and transparent; "het strooiveld" is the other Dutch word, but it is used mostly for magnetic stray fields, so "randveld" is the better choice here.
- "de bolcondensator": the standard Dutch term; keep (needs a bracket, finding 1).
- "de holte (cavity)", "de bliksemafleider (lightning rod)": standard Dutch; keep.
- "induceert $-q$ op de wand": right. "De influentie" (TERMEN) names the process of charging by induction; for "a charge induces $-q$ on a wall" Dutch textbooks say "induceert" / "geïnduceerde lading" (also "influentielading"), so "induceert" fits this sentence.
- Settled terms followed: "gelijknamige ladingen", "het pillendoosje", "de bolschil", "equipotentiaalvlak/-lijnen", "de (geladen) laag" for sheet, "homogeen" only for the field.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Condensatoren: Formula labels "Plaatcondensator" and "Bolcondensator"; prose "**Evenwijdige platen.** Twee platen met oppervlakte $A$" and "**Concentrische bollen.** Bolschillen" | minor | The subject terms "plaatcondensator" (parallel-plate capacitor) and "bolcondensator" (spherical capacitor) never get their English bracket on the page (the quiz is not body text). | "**Evenwijdige platen.** Een plaatcondensator (parallel-plate capacitor) bestaat uit twee platen met oppervlakte $A$ op een afstand $d$ van elkaar"; and "... geeft dit voor de bolcondensator (spherical capacitor) (paragraaf 5.2, ...)", or put the bracket in each Formula label: "Plaatcondensator (parallel-plate capacitor)", "Bolcondensator (spherical capacitor)" |
| 2 | Callout: "in de eerste tienduizenden jaren na de oerknal" | minor | First use of "oerknal" on the page without "(Big Bang)", which the other Dutch pages give (45 times). | "na de oerknal (Big Bang)" |
| 3 | Energie opgeslagen: "de arbeid die nodig is om hem op te laden" | minor | "hem" refers to "een geladen bolschil"; the head word "schil" is feminine in the Woordenlijst/Van Dale, so "hem" is doubtful. Avoid the pronoun. | "de arbeid die nodig is om de schil op te laden" |
| 4 | Condensatoren: "grotere platen bevatten meer lading"; Bollen: "Een condensator van 1 F bij 12 V bevat 12 C" | minor | "bevatten" for the charge on a capacitor reads as "contain"; Dutch says the charge sits on the plates, or the capacitor "draagt"/"krijgt" a charge. | "op grotere platen past meer lading"; "Een condensator van 1 F bij 12 V draagt een lading van 12 C" |
| 5 | Callout: "is wat licht in staat stelt energie door het heelal te dragen" | minor | "dragen" is a calque of "carry"; light transports energy. | "maakt het mogelijk dat licht energie door het heelal transporteert" |
| 6 | Geleiders en isolatoren: "Zet een geleider in een veld, en zijn vrije ladingen bewegen tot" | minor | Imperative plus "en" copies the English construction; Dutch prefers the conditional inversion. | "Zet je een geleider in een veld, dan bewegen zijn vrije ladingen tot hun eigen veld ..." |
| 7 | Bollen: "geven $C = 2\pi\varepsilon_0 L/\ln(b/a)$ bij lengte $L$" | minor | "bij lengte" is a calque of "for length"; the length belongs to the cylinders. | "geven $C = 2\pi\varepsilon_0 L/\ln(b/a)$ voor cilinders met lengte $L$" |
| 8 | Samenvatting, bullet 3: "vastgehouden in het veld met dichtheid" | minor | "vastgehouden" (held on to, gripped) is a calque of "held"; the body says "opgeslagen". | "opgeslagen in het veld, met dichtheid $\frac12\varepsilon_0 E^2$" |

Overall: a faithful, physically correct translation with no errors, and the settled terms of electric-potential and gauss-law are followed throughout. The main points are two missing English brackets (plaatcondensator and bolcondensator, oerknal) and a handful of calques ("bevat 12 C", "energie te dragen", "vastgehouden", "bij lengte").

## Resolution (2026-12-02, by the translator)

All 8 findings applied:
1. Brackets added in the prose: "**Evenwijdige platen.** Een plaatcondensator (parallel-plate capacitor) bestaat uit twee platen met oppervlakte $A$ op een afstand $d$ van elkaar" and "geeft voor de bolcondensator (spherical capacitor) (paragraaf 5.2, …)". The Formula labels are unchanged.
2. "na de oerknal (Big Bang)". This is the form the 8.01 page (rolling-kinematics) and 18.02 parametric-equations use; the 18.01 pages write "(big bang)".
3. "om hem op te laden" is now "om de schil op te laden".
4. "grotere platen bevatten meer lading" is now "op grotere platen past meer lading", and "bevat 12 C" is now "draagt een lading van 12 C".
5. "is wat licht in staat stelt energie door het heelal te dragen" is now "maakt het mogelijk dat licht energie door het heelal transporteert".
6. Now reads "Zet je een geleider in een veld, dan bewegen zijn vrije ladingen tot …".
7. "bij lengte $L$" is now "voor cilinders met lengte $L$".
8. In the Samenvatting, "vastgehouden in het veld met dichtheid" is now "opgeslagen in het veld, met dichtheid".

parity.py: OK. spotcheck.py: no hits.

Orchestrator check (2026-12-02): the fixes checked by grep in the page (draagt for a capacitor's charge, brackets for plaatcondensator, bolcondensator, oerknal, polen; aangesloten op, achter elkaar, omgekeerden, een maat voor, volume-eenheid); parity.py OK.
