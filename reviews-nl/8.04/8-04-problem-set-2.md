Reviewer: Opus. Pair: content/year-2/8.04/8-04-problem-set-2.mdx / content-nl/year-2/8.04/8-04-problem-set-2.mdx.

**Statements against their answer boxes.** I checked these part by part, and every Dutch statement still asks what its box checks. Ids, values, units, tolerances, expr, vars, names, choice order, `answer` indices and listed mistakes are all unchanged.
- 1(a): $\delta$ as a number without units ("een getal zonder eenheid"), 1%. 1(b): "Bepaal de lengte $\ell$ in fm" with `unit="fm"`. The choice box keeps the English order, so `answer={0}` is still "De Comptongolflengte van het elektron".
- 1(c): "uit te drukken in $\ell$ en $\gamma$ (het vak)". The three mistake notes say the same as in English.
- 1(d): (i) "totale energie $E$ (rustenergie inbegrepen) in MeV" and $v/c$. (ii) "in attometer", with both boxes `unit="am"`. (iii) "in keV" and $\beta$. The sentence before the last box ("accepteert maar 0,3%") matches `tolerance="0.3%"`.
- 2(a): the formula box keeps the names `hbar`, `m`, `e2`, plus "Geef daarna haar waarde in fm". 2(b): $\bar\lambda_C$ and $r_0$ in fm.
- 4(a): the four matrix choices are in the same order ("Bovenste rij (r, t), onderste rij (t, −r)" first). 4(b): "(het keuzevak)" for the defective bomb, and "met alleen $R$ (stel $T = 1 - R$)" for the three formula boxes. 4(c): $f$ in terms of $R$, then "f blijft onder:" 0,5.
- 5(b): "wat is $\gamma^2$ (het getalvak)?" and "Welke $a$ hoort bij de oplossing met het plusteken (het keuzevak)?". 5(c): the choices are in the same order.

**Typing examples.** They use a decimal comma (`1,2e-3`, `1,2 × 10^-3`), and the formula example `l/sqrt(g^2 - 1)` and the symbol names are unchanged. **Notation.** The prose numbers are in Dutch notation ("0,123 nm", "0,002426 nm", "1,10", "239,7 keV", "52 918 fm is 0,529 Å"). Units in `\text{}` are symbols only (MeV, fm, eV Å), so nothing needed translating.

**Orchestrator's maths fixes.** "Een eigenschap van $M$" (3(a)) and "Werk $a$ weg" (5(b)) match the English titles. `parity.py` reports OK.

**spotcheck.py hits.**
- Line 467, "De som en het verschil zijn allebei nul": correct, no pronoun involved.
- Line 726, "De vergelijking moet gelden bij elke $x$ en $t$": correct.

**Translator's open questions.**
- "(frame)" after the third intro link: correct under the orchestrator rule (right after the link text, for "stelsel"). The first two brackets name the link terms the same way as in Set 1.
- 1(c), "de langzame formule wijkt onbegrensd af" for "the slow formula fails without limit": acceptable. It says the same thing: the error grows without bound. An optional smoother version is "dus de afwijking van de langzame formule groeit onbegrensd".
- New terms:
  - "de reflectiviteit" and "de transmissiviteit": acceptable, and in use in Dutch optics. ("de reflectiecoëfficiënt" and "de transmissiecoëfficiënt" are the alternatives.)
  - "de arm (branch)": right, as in Set 1.
  - "het lineair optisch element": right. Note the inflection: "een lineair optisch element", "het lineaire optische element".
  - "de meetkundige rij" with "de reden (ratio)", next to "de meetkundige reeks (geometric series)" in 4(c): right, and the rij/reeks distinction is exactly right.
  - "de gereduceerde Comptongolflengte", with "de bar-Comptongolflengte" as MIT's name: right. Combining the term bracket with MIT's name in one bracket is acceptable, and there is no nesting.
  - "de lineaire deeltjesbotser" follows row 1010 ("de deeltjesbotser").
  - "de omkering (converse)" is the Dutch logic term ("de omkering van een stelling"): acceptable.
  - "het kruisje (dagger)": acceptable. It is already used on another Dutch page ("natuurkundigen gebruiken het kruisje (dagger)").
  - "het behoud van kans": see finding 2.
  - "de tijdsafhankelijkheid": see finding 3.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Brackets missing at first use: "voor de lading Gausseenheden" (intro, values paragraph); "zoals die van een foton" (1(d) Uitwerking, Step (ii), the first "foton" on the page); "een twee-bij-tweematrix van complexe getallen" (Opgave 3 intro); "als de kans voor elke invoer $u$ behouden blijft" (Opgave 3 intro); "De toestand na de eerste bundelsplitser" (4(b), first hint) | minor | Subject terms without their English bracket (STIJL §2). Set 1 brackets "fotonen (photons)", "complex getal (complex number)" and "kansen (probabilities)". | "de lading (charge)"; "zoals die van een foton (photon)"; "complexe getallen (complex numbers)"; "de kans (probability)"; "De toestand (state)" |
| 2 | 3(a) "Schrijf het behoud van kans (conservation of probability)"; Formula label "Behoud van kans" (3(a) Uitwerking) | minor | TERMEN.md row 916 (binding) gives "het behoud van waarschijnlijkheid", also "het kansbehoud". The Dutch Lesson 6 (probability-current) uses "behoud van waarschijnlijkheid". "behoud van kans" is neither, and the glossary will not mark it. | "Schrijf het behoud van waarschijnlijkheid (conservation of probability)"; label "Behoud van waarschijnlijkheid" |
| 3 | 5(c) Uitwerking, "De afspraak": "Haar tijdsafhankelijkheid (time dependence) ... heeft tijdsafhankelijkheid $e^{+i\omega t}$" | minor | The term list (row 1439) writes "tijdafhankelijk" without the s. That is also the Woordenlijst spelling, and Set 3 writes "tijdafhankelijke". | "Haar tijdafhankelijkheid (time dependence) ... heeft tijdafhankelijkheid $e^{+i\omega t}$" |
| 4 | 1(c) Uitwerking, Step title "De vergelijking" | minor | In a maths solution, "De vergelijking" reads as "The equation", but the English means "The comparison". | "De twee vergeleken" (or "Het vergelijken") |
| 5 | 2(b) Uitwerking, "Het idee": "Twee verhoudingen, die elk tot $\alpha$ ineenschrompelen." | minor | "ineenschrompelen" (to shrivel) is a calque of "collapses to". | "Twee verhoudingen, die elk vereenvoudigen tot $\alpha$." |
| 6 | 2(b) Uitwerking, "Controleer de uitkomst": "de lengte waarbij een elektron dat je daarin opsluit relativistisch zou worden" | minor | You cannot confine something "in" a length, and the clause is clumsy. | "de lengte waarbinnen een opgesloten elektron relativistisch zou worden" |
| 7 | 4(a) Uitwerking, "De kolommen": "gaat naar onder als het wordt doorgelaten ... blijft onder als het wordt gereflecteerd" | minor | "naar onder" is Belgian or informal. Standard Dutch is "naar beneden" or "naar onderen". | "gaat naar onderen als het wordt doorgelaten ... blijft onder de plaat als het wordt gereflecteerd" |
| 8 | 4(b), second hint: "de tweede bundelsplitser werkt op wat er overblijft, dat niet meer genormeerd is" | minor | A relative "dat" after "wat er overblijft" is ungrammatical. | "de tweede bundelsplitser werkt op wat er overblijft, en dat is niet meer genormeerd" |

Overall: a faithful and careful translation. It has no meaning, physics or number errors, and every statement, label, choice and listed mistake note checks exactly what the English checks. The findings are a few missing term brackets, the term "behoud van kans" against the binding list, the s in "tijdsafhankelijkheid", and some small wording issues ("De vergelijking" as a Step title, "ineenschrompelen", "naar onder").

Note on the English page: no maths is left as plain text in Formula labels, captions, Step titles or Exercise titles.

## Resolution (2026-12-04, by the translator)

1. Applied: "de lading (charge)", "een foton (photon)", "complexe getallen (complex numbers)", "de kans (probability)", "De toestand (state)".
2. Applied: "het behoud van waarschijnlijkheid (conservation of probability)"; label "Behoud van waarschijnlijkheid".
3. Applied: "tijdafhankelijkheid" (no s) in both places.
4. Applied: Step title "De twee vergeleken".
5. Applied: "die elk vereenvoudigen tot $\alpha$".
6. Applied: "de lengte waarbinnen een opgesloten elektron relativistisch zou worden".
7. Applied: "gaat naar onderen als het wordt doorgelaten ... blijft onder de plaat als het wordt gereflecteerd".
8. Applied: "wat er overblijft, en dat is niet meer genormeerd".

The orchestrator's typeset Step titles and labels are kept. translatedFrom "3191efb3bd3b" (unchanged). Answer boxes unchanged.

parity.py: OK. No control characters. status: draft.
