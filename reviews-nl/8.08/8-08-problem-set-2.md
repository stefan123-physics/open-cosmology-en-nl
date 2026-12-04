Reviewer: Claude Opus 5.5. Pair: content/year-4/8.08/8-08-problem-set-2.mdx / content-nl/year-4/8.08/8-08-problem-set-2.mdx.

**Answer boxes first.** Part by part, every Dutch statement asks what its box checks: 1(a) $P(+\frac12)$ and $P(-\frac12)$ (the state along the field has "de hoogste energie", kept); 1(b) $\langle S_z\rangle$ with its sign; 1(c) $\chi$ as defined with $S_z$; 1(d) the size $|\langle S_z\rangle|$ as a decimal; 2(a) $Q_1$ with the measure $d^3p\,d^3q/h^3$; 2(b) $E$ and $C$; 3(a) $S/Nk_B$ as a function of $x$ and $T_f$ for a field lowered to $B_f$; 3(b) $T_f/T$ as a decimal, with the monatomic gas at fixed volume; 4(a) $v_p$; 4(b) $\langle v\rangle$; 4(c) $\langle v\rangle$ in m/s; 4(d) the fraction faster than $2v_p$; 5(a) $dT/dz$; 5(b) $\nu$ in $P \propto T^\nu$; 5(c) $(\gamma - 1)/\gamma$ for air; 5(d) $-dT/dz$ in K/km ("Met hoeveel kelvin per kilometer neemt de temperatuur af"). Every mistake note still explains its own wrong expression and carries no English-term bracket. "Zo geef je antwoord" keeps the typing names (`muB`, `kB`, `hbar`, `w`, `gam`, `Bf`, `pi`).

Then the language: frontmatter, the introduction, "Zo geef je antwoord", the notation paragraph, every Exercise and Step title, the Formula labels, hints, solutions and mistake notes. Terms follow the term extract and the earlier 8.08 and 8.044 pages: "de toestandssom", "het kanonieke ensemble", "de Boltzmannfactor", "het warmtebad", "de wet van Curie", "het magneton van Bohr", "de valversnelling" for $g$ in Problem 5, "de spinsusceptibiliteit", "de faseruimte", "de deeltjesdichtheid", "de niveauafstand", "de (complementaire) errorfunctie" (as 8.044 Set 8), "de wortel uit het gemiddelde kwadraat van de snelheid" for the rms speed (term list, 8.06 Problem Set 7), "het hydrostatisch evenwicht", "de vrijheidsgraden". Numbers in prose use the decimal comma (4,6%), numbers inside maths keep the point.

The translator's choices asked about:
- "de gemiddelde snelheid (mean speed)" and "de meest waarschijnlijke snelheid (most probable speed)": right. Decision 8 asks for "de baansnelheid" only where the English contrasts speed with velocity or means distance over time; here no velocity is in play, $v$ is defined as the speed in the distribution itself, and "baansnelheid" (a speed along a path or orbit) would read oddly for molecules in a gas. 8.044 Set 8 and the 8.08 lesson information-equipartition-ideal-gas use the same words. No finding.
- "Gaussische integralen (Gaussian integrals)" (2(a), first hint) and "elke integraal een Gaussische integraal" (2(a), "Het idee"): the term list has "de integraal van Gauss" (18.01 Problem Set 8), and the reviewed 8.08 lesson van-der-waals-equation uses it; 8.044 Set 8 used "Gaussische integralen". Within 8.08 the term-list form should win (finding 4). The adjective "Gaussisch" in "Gaussische factor", "Gaussische verdeling" and "een Gaussische functie" is fine.
- "in dit langzame, adiabatische (adiabatic) proces" for "in this slow (adiabatic) process": acceptable. The English bracket equates "slow" with "adiabatic"; the two Dutch adjectives in a row carry the same reading, and keeping the English bracket form ("langzame (adiabatische)") would put the term bracket right after another bracket. The bracket stands at the first body use of "adiabatisch". No finding.
- "de adiabatenwet (adiabatic law)": understandable but rare in Dutch (a calque of German "Adiabatengleichung"); finding 12.
- "de droogadiabatische temperatuurgradiënt (dry adiabatic lapse rate)": right; Dutch meteorology uses "droogadiabatisch" as one word, and "de gradiënt voor opstijgende droge lucht" follows it naturally.

spotcheck.py hits, judged:
- "bracket 'druk (pressure)' is not at the first use; 'druk' already occurs earlier (body line ~9)": the earlier hit is "druk op Controleren" (the verb); a false hit.
- "bracket 'snelheid (root-mean-square speed)' is not at the first use": the term first stands in the mistake note of 4(b); the bracket rightly goes to the first reader-visible use after it, in the Step "Controleer de uitkomst" of 4(b). No finding.
- line 618 "after 'de snelheid' ... (check: haar/die?)": no pronoun refers to it; a false hit.
- labels 209, 607, 617, 831 "label has maths as plain text ['T', 'K'] / ['m', 's'] / ['K']": these are unit symbols after numbers ("bij 1 T en 1 K", "in m/s", "bij 300 K", "in K/km"), exactly as in the English labels; not maths. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Introduction, second paragraph, "(de lucht is een ideaal gas (ideal gas), de combinatie ...)" | minor | Term bracket inside a bracketed aside (rules of this run). | Drop it here and put it at the first use outside the aside, Opgave 3(b): "in thermisch contact (thermal contact) met een klassiek ideaal gas (ideal gas) van $N$ deeltjes". |
| 2 | Opgave 1, intro, "(voor een elektron wijst het magnetisch moment (magnetic moment) tegen de spin in)" | minor | Term bracket inside a bracketed aside, directly before the aside's closing bracket. | Drop it here; put it at the next use, Opgave 1(b), Step "Controleer de uitkomst": "dus het magnetisch moment (magnetic moment) $-g\mu_B\langle S_z\rangle$ wijst erlangs." |
| 3 | Opgave 1(a), Step "Controleer de uitkomst", "voor $T \to 0$ zit de spin in het onderste niveau (lower level)" | minor | The English says "the lower state" here; the bracket gives an English term the English sentence does not use, for an everyday word that needs none. | "voor $T \to 0$ zit de spin in de onderste toestand" (no bracket), or keep "het onderste niveau" without the bracket. |
| 4 | Opgave 2(a), first hint, "zes Gaussische integralen (Gaussian integrals)"; "Het idee", "is elke integraal een Gaussische integraal" | minor | Term list (binding) and the 8.08 lesson van-der-waals-equation have "de integraal van Gauss". | "De integraal valt uiteen in zes integralen van Gauss (Gaussian integrals): ..."; "en voor een kwadratische energie is elke integraal een integraal van Gauss." |
| 5 | Opgave 1(a), second mistake note, "en de twee niveaus verschillen g μ_B B, niet g μ_B B/2" | minor | "verschillen" without "met" or "in energie" reads as a fragment (as in reviews-nl/8.07/8-07-problem-set-8.md, finding 8). | "en de energieën van de twee niveaus verschillen g μ_B B, niet g μ_B B/2" |
| 6 | Opgave 2(c), Step "Controleer de uitkomst", "een stuggere val drukt de atomen dichter naar het midden" | minor | "stug" is said of materials or people; for a trap (a spring constant) Dutch physics says "stijf". | "een stijvere val drukt de atomen dichter naar het midden" |
| 7 | Opgave 3(a), second mistake note, "met een plusteken zou de entropie groter worden dan N k_B ln 2, meer dan twee toestanden per spin toelaten." | minor | The apposition does not parse in Dutch ("meer dan ... toelaten" lacks a relative). | "... groter worden dan N k_B ln 2, het maximum dat twee toestanden per spin toelaten." |
| 8 | Opgave 3(a), mistake note of the $T_f$ box, "x = g μ_B B/2k_BT vast houden betekent" | minor | Separable verb written apart. | "x = g μ_B B/2k_BT vasthouden betekent ..." |
| 9 | Opgave 3(a), Step "Controleer de uitkomst", "Zo bereikt deze methode temperaturen van millikelvins." | minor | Unit names take no plural -s in Dutch. | "Zo bereikt deze methode temperaturen van enkele millikelvin." |
| 10 | Opgave 5, intro, "in de uniforme zwaartekracht $g$"; "constant over het gebied van temperaturen hier" | minor | $g$ is "de valversnelling" by the page's own notation paragraph; "het gebied van temperaturen" is a calque. | "in een uniform zwaarteveld met valversnelling $g$"; "constant over het temperatuurgebied hier" |
| 11 | Opgave 5(b), first mistake note, "De vraag is naar P als een macht van T." | minor | "De vraag is naar" is not idiomatic. | "Gevraagd wordt P als macht van T." |
| 12 | Opgave 5(b), Step "Controleer de uitkomst", "de bekende adiabatenwet (adiabatic law) $PV^\gamma = \text{const}$" | minor | "adiabatenwet" is rare in Dutch; a Dutch student knows this law as "de wet van Poisson" or as the law for an adiabatic process. | "de bekende wet voor een adiabatisch proces (adiabatic law), $PV^\gamma = \text{const}$, ..." (or "de wet van Poisson (adiabatic law)") |
| 13 | Opgave 5(b), "Het idee", "de ideale-gaswet (ideal gas law)" | minor | Spelling differs from 8.044 (Sets 3 and 5, first-law) and the 8.08 lesson grand-partition-function, which write "de ideale gaswet". | "de ideale gaswet (ideal gas law)" |
| 14 | Opgave 5(c), Step "Controleer de uitkomst", "zoals zijn tabel van rotatie- en vibratietemperaturen op dezelfde pagina laat zien" | minor | English "implies": the table does not show $c_V = \frac52k_B$ directly, it implies it; "laat zien" strengthens the claim about Wen's notes. | "zoals uit zijn tabel van rotatie- en vibratietemperaturen op dezelfde pagina volgt." |

Plain maths in the English labels, titles and captions: none found.

Overall: an accurate translation; every statement asks exactly what its box checks, and the physics (the sign of the average spin and of $\chi$, the constant $B/T$ in adiabatic demagnetization, the entropy the gas pays for the spins, the ordering $v_p < \langle v\rangle < v_{\text{rms}}$, the sign of the lapse rate) is intact. The findings are two term brackets inside bracketed asides, the term-list form for the Gaussian integral, and a set of small calques and spellings; none changes the meaning.

## Resolution (2026-12-04, by the translator)

1. Applied: bracket dropped inside the aside; now at Opgave 3(b), "met een klassiek ideaal gas (ideal gas) van $N$ deeltjes".
2. Applied: bracket dropped inside the aside; now at Opgave 1(b), "dus het magnetisch moment (magnetic moment) $-g\mu_B\langle S_z\rangle$ wijst erlangs".
3. Applied: "voor $T \to 0$ zit de spin in de onderste toestand" (no bracket).
4. Applied (orchestrator decision): "zes integralen van Gauss (Gaussian integrals)"; "is elke integraal een integraal van Gauss."
5. Applied: "en de energieën van de twee niveaus verschillen g μ_B B, niet g μ_B B/2".
6. Applied: "een stijvere val".
7. Applied: "..., het maximum dat twee toestanden per spin toelaten."
8. Applied: "vasthouden betekent".
9. Applied: "temperaturen van enkele millikelvin."
10. Applied: "in een uniform gravitatieveld (gravitational field) met valversnelling $g$" (TERMEN: gravitational field "het gravitatieveld", not "zwaarteveld"; the bracket is the first use on this page); "constant over het temperatuurgebied hier".
11. Applied: "Gevraagd wordt P als macht van T."
12. Applied (orchestrator decision): "de bekende wet voor een adiabatisch proces (adiabatic law), $PV^\gamma = \text{const}$, ...".
13. Applied (orchestrator decision): "de ideale gaswet (ideal gas law)".
14. Applied: "zoals uit zijn tabel van rotatie- en vibratietemperaturen op dezelfde pagina volgt."

parity.py: OK. spotcheck.py: the hits judged in the review (false "druk op", rms speed after a mistake note, line 618, unit labels), plus "magnetisch moment (magnetic moment)" not at the first use: the earlier use is inside the bracketed aside of Opgave 1, where by this run's rule no term bracket goes (finding 2). status: draft.
