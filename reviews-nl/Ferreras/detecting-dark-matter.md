Reviewer: Claude Opus 5.5. Pair: content/year-5/Ferreras/detecting-dark-matter.mdx / content-nl/year-5/Ferreras/detecting-dark-matter.mdx.

I checked the page paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, three flashcards, the leadsTo line), every heading, the eight Formula labels, the book note on the Maxwellian normalisation, both worked examples with their problem and step titles, the neutrino-floor and annual-modulation paragraphs, the indirect, collider and axion sections and the summary. Meaning, order, maths and attributes match the English; the quiz choices keep their order and stay right or wrong in the same way. Parity: OK. No em dashes. Recomputed: $\mu = 100 \times 122/222 \approx 55$ GeV; $v/c = 230/299\,792 \approx 7.7 \times 10^{-4}$; $2 \times 55^2 \times (7.7 \times 10^{-4})^2/122 \approx 2.9 \times 10^{-5}$ GeV ≈ 29 keV; $1000/131 \times 6.02 \times 10^{23} \approx 4.6 \times 10^{24}$; $3 \times 10^{-3} \times 10^{-42} \times 2.3 \times 10^7 \times 4.6 \times 10^{24} \approx 3.2 \times 10^{-13}$ s⁻¹ kg⁻¹ ≈ $10^{-5}$ kg⁻¹ yr⁻¹, one event per hundred tonne-years. Prose numbers ("0,3 GeV/cm³") have the decimal comma.

Relative clauses checked: "een bovengrens … en zo'n bovengrens sluit al veel kandidaten uit" (the limit rules out candidates, as in English); "een spinafhankelijk deel, waarvoor dat niet geldt"; "de baanbeweging van de Aarde …, die er in de loop van het jaar bij wordt opgeteld of van wordt afgetrokken" (passive, right direction); "Een atoomkern in de detector die terugslaat nadat een deeltje van donkere materie hem heeft geraakt" (the nucleus recoils, the particle strikes it). All read the right way round. "Letterlijk genomen wijst ze op …": "ze" is the modulation, as intended.

Spot-check hits, judged:
- "bracket 'deeltje (golflengte )' is not at the first use": false positive; the bracket holds an aside with maths, not an English term.
- line 52, step title "Snelheid in eenheden van c" with plain-text maths: copied from the English step title "Speed in units of c"; left to the orchestrator, as the task says.

`\text{}` words in Formula tex: "(annihilatie)" and "(verval)" in Eq. (6.18) are stand-alone words in a formula and are translated, as STIJL.md §3 and TRANSLATOR-UNI.md require; earlier Dutch pages do the same (`\quad\text{(verval)}`, `\text{(straling)}`, `\text{(materiegedomineerd)}`). Correct. The unit symbols (`\text{keV}`, `\text{GeV}`, `\text{yr}`) and the sub/superscript labels (`v_\text{min}`, `E_\text{th}`, `\tau_\text{dec}`, `f_\text{LAB}`) are unchanged, as they must be.

Judgement on the translator's term choices:
- de luminositeit (luminosity), for the collider beam: accepted and recommended for the term list. It is the established Dutch word in particle physics, and keeping "de lichtkracht" for the astronomical luminosity (main list) avoids reading the beam quantity as a power. The gloss in brackets ("het aantal botsingen per tijdseenheid per eenheid van werkzame doorsnede") renders "collision rate per unit cross-section" exactly; "de piekluminositeit" follows.
- de botsingsversneller (collider): not accepted; see #1. Account A's 8.033 additions in TERMEN.md give "collider: de deeltjesbotser", used on the Dutch 8.03 and 8.033 pages ("Een deeltjesbotser (collider)", "een lineaire deeltjesbotser (linear collider)").
- de terugslag / de terugslagenergie (recoil / recoil energy): main list ("de terugslag"); good.
- het massamiddelpuntsstelsel (centre-of-mass frame): the main list has "het zwaartepuntsstelsel" with "ook: het massamiddelpuntsstelsel"; the orchestrator decision of 2026-12-04 (8.033 Problem Set 6) and the 8.01 pages use "het massamiddelpuntsstelsel". Accepted.
- spinafhankelijk / spinonafhankelijk (spin-dependent / spin-independent): good; as on the 8.06 Problem Set 9 page.
- het aantal gebeurtenissen per tijdseenheid (event rate), with "het aantal verstrooiingen per tijdseenheid" for "scattering rate" (Ferreras additions, Practice Set 4): good, and the rule "… per tijdseenheid only for counts per unit time" is met.
- de drempelenergie (threshold energy): good.
- de gevoeligheidskrommen (sensitivity curves): good; "kromme" matches "rotatiekromme", "lichtkromme" on the earlier Ferreras pages.
- de deeltjeslawines (showers): accepted; "lawines van secundaire straling" is the wording of the earlier Dutch pages for cosmic-ray showers. See #6 for one sentence.
- de resonantieholte (resonant cavity), with "de holte (cavity)" in the summary: good, and consistent with "resonantieholtes" on the Dutch wimps-and-axions page.
- de referentiewaarde voor een thermisch relict (thermal-relic benchmark): accepted. The main list has "benchmark: de maatstaf (ook: het referentiepunt)", but this benchmark is a number, and the 8.902 additions already use "de referentiewaarde" for "fiducial value"; "referentiewaarde" reads best here. Worth recording as a Ferreras addition.
- Also accepted: het WIMP-wonder (as on wimps-and-axions and the 8.902 freeze-out page), de neutrinovloer (main list), de jaarlijkse modulatie, de haloscoop / helioscopen, het higgsboson (as on the 8.286 and 8.03 pages), het Standaardmodel (main list), de werkzame doorsnede (decision 18), de gezichtslijn, de sterevolutie, "helemaal bij af" for "square one".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Title, summary, quiz 1 choice 3, flashcard 1, heading "Productie in botsingsversnellers", its first sentence, summary bullet 4 | minor | "botsingsversneller" is a new coinage; TERMEN.md (Account A, 8.033 additions) has "collider: de deeltjesbotser", used on the Dutch 8.03 and 8.033 pages. (The Dutch wimps-and-axions page of this batch has "zoektochten bij deeltjesversnellers" in its leadsTo for "collider searches": align that page too.) | Replace every "botsingsversneller(s)" by "deeltjesbotser(s)": title "Donkere materie detecteren: direct, indirect en in deeltjesbotsers"; summary "… of het in een deeltjesbotser (collider) maken …"; heading "Productie in deeltjesbotsers"; "Een deeltjesbotser laat deeltjes uit het Standaardmodel op elkaar botsen; …"; quiz "Ontbrekende energie in een deeltjesbotser"; flashcard "… in deeltjesbotsers (ontbrekende energie)"; summary "Deeltjesbotsers zouden donkere materie kunnen maken, …". |
| 2 | Introduction, "Alle aanwijzingen voor donkere materie zijn tot nu toe gravitationeel, en die leggen alleen haar massa en haar verdeling vast." | minor | "vastleggen" (determine, fix) is stronger than "constrains"; the evidence only limits the mass and distribution. | "…, en die geven alleen informatie over haar massa en haar verdeling." (or "… en die leggen alleen beperkingen op aan haar massa en haar verdeling.") |
| 3 | Introduction, "Alle niet-gravitationele detecties zijn mislukt." | minor | A "detection" that failed is a contradiction in Dutch; the English means the attempts. | "Alle pogingen om haar op een niet-gravitationele manier te detecteren, zijn mislukt." |
| 4 | Directe detectie, "Drempels van ongeveer 1 keV bepalen wat de lichtste detecteerbare deeltjes zijn." | minor | First use of the subject term "drempel" on the page without its bracket (the later bracket is on the different term "drempelenergie (threshold energy)"). | "Drempels (thresholds) van ongeveer 1 keV bepalen wat de lichtste detecteerbare deeltjes zijn." |
| 5 | Indirecte detectie, "Indirecte zoektochten zoeken de producten waar donkere materie het dichtst is: …" | minor | "zoektochten zoeken" is a clumsy repetition, and "zoeken" without "naar" reads as "look up". | "Bij indirecte zoektochten zoek je naar de producten op plaatsen waar donkere materie het dichtst is: …" (or "Indirecte zoektochten richten zich op de producten …"). |
| 6 | Indirecte detectie, "… zien de deeltjeslawines (showers) van zeer energierijke fotonen in de atmosfeer." | minor | "deeltjeslawines van fotonen" can be read as showers made of photons; the showers are caused by them. | "… zien de deeltjeslawines (showers) die zeer energierijke fotonen in de atmosfeer veroorzaken." |
| 7 | Indirecte detectie, "De totale flux in de lijn groeit met de integraal van $n_\chi^2$ langs de gezichtslijn (line of sight), …" | minor | "groeit met" reads as "grows by (an amount)"; the English "grows as" means proportionality. | "De totale flux in de lijn is evenredig met de integraal van $n_\chi^2$ langs de gezichtslijn (line of sight), …" |
| 8 | Productie in botsingsversnellers, "… bij een hoog genoeg energie kunnen er paren …" | minor | "een hoog genoeg energie" is grammatically awkward with a de-word. | "… bij een voldoende hoge energie kunnen er paren …" |
| 9 | Directe detectie, "Het **DAMA/LIBRA**-experiment, dat kristallen van natriumjodide gedoteerd met thallium gebruikt, …" | minor | The participle phrase after the noun is English word order. | "Het **DAMA/LIBRA**-experiment, dat met thallium gedoteerde kristallen van natriumjodide gebruikt, …" |
| 10 | Samenvatting, bullet 2, "De aantallen zijn piepklein (rond één gebeurtenis per honderd tonjaar …)" | minor | "Rates" loses its "per unit time"; "de aantallen" alone is vague. | "De aantallen gebeurtenissen per tijdseenheid zijn piepklein (rond één gebeurtenis per honderd tonjaar …)" |

Note on the English page (not a Dutch finding): the step title "Speed in units of c" has plain-text maths; it is copied as it is in Dutch, and the orchestrator handles it in both languages.

Overall: a faithful, readable translation at graduate level. Every formula, number and quiz answer carries over, the `\text{}` words in Eq. (6.18) are rightly translated, and "de luminositeit" for the beam is a good choice that keeps "de lichtkracht" free for astronomy. No errors; the ten minor points are one term inconsistency (collider: use "de deeltjesbotser" as on the 8.03 and 8.033 pages), one missing bracket and some phrasing.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "de deeltjesbotser" everywhere (title, summary, quiz 1 choice 3, flashcard 1, heading "Productie in deeltjesbotsers", its first sentence, summary bullet 4); no "botsingsversneller" left. The wimps-and-axions page belongs to another translator and was not touched. |
| 2 | Applied: "…, en die geven alleen informatie over haar massa en haar verdeling." |
| 3 | Applied: "Alle pogingen om haar op een niet-gravitationele manier te detecteren, zijn mislukt." |
| 4 | Applied: "Drempels (thresholds) van ongeveer 1 keV …". |
| 5 | Applied (second suggestion): "Indirecte zoektochten richten zich op de producten op plaatsen waar donkere materie het dichtst is: …". |
| 6 | Applied: "… zien de deeltjeslawines (showers) die zeer energierijke fotonen in de atmosfeer veroorzaken." |
| 7 | Applied: "De totale flux in de lijn is evenredig met de integraal …". |
| 8 | Applied: "bij een voldoende hoge energie". |
| 9 | Applied: "dat met thallium gedoteerde kristallen van natriumjodide gebruikt". |
| 10 | Applied: "De aantallen gebeurtenissen per tijdseenheid zijn piepklein …". |

English changes mirrored (translatedFrom 308fff7e80f3): step title "Snelheid in eenheden van $c$"; quiz 4 "met $\\mu$ de gereduceerde massa" and the explanation starting "$\\mu \\approx 55$ GeV"; flashcard 2 "de spinonafhankelijke $\\sigma$"; flashcard 3 "$\\omega = 2\\pi$/yr"; maths identical to the English.

parity.py: OK. status: draft.
