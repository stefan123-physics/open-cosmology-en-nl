Reviewer: Opus. Pair: content/year-2/8.04/8-04-problem-set-10.mdx / content-nl/year-2/8.04/8-04-problem-set-10.mdx.

I checked the set part by part, first the answer boxes against the statements, then the language. All 29 answer boxes (p1-term, p2-deg, p3-out, p3-p12, p3-pz, p3-l2, p3-lz, p3-dl2, p3-dlz, p4-e, p4-match, p4-count, p4-z2, p5-form, p5-e, p5-int, p6-v, p6-rel, p6-vz, p6-kms, p6-r, p7-r, p7-r2, p7-rmax, p7-p, p7-pnum, p7-ps, p7-ps1, p7-size) keep their id, value, unit, tolerance, calc, expr, vars and names unchanged; every choice box keeps its order and `answer` index, and each Dutch choice stays right or wrong in the same way; every listed mistake keeps its expr, and each Dutch mistake note says what the English says. Each Dutch statement asks exactly what its box checks: 3(a) "Kans op de grotere waarde van $L^2$" / "de grootste waarde van $L_z$" (the larger of two, the largest), 3(b) and 3(c) "in eenheden van $\hbar^2$ / $\hbar$", 4(b) "aantal gebonden toestanden met $l = 0$" and "$E/V_0$", 5(b) the letters `p0`, `M`, `ER` and the internal energy in eV with $E_R = 13.598$ eV, 6(c) letters `alpha`, `n`, `Z` and km/s, 6(d) `n`, `a0`, 7(b) the leading term for $b \ll a_0$ and the number for $b = 1$ fm, 7(c) `ER`, `n`, the ratio of sizes and the ground-state energy. The typing example `3*a0/2` has no decimal; prose numbers are in Dutch notation ("100 000", "enkele delen op 100 000"); numbers in maths are untouched. The headings and phrases follow STIJL §5 ("Zo geef je antwoord", "Controleren", "kijk je werk zelf na", "Het idee", "Controleer de uitkomst"). All Formula labels and Step titles with maths are in dollars, as in the English. Translated `\text{}` words: "bij", "en, voor de grondtoestand met ... protonen,", "lengte", "Bohrstraal". Terms follow the term extract and Dutch 8.05: "de onbepaaldheid (uncertainty)", "de bolfuncties (spherical harmonics)", "de halve lijn (half line)", "de harde wand (hard wall)", "de verstrooiingsamplitude (scattering amplitude)", "de pool (pole)", "de oneindig / eindig diepe bolvormige put (infinite / finite spherical well)", "de sterkte (strength)", "het massamiddelpunt (centre of mass)", "de totale impuls (total momentum)", "de totale fase (overall phase)", "de vlakke golf (plane wave)", "het rechterlid / het linkerlid", "genereert een uitrekking van de ruimte", "de Coulombpotentiaal", "de wortel uit de gemiddelde kwadratische snelheid", "de $n$-de baan", "de Rydbergenergie", "de Bohrstraal (Bohr radius)", "de fijnstructuurconstante (fine-structure constant)", "het impulsmomentgetal" (as on hydrogen-spectrum), "doorstaat de test niet ... gaat niet op" (not "faalt"). Pronouns are right (gebonden toestand: zijn energie, hij; eigenfunctie: haar; operator $\hat\Omega$: hij; verwachtingswaarde: haar).

The translator's open questions:
- ""p. 1" tot en met "p. 3" hieronder zijn de gedrukte paginanummers" in the intro: accepted. The `at=` citations the reader sees stay English ("Problem 1, p. 1"), so the sentence must quote that form; the Dutch Set 9 intro does the same.
- Brackets with the same word removed ("positronium", "spectrum", "operator"): accepted, but one was missed (#3).
- "Waar een uitwerking alleen "aantekeningen" zegt": accepted, as in the earlier Dutch 8.04 sets; in the prose the Dutch citations do say "aantekeningen, pagina N, vergelijking (…)".

spotcheck.py hits, judged:
- "bracket 'heeft (oneindig wordt)'": no finding. "(oneindig wordt)" is the English aside "(it becomes infinite)", not a term bracket.
- "bracket 'kinetische energie (kinetic energy)' is not at the first use": no finding. The earlier use is in a listed mistake note (p5-e), where brackets are not allowed; the bracket sits at the first use in reader prose.
- Line 367, "beide randvoorwaarden zijn dezelfde": no finding; "dezelfde" refers to the plural "randvoorwaarden", not to "de vergelijking".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 3(b), "Wat zijn de verwachtingswaarden (expectation values) van $L^2$ en van $L_z$?" | minor | Second bracket for the same term: the intro already has "(expectation value)" after the link "de tijdafhankelijkheid van een verwachtingswaarde". One bracket per term per page. | "Wat zijn de verwachtingswaarden van $L^2$ en van $L_z$?" |
| 2 | Opgave 4(a), Het idee, "De oneindig diepe bolvormige put is dan de oneindig diepe rechthoekige put in vermomming." | minor | First use of "oneindig diepe rechthoekige put" in the body; its bracket "(infinite square well)" only comes in the next step, after the link. | Add "(infinite square well)" here and drop it after the link in "Koppelen aan één dimensie". |
| 3 | Opgave 6(a), first hint, "Schrijf de verwachtingswaarde van de commutator (commutator) als twee inproducten" | minor | Bracket with the same word in both languages. | "Schrijf de verwachtingswaarde van de commutator als twee inproducten" |
| 4 | Opgave 4(a), Koppelen aan één dimensie, "van de [oneindig diepe rechthoekige put](...) (infinite square well) uit de les op $0 < x < a$"; 4(b), Aansluiten aan de rand, "van de [eindig diepe rechthoekige put](...) (finite square well) uit de les met breedte $2a$" | minor | Word order: "op $0 < x < a$" and "met breedte $2a$" now attach to "de les" instead of to the well. | "van de [eindig diepe rechthoekige put](...) (finite square well) met breedte $2a$ uit de les"; "van de oneindig diepe rechthoekige put op $0 < x < a$ uit de les" |
| 5 | Opgave 1, Wat een gebonden toestand vraagt, "uniek op een totale constante na" | minor | "overall constant" is a constant factor; "totale constante" reads as a sum. | "uniek op een constante factor na" |
| 6 | Opgave 6(c), first hint, "geeft dat $\langle\hat T\rangle$ in alleen $E_n$" | minor | "in terms of $E_n$ alone" needs a verb in Dutch. | "geeft dat $\langle\hat T\rangle$, uitgedrukt in alleen $E_n$" |
| 7 | Opgave 6(c), mistake note of `alpha^2/n^2`, "De vraag is naar de wortel daaruit." | minor | Not idiomatic Dutch. | "Gevraagd wordt de wortel daaruit." |
| 8 | Opgave 7(c), Controleer de uitkomst, "Eén ding gaat niet van waterstof over" | minor | Calque of "does not carry over"; unclear in Dutch. | "Eén ding is anders dan bij waterstof" |

The translation is accurate and complete: every statement asks what its box checks, all boxes and choices are unchanged, and there are no meaning, physics or number errors. The findings are three bracket points and five wording points, none of which affects an answer.

parity.py: OK. spotcheck.py: three hits, all judged above (no finding). status: draft.

## Resolution (2026-12-04, by the translator)

1. Applied: second bracket "(expectation values)" in Opgave 3(b) removed.
2. Applied: "(infinite square well)" added in 4(a) "Het idee" and removed after the link in "Koppelen aan één dimensie".
3. Applied: same-word bracket "(commutator)" in the 6(a) hint removed.
4. Applied: "op $0 < x < a$ uit de les" and "met breedte $2a$ uit de les".
5. Applied: "uniek op een constante factor na".
6. Applied: "geeft dat $\langle\hat T\rangle$, uitgedrukt in alleen $E_n$".
7. Applied: "Gevraagd wordt de wortel daaruit."
8. Applied: "Eén ding is anders dan bij waterstof:".

Also, per the orchestrator's decision on "de haak": the 3(a) hint now reads "De factor tussen haakjes heeft een term zonder $\cos\theta$ ...". Answer boxes unchanged. parity.py: OK. spotcheck.py: only the plain-maths labels already reported to the orchestrator. status: draft.
