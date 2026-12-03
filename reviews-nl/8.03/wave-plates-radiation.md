Reviewer: Opus. Pair: content/year-2/8.03/wave-plates-radiation.mdx / content-nl/year-2/8.03/wave-plates-radiation.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the six Formula labels, the wave-plate section and its three cases, both demonstration paragraphs, the charge at rest and in uniform motion, the kink with its size and Gauss's-law argument, the radiation field and the bracketed slips of the notes, the examples from the notes, the worked example, the cosmology callout and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. Terms agree with TERMEN and the reviewed 8.03 pages: "het golfplaatje (wave plate)", "het kwartgolfplaatje (quarter-wave plate)", "de snelle as (fast axis)" / "de langzame as", "het faseverschil", "chiraal (chiral)", "de knik (kink)", "de vertraagde tijd (retarded time)", "de gezichtslijn (line of sight)", "het pillendoosje (pillbox)" (as on gauss-law), "de Poyntingvector" (as on electromagnetic-waves), "gekruiste (crossed) polarisatiefilters (polarizers)" (as on polarization-polarizers), "de dispersierelatie (dispersion relation)", "een kwart trillingstijd" (STIJL §5a). Brackets stand at the first body use, none in a heading or frontmatter, none inside a bracketed aside, none directly before a citation bracket (the fast-axis sentence was rightly reordered: "De as met de kleinere fase (aantekeningen, …) is de **snelle as** (fast axis)"). Pronouns agree ("de lading ... haar beweging", "de versnelling ... haar richting", "het veld ... wijst het"). Numbers in prose have no decimals; decimals stay inside maths, as on polarization-polarizers. No em dashes; maths untouched.

Points the orchestrator asked about:
- Lee's quotes translated ("een natuurkundige kapperszaak", "we sturen energie naar de rand van het heelal"): accepted. These are not slips: they are correct remarks whose meaning survives translation, unlike "refract" or "$n_1$ equal to $n_2$" on polarization-polarizers, which were kept in English because the slip lives in the English wording. Translating them matches "een vijand" (dispersion-phase-group-velocity), "het leven makkelijk" (polarization-polarizers) and "Jammer. Weer aan het werk" (sound-waves). The barber-pole image behind "barber shop" is as implicit in Dutch as in English.
- "beweegt daarna zonder versnelling verder" (coasts): accepted; exact and natural. "beweegt daarna eenparig verder" would be shorter and matches "eenparig bewegende lading" two lines later, but either is fine.
- "**Hoe groot de knik is**" (Its size): accepted; a natural Dutch lead-in, and clearer than "Zijn grootte".
- Demonstration sentences made explicit: nothing added. In the sugar sentence, "(they are chiral)" became the main clause "suikermoleculen zijn **chiraal** (chiral): ze verschillen van hun spiegelbeeld", which keeps the content and avoids a term bracket inside an aside. In the antenna sentence, "moving away across the room it fades" became "als de ontvanger door de zaal wordt weggedragen, wordt het lampje zwakker": naming the receiver and the bulb only resolves the English "it" (the receiver is carried by the demonstrator in the recording); no new claim.
- "het ruststelsel" and "de formule van Larmor" without brackets: correct, both sit in bracketed asides (house rule), and neither term occurs again on the page.
- "de Poyntingflux (Poynting flux)", "het ruststelsel", "de schil (shell)": accepted; correct compounds and gender ("de schil daartussen").

spotcheck.py: one hit, line 60, "after 'de lading' … zodat de statische delen verdwenen zijn": false positive, "delen" is the subject, no pronoun for "de lading" is involved.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Golfplaatjes, Demonstraties, "Hoeveel precies, blijft over voor de opgavenset" | minor | The comma after the subject clause is not Dutch, and "Hoeveel precies blijft over" can be misread as "how much exactly remains". | "Hoeveel licht er precies doorkomt, wordt aan de opgavenset overgelaten;" |
| 2 | Elektromagnetische golven maken, "De veldlijnen (field lines) dringen samen naar het vlak loodrecht op de beweging" | minor | "samendringen naar" is unusual Dutch for "crowd towards". | "De veldlijnen (field lines) concentreren zich rond het vlak loodrecht op de beweging" |
| 3 | Summary (frontmatter), "gevoeld op de vertraagde tijd" | minor | Optional: a calque of "felt at the retarded time"; it is the acceleration at the retarded time that counts. | "zoals die was op de vertraagde tijd" |

Overall: a faithful, careful translation with no errors of meaning, physics or numbers; the wave-plate phase difference, the field of a uniformly moving charge, the kink argument with its sign and Gauss's-law step, the radiation field and the three bracketed slips of the notes (the $r^2$, the $4\pi$ against Larmor's $8\pi/3$, and $c^3$ for $c^2$) all say what the English says. The three findings are small language points. English page: no maths as plain text in titles, labels or captions (the summary's plain maths is frontmatter, as on every page).

## Resolution (2026-12-03, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "Hoeveel licht er precies doorkomt, wordt aan de opgavenset overgelaten;". |
| 2 | Applied: "De veldlijnen (field lines) concentreren zich rond het vlak loodrecht op de beweging". |
| 3 | Applied (optional): summary "alleen de versnelling loodrecht op de gezichtslijn straalt, zoals die was op de vertraagde tijd, en het veld neemt af als 1/r". |

parity.py: OK. spotcheck.py: one hit (line 60, "zodat de statische delen verdwenen zijn"), a false positive as the review notes. status: draft.
