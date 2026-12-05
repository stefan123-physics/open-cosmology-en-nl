Reviewer: Opus. Pair: content/year-4/8.09/strange-attractors-fractals-turbulence.mdx / content-nl/year-4/8.09/strange-attractors-fractals-turbulence.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary with its inline maths, four quiz questions with choices and explanations, six flashcards, empty leadsTo), the intro, all four sections, every Formula label (including `\text{constante}`), the three Plots (curve labels, axis labels, slider, captions), both worked examples and the summary. Meaning, order and maths match the English; quiz choices keep their order and stay right or wrong in the same way; numbers in prose use the decimal comma ("2,05", "0,017 en 17,8", "0,08 mm"), maths keeps the point. parity.py: OK. No em dashes, no control characters. Terms follow the term extract: "de vergelijkingen van Lorenz", "de vreemde attractor", "de hooivorkbifurcatie", "de Hopfbifurcatie", "de Lyapunovexponent" (hij), "de Cantorverzameling", "de Kochkromme", "de relatie van Kaplan en Yorke", "het inertiaalgebied", "de wervel", "het getal van Reynolds", "het fluïdum", "uitrekken en vouwen", "de gedempte, aangedreven slinger", "labiel" for the unstable fixed points (Plot label, Step (a)) and "instabiele limietcyclus" for the cycle. The "(Reynolds number)" bracket correctly skips the first use inside the bracketed aside "(getal van Reynolds ongeveer 1)", and "(energy flux)" correctly skips the first use inside the bracketed aside on $h$ versus $\epsilon$. spotcheck.py had one hit: the tea-cup caption's "m⁻¹" outside maths, which is a unit as on the English page, so no finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, "Afbeeldingen lieten chaos in zijn eenvoudigste vorm zien" | minor | First use of "afbeelding" in the sense of a map has no English bracket; as the first word of the page "Afbeeldingen" also reads as "pictures". | "Afbeeldingen (maps) lieten chaos in zijn eenvoudigste vorm zien ..." |
| 2 | Intro, "Ze behandelt de vergelijkingen van Lorenz ..." | minor | The subject is "de laatste paragraaf"; "paragraaf" is masculine: "hij". | "Hij behandelt de vergelijkingen van Lorenz ..." |
| 3 | Summary (frontmatter), "Tel je de hokjes die nodig zijn om een uitgerekt en samengedrukt oppervlak te bedekken" | minor | "area" here is a patch (region) of phase space; "het oppervlak" is a surface (STIJL §5a). | "... om een uitgerekt en samengedrukt gebied te bedekken" |
| 4 | De vergelijkingen van Lorenz, "De volledige vergelijkingen van Navier en Stokes (Navier–Stokes equations) en voor warmtetransport (heat transfer) gaan ..." | minor | "vergelijkingen van ... en voor warmtetransport" coordinates a "van" phrase with a "voor" phrase under one noun; clumsy. | "De volledige vergelijkingen van Navier en Stokes (Navier–Stokes equations) en de vergelijkingen voor warmtetransport (heat transfer) gaan onder drastische benaderingen over in deze drie (pagina 189)." |
| 5 | Vaste punten, "daar verliest elk zijn stabiliteit in een subkritische Hopfbifurcatie, doordat een instabiele limietcyclus (limit cycle) erop ineenkrimpt" | minor | The nearest antecedent of "elk ... zijn" is "rollen" (de rol: haar), while the English means the fixed points; "ineenkrimpen" means to cower or shrivel, not to shrink onto a point. | "daar verliest elk van de twee vaste punten zijn stabiliteit in een subkritische Hopfbifurcatie, doordat een instabiele limietcyclus (limit cycle) zich tot dat punt samentrekt (pagina 189)" |
| 6 | Chaos in fluïda en turbulentie, "In drie dimensies voeren wervels (eddies) van alle afmetingen $\lambda$ energie af naar kleinere schalen" | minor | "energie afvoeren" suggests draining energy away; the English says the eddies carry (pass) energy down to smaller scales. | "In drie dimensies dragen wervels (eddies) van alle afmetingen $\lambda$ energie over naar kleinere schalen." |
| 7 | Worked example "Een kopje thee roeren", Step title "Dissipatieschaal (dissipation scale)" | minor | House rule: titles get no English-term bracket. | Step title "Dissipatieschaal"; put the bracket at the next prose use, in the Samenvatting: "en een dissipatieschaal (dissipation scale) $\lambda_0 \sim (\nu^3/\epsilon)^{1/4}$" |
| 8 | Flashcard "Vergelijkingen van Lorenz", "de vaste punten opzij verliezen hun stabiliteit" | minor | "opzij" is a calque of "side fixed points" and reads as "aside". | "de twee andere vaste punten verliezen hun stabiliteit bij $r_H$ ..." |

Overall: an accurate, readable translation; physics, numbers, quiz logic and the bracket placement around asides are right. The findings are pronoun and phrasing points plus one term bracket in a title and one missing at the first "afbeeldingen".

Note on the English page: no maths as plain text in Formula labels, Step/WorkedExample titles or captions, except perhaps "slope −5/3" in the Kolmogorov Plot caption (a number, so it may stay; `$-5/3$` would be safe).

## Resolution (2026-12-05, by the translator)

1. Applied: "Afbeeldingen (maps) lieten chaos ...".
2. Applied: "Hij behandelt de vergelijkingen van Lorenz ...".
3. Applied: "... om een uitgerekt en samengedrukt gebied te bedekken" in the summary.
4. Applied: "... (Navier–Stokes equations) en de vergelijkingen voor warmtetransport (heat transfer) gaan ...".
5. Applied: "daar verliest elk van de twee vaste punten zijn stabiliteit ..., doordat een instabiele limietcyclus (limit cycle) zich tot dat punt samentrekt (pagina 189)".
6. Applied: "dragen wervels (eddies) van alle afmetingen $\lambda$ energie over naar kleinere schalen".
7. Applied: Step title is now "Dissipatieschaal"; the bracket moved to the Samenvatting, "een dissipatieschaal (dissipation scale) $\lambda_0 \sim (\nu^3/\epsilon)^{1/4}$".
8. Applied: "de twee andere vaste punten verliezen hun stabiliteit".

English note: "slope −5/3" stays (orchestrator decision).

parity.py: OK. No control characters, no em dashes. translatedFrom "f28002222b5f" (unchanged, equals nl:hash). status: draft.
