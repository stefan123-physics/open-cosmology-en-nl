Reviewer: Opus. Pair: content/year-2/8.04/8-04-problem-set-1.mdx / content-nl/year-2/8.04/8-04-problem-set-1.mdx.

**Statements against their answer boxes.** I checked these part by part, and every Dutch statement still asks what its box checks.
- 1(a): $\Delta E/K$ in terms of $\beta$, with the same expr, vars and both mistake notes.
- 1(b): $\beta$ at 50 pm, 1 pm and 1 fm, as three labels with unchanged values.
- 1(c): "Geef de tijd in seconden", with `unit="s"`. The choice box keeps the English order, so `answer={1}` still points to "8 delen per miljoen".
- 1(d): the choices are in the same order and `answer={2}` is kept.
- 2(a): "Typ $K$ en $V$ uitgedrukt in `E`". 2(b): the same symbols, $n$, $E_e$, $\lambda_e$ and $\alpha$.
- 3(a): "in meter", and all four boxes have `unit="m"`. 3(b): "Typ de twee energieën in eV". The three source boxes have `unit="fotonen per seconde"` (translated on purpose, and the question asks "hoeveel fotonen per seconde"). The water box has `unit="fotonen"`. The classical choice keeps `answer={2}` on the radio-wave choice.
- 4(b), 4(c) "(het vak)", 4(d) "(het keuzevak)" and "(het formulevak)": all match their boxes.
- 6(a) to 6(c): "Geef daarna het getal $P_0$", 1% tolerance, as "1% waar het vak dat zegt" announces.
- 7(a) "Bevestigde fractie" and 7(b) "Kans dat ze defect is": both match.

**Mistake notes.** All 18 listed mistake notes say the same as in English. **Typing examples.** They use a decimal comma (`1,5e-38`, `1,5 × 10^-38`), and the formula example `n^2*lam/alpha` and the symbol names `b`, `lam`, `Ee` are unchanged. **Notation.** The prose numbers are in Dutch notation ("0,3%", "2,5 GHz", "0,25 W", "0,11 m/s", "0,986 tegen 0,154", "50 000 fm"). `\text{defective}` became `\text{defect}`, which is right, because it is a stand-alone word (STIJL §3). The subscript `\text{total}` is correctly left alone.

**Checks run.** `parity.py` reports only the inline maths of the newly changed English titles and labels (finding 1). `spotcheck.py` hits:
- "houdt het elektron op zijn cirkel" (line 58), "de snelheid ... (onderdeel b)" and "zoals de afgeleide van $e^{i\theta}$ moet zijn": all correct.
- The four labels and the Step title with plain $i$ and $z$: finding 1.
- "complexe vlak (complex plane)" not at the first use: this is right. The first use is inside a listed mistake note (4(b), `p4-r`), where no bracket is allowed, so the bracket sits correctly at the first prose use in 4(c).
- "getalvakken (onze toevoeging)": this is an aside, not a term bracket, so there is nothing to fix.

**Translator's open questions.**
- Brackets right after the lesson links in the intro: correct under the orchestrator rule (never inside link text, right after it). The three-term brackets "(Mach–Zehnder interferometer, Elitzur–Vaidman bombs)" and "(photoelectric effect, Compton scattering, matter waves)" are acceptable.
- "fotonen (photons)" and "complex getal (complex number)" placed after the intro aside: correct. The intro's "(complexe getallen, fotonen)" is a bracketed aside, so the first allowed place is the first later prose use (3(b) and the Opgave 4 intro), and that is where they are.
- "Gausseenheden (Gaussian units)" as a comma phrase: good. It avoids a bracket inside a bracket and says the same.
- "p. 1" to "p. 4" kept in the intro: right. The sentence explains the citation strings, which stay English (`at="... p. 3"`) and are shown to the reader in that form. It follows the 8.033 model.
- "complexe vlak" without a bracket in the mistake note: right, see above.
- New terms. All of these are acceptable:
  - "de arm" (standard for an interferometer arm) and "de faseverschuiver".
  - "de modulus" (as in 18.03 and 8.05), and "de cartesische vorm" and "de poolvorm" (as in 18.03 and row 833).
  - "de somformules" (the Dutch school name), and "het binomium van Newton" (8.05 uses it too, there with "binomial theorem").
  - "als werkend bevestigd", "met lasers afgekoeld" and "lasergekoeld".
  - "de röntgenstraling" (lower case, as on the 8.033 pages and decision 1's note).
  - "de betrekking van De Broglie" (main list), and "de bommen van Elitzur en Vaidman" (decision 2).
  - "Thermische De Broglie-golflengte" in a label follows decision 30's thermal exception.

  For the lesson-only items: "de afspraak", "de golftoppen", "een Galilei-invariant" and "de waarnemer" are right (see the lesson review). See finding 7 on "gekwadrateerde grootte".

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Formula labels and Step titles changed in the English: "Snelheid op de n-de baan", "Straal van de n-de baan", "Energie van de n-de baan" (2(b)); "Energie van een foton met golflengte λ" (3(b)); Step title and label "Vermenigvuldigen met i", label "iz in cartesische vorm" (4(c)); "Reëel en imaginair deel uit z en zijn geconjugeerde", "Product van z en zijn geconjugeerde" (4(d)) | minor | The English now has the maths in dollars ("Speed on the $n$-th orbit", "... wavelength $\lambda$", "Multiplying by $i$", "$iz$ in Cartesian form", "... from $z$ and its conjugate", "Product of $z$ and its conjugate"). Mirror it. | "Snelheid op de $n$-de baan", "Straal van de $n$-de baan", "Energie van de $n$-de baan", "Energie van een foton met golflengte $\lambda$", "Vermenigvuldigen met $i$" (title and label), "$iz$ in cartesische vorm", "Reëel en imaginair deel uit $z$ en zijn geconjugeerde", "Product van $z$ en zijn geconjugeerde" |
| 2 | Brackets missing at first use: "het uitgestraalde vermogen" (Opgave 1 intro), "de grootte van de versnelling" (same), "$v$ de baansnelheid is" and "in één omwenteling" (1(a)), "licht met frequentie $\nu$" (3(b)), "in het stelsel waarin het elektron ... in rust is" (Opgave 5, first hint), "de kansen dat het foton" (Opgave 6 intro) | minor | Subject terms without their English bracket (STIJL §2). The 8.033 and 8.05 pages bracket "vermogen", "versnelling" and "baansnelheid". | "het uitgestraalde vermogen (power)", "de versnelling (acceleration)", "de baansnelheid (orbital speed)", "één omwenteling (revolution)", "frequentie (frequency) $\nu$", "het stelsel (frame)", "de kansen (probabilities)" |
| 3 | Intro, units paragraph: "de kracht tussen hen de grootte $e^2/r^2$ heeft" | minor | "tussen hen" is used for people. For the electron and the proton, "ertussen" is natural. | "de kracht ertussen de grootte $e^2/r^2$ heeft" |
| 4 | 1(b) Uitwerking, "Een lengteschaal": "De les over de Comptonverstrooiing kwam haar tegen als "ongeveer 2,8 fm"" | minor | A calque of "met it as". A lesson does not "come across" a length. | "In de les over de Comptonverstrooiing kwam ze al voor als "ongeveer 2,8 fm"" |
| 5 | 1(c) Uitwerking, "Relativistische correcties ...": "dus de bijna cirkelvormige baan is ook terecht" | minor | An orbit cannot be "terecht". It is the assumption that is justified. | "dus ook de aanname van een bijna cirkelvormige baan is terecht" |
| 6 | 1(c) Uitwerking, "Controleer de uitkomst": "Licht doorkruist $r_i$ in ..." | minor | "doorkruisen" means criss-crossing an area. Here light covers the distance $r_i$. | "Licht legt de afstand $r_i$ af in $1.7\times 10^{-19}$ s" |
| 7 | 1(d) Uitwerking: "maar zoals onderdeel (b) liet zien, is het model daarvoor al bezweken" | minor | "bezweken" (collapsed) is a metaphor the English does not have, and the orchestrator renders "fails" as "voldoet niet". | "maar zoals onderdeel (b) liet zien, voldoet het model daarvoor al niet meer" |
| 8 | Opgave 6(a), second hint "de gekwadrateerde grootte van een som" and the Uitwerking "neem de gekwadrateerde grootten" | minor | The term list (row 959) prefers "het kwadraat van ..." to "gekwadrateerde ...". | "het kwadraat van de grootte van een som van twee complexe termen"; "en neem de kwadraten van de grootten" |
| 9 | Opgave 7(a): "tot haar toestand boven redelijke twijfel vaststaat"; also "De andere bommen": "boven redelijke twijfel zeker" | minor | "boven redelijke twijfel" is a calque of "beyond reasonable doubt". The Dutch phrase is "buiten redelijke twijfel" or "zonder redelijke twijfel". | "tot haar toestand buiten redelijke twijfel vaststaat"; "maakt haar toestand buiten redelijke twijfel zeker" |
| 10 | 7(a) Uitwerking, "Het idee": "Een foton bij D0 laat je waar je was" | minor | A calque of "leaves you where you were". | "Een foton bij D0 brengt je niets verder, dus je probeert het opnieuw." |

Overall: a careful translation. It has no meaning, physics or number errors, and every statement, label, choice and listed mistake note checks exactly what the English checks, with Dutch typing examples and units. The findings are mirroring the newly typeset English labels and titles, a set of missing term brackets in Opgave 1, and a few calques ("kwam haar tegen", "boven redelijke twijfel", "laat je waar je was", "bezweken").

Note on the English page: after the changes listed in the task, no plain maths is left in Formula labels, captions, Step titles or Exercise titles. Answer-choice texts ("−e²/(2 r) bij r = 50 pm") and mistake notes stay plain by rule.

## Resolution (2026-12-04, by the translator)

1. Applied, mirroring the English TeX: "Snelheid/Straal/Energie op/van de $n$-de baan", "met golflengte $\lambda$", "Vermenigvuldigen met $i$" (Step title and label), "$iz$ in cartesische vorm", "Reëel en imaginair deel uit $z$ en zijn geconjugeerde", "Product van $z$ en zijn geconjugeerde".
2. Applied: "vermogen (power)", "versnelling (acceleration)", "baansnelheid (orbital speed)", "omwenteling (revolution)", "frequentie (frequency)", "stelsel (frame)", "kansen (probabilities)".
3. Applied: "de kracht ertussen".
4. Applied: "In de les over de Comptonverstrooiing kwam ze al voor als ...".
5. Applied: "dus ook de aanname van een bijna cirkelvormige baan is terecht".
6. Applied: "Licht legt de afstand $r_i$ af in ...".
7. Applied: "voldoet het model daarvoor al niet meer".
8. Applied: "het kwadraat van de grootte van een som ..."; "neem de kwadraten van de grootten".
9. Applied: "buiten redelijke twijfel" in both places.
10. Applied: "Een foton bij D0 brengt je niets verder, dus je probeert het opnieuw."

translatedFrom refreshed to "37d548035aa2".

parity.py: OK. spotcheck.py: only the known false positives (pronoun hits, "complexe vlak" first used in a mistake note, "getalvakken (onze toevoeging)"). No control characters. status: draft.
