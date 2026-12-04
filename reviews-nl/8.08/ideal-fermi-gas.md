Reviewer: Opus. Pair: content/year-4/8.08/ideal-fermi-gas.mdx / content-nl/year-4/8.08/ideal-fermi-gas.mdx.

Read side by side, paragraph by paragraph: frontmatter (title, summary, four quiz questions with choices and explanations, five flashcards, the leadsTo string), the intro, all seven sections, every Formula label, the two Plots (curve labels, axis labels, captions, slider label), the worked example with its three Steps, the cosmology Callout and the Summary. Every English sentence has its Dutch counterpart; quiz choices keep their order and stay right or wrong in the same way. The physics wording is right: "valt de som over alle verzamelingen uiteen in een product van onafhankelijke sommen", "Het volume komt alleen via de energieën binnen", "omdat de afleiding nergens de vorm van $n_k$ gebruikte", "Om $n$ vast te houden, moeten de bezettingen kleiner worden", "(De aantekeningen schrijven de eerste ongelijkheid andersom, $\ll$; de tweede vorm, die ze ernaast geven, laat zien dat $\gg$ bedoeld is.)", "De fugaciteit is iets groter dan haar klassieke waarde", "Met $T$ bijna vijf keer zo groot als $T_F$". Formulas and `at=` are unchanged; the only TeX change is `\text{or}` to `\text{of}` (STIJL §3); `\text{const.}` rightly stays. Numbers in prose in Dutch notation ("0,14", "1,3%"); decimals inside `$…$` keep the point. Pronouns: "de verdeling ... Ze ligt", "de grootkanonieke potentiaal" (hij, not needed here), "$\mu$ ... op zijn plaats", "de werkelijke druk ... hij nadert", "de quantumcorrectie ... Ze hangt", "de fugaciteit ... haar", "college 17 ... wanneer het": all right.

Translator's choices:
- The English bracketed aside at the end of the intro became two plain sentences, so that "de grootkanonieke potentiaal (grand potential)", "spintoestand (spin state)" and "golfvector (wave vector)" may carry their term brackets (rule 2). Nothing is lost but the brackets themselves; the remark still reads as an aside after the links. Accepted.
- "Geschreven als viriaalontwikkeling (virial expansion) luidt dit volgens pagina 81 van de aantekeningen": moving the page reference into the sentence avoids a term bracket stacked on a page bracket, and "dit" (the pressure just derived) is clear. Accepted.
- $\Omega$ = "de grootkanonieke potentiaal" (main list, orchestrator decision), with Wen's own name in quotes as "thermopotentiaal": right, and consistent with the 7.x pages.
- "de Fermidruk": matches content-nl/year-4/8.08/degenerate-fermi-gas.mdx and is distinct from "de ontaardingsdruk" (degeneracy pressure, main list). Accepted.
- "een stapfunctie" for "a step": natural Dutch; no bracket needed for an ordinary mathematical word the English does not name as a term.
- "een gemiddelde energie met Boltzmanngewichten" for "a Boltzmann average energy": correct and understandable; "een met Boltzmannfactoren gewogen gemiddelde energie" would match the term "Boltzmannfactor" used in the caption above, but this is optional and not listed as a finding.

Term brackets, checked from the top: the summary carries fermionen, bezettingsgetallen, grootkanonieke ensemble, toestandssom, verdeling van Fermi en Dirac, toestandsvergelijking, Fermibol, Fermidruk, fugaciteit and quantumcorrectie; the body adds Fermigas, halftallige spin, eendeeltjestoestand, grootkanonieke toestandssom, uitsluitingsprincipe van Pauli, thermische golflengte, grootkanonieke potentiaal, spintoestand, golfvector, periodieke randvoorwaarden, vlakkegolftoestanden, veeldeeltjestoestand, chemische potentiaal, Boltzmannfactor, klassieke limiet, inwendige energie, Fermi-energie, Fermizee, Fermitemperatuur (at its first use, in the caption), integraal van Gauss, viriaalontwikkeling, tweede viriaalcoëfficiënt and harde kern. Terms follow TERMEN (de toestandssom, de verdeling van Fermi en Dirac, de Fermibol, de Fermizee, de Fermigolfvector, de fugaciteit, de integraal van Gauss, de viriaalontwikkeling). Missing: finding 1.

spotcheck.py: no hits. parity.py: OK.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Brackets: "De verdeling van Fermi en Dirac", "en voor de dichtheid $n = N/V$ geldt"; "Een exacte toestandsvergelijking", "De druk is $P = -\partial\Omega/\partial V$"; "Quantumlimiet en klassieke limiet", "het typische thermische golfgetal" | minor | Subject terms without their English bracket at first use: dichtheid (density), druk (pressure), golfgetal (wave number). The other 8.08 pages bracket all three. (The title's "druk" does not count; the first prose use is in this section.) | "voor de dichtheid (density) $n = N/V$ geldt"; "De druk (pressure) is $P = ...$"; "het typische thermische golfgetal (wave number)" |
| 2 | "De eerste quantumcorrectie", "omdat het uitsluitingsprincipe van Pauli verhindert dat de laagste toestanden vol raken" | minor | "vol raken" suggests the lowest states never become full, which is wrong for a Fermi gas (at $T = 0$ they are exactly full). The English "crowded" means particles piling up in the same states. | "omdat het uitsluitingsprincipe van Pauli verhindert dat de deeltjes zich in de laagste toestanden opeenhopen." |
| 3 | Worked example, Step (b), "het gas drukt ongeveer 1,3% harder dan een klassiek gas" | minor | "drukt harder" is a calque of "pushes harder". | "de druk van het gas is ongeveer 1,3% hoger dan die van een klassiek gas bij dezelfde dichtheid en temperatuur." |
| 4 | Summary, first bullet, "Vrije fermionen worden gelabeld door bezettingsgetallen" | minor | "gelabeld" is an anglicism. | "Vrije fermionen worden gekenmerkt door bezettingsgetallen" |
| 5 | "Quantumlimiet en klassieke limiet", "Dit is de **Fermidruk**, een druk met een quantumoorsprong: het uitsluitingsprincipe van Pauli verbiedt twee fermionen om hetzelfde kleine gebied in dezelfde toestand te delen" | minor | "een druk met een quantumoorsprong" and "verbiedt twee fermionen om ... te delen" read as translation; Dutch says "van quantummechanische oorsprong" and "verbiedt dat ...". | "Dit is de **Fermidruk**, een druk van quantummechanische oorsprong: het uitsluitingsprincipe van Pauli verbiedt dat twee fermionen hetzelfde kleine gebied in dezelfde toestand delen" |
| 6 | "De eerste quantumcorrectie", last paragraph, "De extra druk is de Fermidruk die zich begint te tonen" | minor | "zich tonen" is stiff for "beginning to show". | "De extra druk is de Fermidruk, die zich begint te laten gelden:" or "is het begin van de Fermidruk:" |

Note on the English page (not a finding on the Dutch): no plain maths in titles, labels or captions (the Plot slider label "T/T_F" and axis labels are plot text and stay plain). No physics slip found: recomputed $\frac{4}{3\sqrt\pi} = 0.752$, $(1/3)^{3/2} = 0.192$, product 0.145, correction $0.145/5.66 = 0.026$; potassium-40: $k_F = (6\pi^2 \times 10^{19})^{1/3} = 8.40 \times 10^6$ m⁻¹, $\epsilon_F = 5.91 \times 10^{-30}$ J, $T_F = 0.428$ μK, $\lambda = 0.195$ μm at 2 μK, $n\lambda^3 = 0.074$, correction 0.013, $P_0 = \frac25 n\epsilon_F = 2.4 \times 10^{-11}$ Pa; the free-energy term $\frac12 n\lambda^3/2^{3/2} = n\lambda^3/2^{5/2}$ and the pressure term follow as printed.

Overall: an accurate, readable translation of a derivation page; the factorisation argument, both limits and the fugacity expansion read correctly, and the translator's handling of the intro aside and the virial-expansion sentence is sound. No errors. The fixes are three missing brackets, one misleading word ("vol raken" for "crowded") and four small calques.

## Resolution (2026-12-04, by the translator)

| # | Action |
|---|---|
| 1 | Applied: "de dichtheid (density) $n = N/V$", "De druk (pressure) is", "het typische thermische golfgetal (wave number)" (each the first prose use). |
| 2 | Applied: "omdat het uitsluitingsprincipe van Pauli verhindert dat de deeltjes zich in de laagste toestanden opeenhopen." |
| 3 | Applied: "de druk van het gas is ongeveer 1,3% hoger dan die van een klassiek gas bij dezelfde dichtheid en temperatuur." |
| 4 | Applied: "Vrije fermionen worden gekenmerkt door bezettingsgetallen". |
| 5 | Applied: "een druk van quantummechanische oorsprong: het uitsluitingsprincipe van Pauli verbiedt dat twee fermionen hetzelfde kleine gebied in dezelfde toestand delen". |
| 6 | Applied: "De extra druk is de Fermidruk, die zich begint te laten gelden:". |

The optional remark on "Boltzmanngewichten" was left as it is (not a finding).

parity.py: OK. spotcheck.py: no hits. status: draft.
