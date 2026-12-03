Reviewer: Opus. Pair: content/year-3/8.044/first-law.mdx / content-nl/year-3/8.044/first-law.mdx.

I checked the page paragraph by paragraph: the frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, both leadsTo lines), every heading, the nine Formula labels, the response functions, the reconstruction of the van der Waals equation, internal energy, heat and the first law, heat capacities, "Wegen zijn experimenten", the ideal gas, adiabatic paths, the Plot (labels "isotherm", "adiabaat" and caption), "Twee expansies", the cosmology Callout, the worked example (problem and three steps) and the summary. Meaning and order match the English; quiz choices keep their order and stay right or wrong in the same way. `\text{adiabatic}` in subscripts stays English, as it must; free-standing `\text{constant}` is `\text{constante}` throughout. Numbers inside maths are untouched; the internal link keeps the English path, as the earlier 8.044 pages do.

New thermodynamics terms, judged against Dutch textbook usage:
- "de responsfunctie", "de uitzettingscoëfficiënt", "de (isotherme / adiabatische) samendrukbaarheid", "de magnetische susceptibiliteit", "de vanderwaalsvergelijking", "de warmtecapaciteit", "het warmtebad", "de adiabaat", "de isotherm", "eenatomig": all TERMEN.md main-list terms and standard Dutch; good.
- "de vrije expansie (free expansion)" and "het experiment van Joule": standard; good.
- "de weg" for path, "padonafhankelijk" in quiz 1: consistent with the extract and with thermodynamic-variables; good.
- "een vrij bewegende zuiger (floating piston)", "verdichtingen en verdunningen", "een gescheurd membraan", "de adiabatische voorwaarde (adiabatic constraint)": natural; good.
- "de kosmische achtergrondstraling", "de ontkoppeling", "de zwartelichaamsstraling": TERMEN.md, as functions-of-a-random-variable; good.

Spot-check script: no hits.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Wegen zijn experimenten: "wisselen verdichtingen en verdunningen elkaar te snel af om warmte tussen hen te laten stromen" | minor | "hen" is for people; for things Dutch uses "ertussen". | "... elkaar te snel af om er warmte tussen te laten stromen" |
| 2 | Wegen zijn experimenten: "Soms komt $Q = 0$ van de tijd" | minor | Calque of "comes from time". | "Soms zorgt de korte tijd voor $Q = 0$" |
| 3 | Responsfuncties: "Stel dat bekend is dat een niet-ideaal gas bij grote $T$ en $V$ naar een ideaal gas nadert" | minor | "naderen naar" is not idiomatic; "naderen" is transitive or takes "tot". | "Stel dat bekend is dat een niet-ideaal gas bij grote $T$ en $V$ steeds meer op een ideaal gas gaat lijken" (or "het ideale gas benadert") |
| 4 | Responsfuncties: "de lezing van $b$ als het volume dat elk molecuul inneemt" | minor | "de lezing" is a calque of "the reading"; Dutch says "de interpretatie". | "en de interpretatie van $b$ als het volume dat elk molecuul inneemt en van $a$ als de aantrekking tussen moleculen" |
| 5 | Twee expansies: "Zet het langzaam uit tegen een zuiger (piston)" | minor | "zuiger" already occurs earlier in the body ("een vrij bewegende zuiger (floating piston)", line ~75), so this second bracket is not at the first use. | "Zet het langzaam uit tegen een zuiger, dan ..." |
| 6 | Summary, last bullet: "een langzame adiabatische expansie koelt af" | minor | Intransitive "koelt af" makes the expansion the thing that cools; the English means the expansion cools the gas. | "een langzame adiabatische expansie koelt het gas af." |
| 7 | Plot caption: "omdat een gas samendrukken zonder warmte te laten ontsnappen het ook verwarmt" | minor | Heavy infinitive subject; reads awkwardly. | "omdat een gas dat je samendrukt zonder warmte te laten ontsnappen, daarbij ook opwarmt." |
| 8 | Introduction "De thermodynamica rust op"; Het ideale gas "quasistatische veranderingen", "de tweede hoofdwet" (first at Warmtecapaciteiten) | minor | Subject terms without the English bracket at their first use on the page (STIJL.md §2). | "De thermodynamica (thermodynamics) rust op ..."; "de tweede hoofdwet (second law) zal het verschil ..."; "voor quasistatische (quasistatic) veranderingen" |
| 9 | Title "De eerste hoofdwet van de thermodynamica en wegen" | minor | "en wegen" dangles in Dutch (it can read as a verb, "to weigh"). | "De eerste hoofdwet van de thermodynamica en de gevolgde weg" (or keep "wegen" but write "... en de wegen van een proces") |

Note on the English page (not a finding on the Dutch): in "Two expansions", "Expanded slowly against a piston, it does negative work" uses "does" for the work done on the gas (the page's $dW$), which a reader may take as work done by the gas (that work is positive). The Dutch copies it faithfully ("verricht het negatieve arbeid"); if the English is clarified ("the work done on it is negative"), the Dutch should follow ("is de arbeid die erop wordt verricht negatief").

The translation is complete, faithful and correct in its physics, with the right thermodynamics terms throughout. The findings are idiom points ("tussen hen", "komt van de tijd", "naar ... nadert", "de lezing"), one misplaced bracket and a few missing first-use brackets.

## Resolution (2026-12-03, by the translator)

1. Applied: "elkaar te snel af om er warmte tussen te laten stromen".
2. Applied: "Soms zorgt de korte tijd voor $Q = 0$".
3. Applied: "steeds meer op een ideaal gas gaat lijken".
4. Applied: "de interpretatie van $b$".
5. Applied: bracket removed from the second "zuiger".
6. Applied: "een langzame adiabatische expansie koelt het gas af."
7. Applied: "omdat een gas dat je samendrukt zonder warmte te laten ontsnappen, daarbij ook opwarmt."
8. Applied: "De thermodynamica (thermodynamics)", "de tweede hoofdwet (second law)", "quasistatische (quasistatic) veranderingen".
9. Applied: title "De eerste hoofdwet van de thermodynamica en de wegen van een proces".
Note on the English page ("does negative work"): by orchestrator decision the Dutch keeps the English-faithful "verricht het negatieve arbeid" unchanged.

parity.py: OK. spotcheck.py: no hits. status: draft.
