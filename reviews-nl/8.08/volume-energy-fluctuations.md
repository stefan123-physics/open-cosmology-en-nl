Reviewer: Opus. Pair: content/year-4/8.08/volume-energy-fluctuations.mdx / content-nl/year-4/8.08/volume-energy-fluctuations.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, two leadsTo strings), the intro, all four sections, all eighteen Formula labels, both Plots (curve labels, axis labels, captions), the worked example with its four Steps, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right: "verricht het arbeid $P\,dV$ op de buitenwereld", "$\bar V$ het volume waarbij $-\partial A/\partial V$ gelijk is aan de druk van buiten", "Differentiëren naar $P$ geeft binnen de integraal een factor $-\beta V$" (no "naar beneden" calque), "heeft het bad $E$ afgestaan, en is zijn entropie $E/T$ lager", "dan valt de term $-E/T$ uit de kromming weg", "(de entropie is concaaf)", "hoeveel het volume meegeeft als de druk ... verandert", "de parabool kantelt, en haar minimum verschuift", "staat het kwadraat buiten het gemiddelde ... waar het gemiddelde van het kwadraat bedoeld is". Numbers in prose are in Dutch notation ("0,20 nm", "0,01 nm", "0,5 nm", "273,15 K", "101 325 Pa", "2,1%"); decimals inside `$…$` keep the point. No stand-alone English `\text{}` word is left (`\text{tot}`, `\text{const}` only). Pronouns are right throughout, including the pair "aflezen aan $A(V, T)$, als $k_BT$ gedeeld door haar kromming, of aan $G(P, T)$, als $-k_BT$ keer zijn kromming" (de vrije energie: haar; de Gibbspotentiaal: hij/zijn), "Definieer hem" (de Gibbspotentiaal), "de cantilever ... zijn punt", "de punt" (the tip, correctly "de"), "de zuiger ... Wen tekent hem".

Term brackets, checked from the top: the summary carries kromming, ideaal gas, Gibbspotentiaal, warmtebad, entropie, vrije energie, respons and fluctuatie; the body adds samendrukbaarheid, zuiger, arbeid, Gaussische functie, variantie, geconjugeerd paar, warmtecapaciteit, fluctuatie-dissipatietheorema, ruis, atoomkrachtmicroscoop, stijfheid, wortel uit het gemiddelde kwadraat, kosmische achtergrondstraling, zwartelichaamsstraling, inflatie and quantumfluctuaties. "het kanonieke ensemble" and "het microkanonieke" occur only inside the bracketed remark "(Daarom geeft ook ...)", so they rightly have no bracket. Missing: "eenatomig" (finding 2).

spotcheck.py: no hits.

Term choices (the orchestrator's questions):
- "de respons (response)": as on the previous page, TERMEN and 8.044. "responsen" (quiz 2) is the right plural. Keep.
- "het fluctuatie-dissipatietheorema (fluctuation–dissipation theorem)": TERMEN main list; "het" is right for "theorema". The main list marks "de fluctuatie-dissipatiestelling" as an alternative; the owner may pick one, but the page follows the list. Keep.
- "de cantilever": Dutch AFM practice uses the English word, and the page explains it at once ("een minuscule cantilever, een veer met stijfheid"; quiz "een minuscule veer"). Accept as a loanword (not italic jargon under decision 21); add to TERMEN so later pages agree.
- "de thermische uitwijking" (thermal jitter): good; "uitwijking" is the TERMEN word for the displacement of an oscillator (18.03 row), and "thermisch" carries the "jitter". The same "uitwijking" also renders "deflection" in part (a); acceptable, since the contrast is carried by "thermische" versus "die een kracht van 1 pN veroorzaakt" ("de doorbuiging" would also do).
- "de wortel uit het gemiddelde kwadraat (root mean square)": the site's usual rendering (over 30 uses on Dutch pages). Keep.
- "het geconjugeerde paar (conjugate pair)", "de atoomkrachtmicroscoop (atomic force microscope, AFM)", "de stijfheid" (TERMEN), "de kosmische achtergrondstraling" (TERMEN main list), "het kader in de kantlijn" (margin box): all right.
- "het smalle uiteinde van de schuifregelaar": a word-for-word calque; in Dutch a slider has no "narrow end". What is meant is the low-$N$ end of the range. See finding 3.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Summary, "de kans erop gaat als exp[−β(A + PV)]" | minor | TERMEN (row "goes as", all pages): "is evenredig met", never "gaat als". | "Een gas dat op vaste druk wordt gehouden, heeft een fluctuerend volume: de kans erop is evenredig met exp[−β(A + PV)], en ..." |
| 2 | "Energiefluctuaties", "Voor een eenatomig ideaal gas neemt Wen de entropie per deeltje" | minor | First use of a subject term without the English bracket; earlier 8.08 and 8.044 pages write "eenatomig (monatomic)". | "Voor een eenatomig (monatomic) ideaal gas neemt Wen de entropie per deeltje ..." |
| 3 | First Plot caption, "dus lees het smalle uiteinde van de schuifregelaar alleen als de trend" | minor | Calque; a slider has no "narrow end" in Dutch. Meant: the small-$N$ settings. | "dus lees de kleinste waarden op de schuifregelaar alleen als een trend." |
| 4 | "Energiefluctuaties", "dus een macroscopisch lichaam in een warmtebad heeft in de praktijk een bepaalde energie" | minor | "een bepaalde energie" reads as "a certain (some) energy"; "definite" is "welbepaald". | "heeft in de praktijk een welbepaalde energie." |
| 5 | "Volumefluctuaties bij vaste druk", "In beide gevallen is het de dichtheid $N/V$ die fluctueert, met dezelfde relatieve hoeveelheid." | minor | Calque of "by the same relative amount". | "In beide gevallen is het de dichtheid $N/V$ die fluctueert, en relatief even sterk." |
| 6 | "Fluctuatie en respons", "Al deze resultaten zijn één regel" | minor | Results are not a rule; they follow from one rule. | "Al deze resultaten volgen uit één regel (aantekeningen, pagina 47, punt ④)." |
| 7 | Same section, "Een gas duwt tegen een zuiger waarop een vaste druk van buiten $P_0$ drukt" | minor | Word order puts the symbol after "van buiten"; it names the pressure. | "Een gas duwt tegen een zuiger waarop van buiten een vaste druk $P_0$ drukt" |

Note on the English page (not a finding on the Dutch): no plain maths in the English titles, labels or captions. One physics point in the English worked example, Step "(a) The response": "averaging over many readings, or a stiffer or colder cantilever, is needed". A stiffer cantilever lowers the jitter $\sqrt{k_BT/k_s}$ but lowers the deflection $F/k_s$ more, so the signal-to-noise ratio $F/\sqrt{k_sk_BT}$ gets worse; a softer (or colder) cantilever helps. The English (and then the Dutch "een stijvere of koudere cantilever") should say "softer" ("een slappere of koudere cantilever"). The owner should fix the English first, with calcs/8.08/volume-energy-fluctuations.yaml if it quotes the sentence.

Overall: a faithful, well-built translation with correct thermodynamics and careful pronouns (haar for the free energy, zijn for the Gibbs potential, in one sentence). No errors in the translation. The fixes are the banned "gaat als", one missing "(monatomic)" bracket, the "smalle uiteinde van de schuifregelaar" calque and a few small phrasings; the English page has one physics slip (a stiffer cantilever does not help) that should be fixed at the source.

## Resolution (2026-12-04, by the translator)

1. Applied: summary "de kans erop is evenredig met exp[−β(A + PV)]".
2. Applied: "Voor een eenatomig (monatomic) ideaal gas neemt Wen ...".
3. Applied (orchestrator's wording): "dus lees de kleinste waarden op de schuifregelaar alleen als een trend."
4. Applied: "heeft in de praktijk een welbepaalde energie."
5. Applied: "die fluctueert, en relatief even sterk."
6. Applied: "Al deze resultaten volgen uit één regel".
7. Applied: "waarop van buiten een vaste druk $P_0$ drukt".

English physics slip (confirmed by the orchestrator, SNR = F/√(k_s k_BT)): in content/year-4/8.08/volume-energy-fluctuations.mdx, Step "(a) The response", "a stiffer or colder cantilever" is now "a softer or colder cantilever"; calcs/8.08/volume-energy-fluctuations.yaml does not quote the sentence, so it is unchanged. Dutch: "een slappere of koudere cantilever". translatedFrom refreshed to "6f3898cf77bc".

parity.py: OK. spotcheck.py: no hits. No control characters. status: draft.
