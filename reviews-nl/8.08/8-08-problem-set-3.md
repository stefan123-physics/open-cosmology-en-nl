Reviewer: Claude Opus 5.5. Pair: content/year-4/8.08/8-08-problem-set-3.mdx / content-nl/year-4/8.08/8-08-problem-set-3.mdx.

**Answer boxes first.** Part by part, every Dutch statement asks what its box checks: 1(a) $\langle S\rangle$ for $E = -hS$ (the mistake note keeps "de laagste energie als h > 0", so the sign is positive); 1(b) the weak-field ratio $\langle S\rangle/h$; 1(c) the mean-field $T_c$ of the closed chain ("waaronder de keten vanzelf magnetiseert, met $\langle S\rangle \neq 0$ zonder veld"); 1(d) the positive solution at $T = T_c/2$ "op drie decimalen"; 1(e) the choice, all four Dutch choices right or wrong in the same way as in English; 2(a) $T_c$ and $P_c$ in the constants; 2(b) $P$ on the line as a function of $T$, and the stable phase "net boven de lijn, bij een iets hogere druk dan op de lijn bij dezelfde temperatuur"; 2(c) $\Delta n$ as "de dichtheid van het water min die van de damp", with $T_c$ for $a_1$ and the line for $P$; 2(d) $\beta$ "als decimaal getal"; 3(a) $T_1$; 3(b) $T_c$ and $m_c > 0$; 3(c) the latent heat "die wordt opgenomen" when the ordered phase turns disordered; 3(d) $T_c - T_0$ and $T_1 - T_0$ in kelvin; 3(e) the limit $b \to 0^+$ with $a_0$ and $c$ fixed (the four choices keep their order and sense). Every mistake note still explains its own wrong expression and carries no English-term bracket. "Zo geef je antwoord" keeps every typing name (`kB`, `Tc`, `T0`, `a0`, `h1`, `h2`, `a1` to `a3`, `sqrt`, `sinh`, `cosh`).

Then the language: frontmatter, introduction, "Zo geef je antwoord", the notation paragraph, every Exercise and Step title, the Formula labels, hints, solutions, mistake notes, the Plot labels and captions. Terms follow the term extract and the earlier 8.08 lessons: "de toestandssom", "het kanonieke ensemble", "de Boltzmannfactor", "het warmtebad", "de gemiddeldeveldtheorie / de gemiddeldeveldbenadering / het gemiddelde veld", "het coördinatiegetal", "de zelfconsistente vergelijking", "de Isingmagneet", "de Gibbspotentiaal", "de deeltjesdichtheid", "de dubbele put", "coëxisteren", "de overgang van de eerste orde", "de vierdemachtsterm / de derdemachtsterm", "de ordeparameter", "de latente warmte", "de geordende / ongeordende fase", "de Landautheorie", "de Ginzburg-Landautheorie" and "een vrije energie van Ginzburg en Landau" (decision 2). Numbers in prose use the decimal comma (0,958), numbers inside maths keep the point.

The translator's choices asked about:
- "de transfermatrix (transfer matrix)": right; it is the usual Dutch term in statistical physics, one word. "een $3 \times 3$ transfermatrix" without a hyphen after the maths is acceptable.
- "het trikritieke punt": the English sentence "(The point $b = 0$, where the two kinds of transition meet, is called a tricritical point.)" is a bracketed aside; the Dutch drops the brackets so that "trikritiek punt (tricritical point)" does not stand inside an aside. Meaning unchanged: it is still a naming remark after the result, nothing is added or strengthened. "een trikritiek punt" (indefinite, neuter, no -e) is grammatical, and "trikritiek" follows decision 19 ("het kritieke punt"). No finding.
- "door bisectie (bisection)": acceptable; Dutch numerical analysis says "bisectie" or "de bisectiemethode". Set 4 uses the same word. No finding.
- "de vierdemachtscoëfficiënt" (Problem 2, for "quartic coefficient") against "de vierdeordecoëfficiënt" (Problem 3, for "fourth-order coefficient"): the English uses two synonyms for the same coefficient; the summary already renders "fourth-order term" as "vierdemachtsterm", as the term list does. One Dutch word on the page is clearer (finding 4).
- "zonder kiemen van de ongeordende fase" for "without any seeds of the disordered phase": right; "de kiem" is the Dutch nucleation word ("de kiemvorming" in the term list). No finding.
- "spins 1": acceptable; it mirrors Wen's and the English "spins 1" and stays clear because each use says "van spins 1" or "een spin 1". A rewording such as "spin-1-deeltjes" would be wrong for lattice spins. No finding.
- The double colon in the title ("Opgavenset 3: Faseovergangen: ..."): it copies the English title, and the Dutch 8.07 sets 6 to 10 have the same pattern with a capital after the first colon. (The Dutch 8.08 Sets 1 and 2 start lower case after the colon; either is fine, but the course could pick one.) No finding.
- "waaronder de keten vanzelf magnetiseert": acceptable; intransitive "magnetiseren" for a material that becomes magnetic is used in Dutch physics. "spontaan magnetisch wordt" would be a little more idiomatic. No finding.
- "raakt geordend / raakt nooit geordend" (1(e), statement and choices): natural Dutch for "orders / never orders", and the four choices read correctly after the label "De exacte keten". No finding.
- "kritiek punt" as the Plot point label: correct; a bare label has no article, so the adjective takes no -e ("kritiek punt", like "het kritieke punt" with the article). No finding.

spotcheck.py hits, judged:
- "bracket 'druk (pressure)' is not at the first use; 'druk' already occurs earlier (body line ~9)": the earlier hit is "druk op Controleren" (the verb); a false hit.
- "bracket 'twee toestanden (alleen  )' is not at the first use": the bracket is the maths aside "(alleen $S = \pm 1$)", not a term bracket; a false hit.
- lines 653 and 655 "label has maths as plain text ['K']": the unit symbol in "$T_c - T_0$ in K:", exactly as in the English labels; not maths. No finding.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 2(b), Plot caption, "de echte kookkromme van water is gebogen" | minor | Binding term (Additions 8.08 Chapters III and IV): "de kooklijn", never "de kookkromme". First use on the page, so it takes the bracket. | "de echte kooklijn (boiling curve) van water is gekromd." |
| 2 | Opgave 2(b), Step "De lijn", "Met $h_1T - h_2P = 0$ is ze even in $\delta n$, en haar twee minima" | minor | Pronoun gender: $G$ is "de Gibbspotentiaal" (hij, term list) and "de dubbele put" is a hij-word too; Opgave 2(c) rightly says "de afstand tussen zijn twee minima". | "Met $h_1T - h_2P = 0$ is hij even in $\delta n$, en zijn twee minima $\pm\delta n_0$ zijn even diep" |
| 3 | Opgave 2(a), statement, "(Het blad van MIT vraagt ze uit $h_1$, $h_2$, ...)" | minor | "vraagt ze uit" reads as the separable verb "uitvragen" (to question someone). | "(Het blad van MIT vraagt ze uit te drukken in $h_1$, $h_2$, $a_1$, $a_2$ en $b$; ...)" |
| 4 | Opgave 3, intro, "Als de vierdeordecoëfficiënt van een vrije energie van Ginzburg en Landau negatief is" | minor | The same coefficient is "de vierdemachtscoëfficiënt" in Opgave 2(a) and 2(c), and the summary has "vierdemachtsterm (fourth-order term)"; one word on the page (term list: quartic term "de vierdemachtsterm"). | "Als de vierdemachtscoëfficiënt van een vrije energie van Ginzburg en Landau negatief is, is een zesdemachtsterm nodig ..." (or keep "een term van de zesde orde") |
| 5 | Opgave 3(a), second hint, "zolang haar discriminant (discriminant) positief is" | minor | The Dutch and English words are the same; STIJL §2: no bracket then. | "zolang haar discriminant positief is." |
| 6 | Opgave 1(c), Step "De energie in de gemiddeldeveldbenadering", "De benadering laat alleen het product van de twee fluctuaties weg" | minor | First use of a term of the 8.08 list ("fluctuation: de fluctuatie") without its bracket; it comes back in Opgave 2(d). | "... het product van de twee fluctuaties (fluctuations) weg:" |
| 7 | Opgave 3(a), Step "Controle", "Voor $T_0 < T < T_1$ bestaan zowel $\alpha > 0$ (...) als het geordende minimum" | minor | A condition such as $\alpha > 0$ does not "bestaan"; the English zeugma reads badly in Dutch. | "Voor $T_0 < T < T_1$ is $\alpha > 0$ (dus $m = 0$ is een lokaal minimum) en bestaat ook het geordende minimum: twee minima, ..." |
| 8 | Opgave 3(e), Solution, "Lees af hoe de onderdelen (b) en (c) van $b$ afhangen." | minor | It is the results of the parts that depend on $b$, not the parts. | "Lees uit de uitkomsten van de onderdelen (b) en (c) af hoe ze van $b$ afhangen." |
| 9 | Opgave 3(d), Step "De getallen", "Dat is een venster van hysterese (hysteresis) van 10 K breed." | minor | Calque of "a window of hysteresis"; Dutch makes a compound. | "Dat is een hysteresevenster (hysteresis window) van 10 K breed." |
| 10 | Opgave 1(d), Step "Itereer", "en de iteratie komt tot rust bij $\langle S\rangle = 0.937$" | minor | "tot rust komen" is said of motion; for an iteration Dutch says "convergeren" or "uitkomen op". | "en de iteratie convergeert naar $\langle S\rangle = 0.937$." |
| 11 | Opgave 2, intro, "Bij gegeven $T$ en $P$ is de dichtheid in evenwicht (equilibrium) de dichtheid die $G$ minimaliseert." | minor | "the equilibrium density" is one term; "de dichtheid in evenwicht" reads as "the density when in equilibrium" and repeats "dichtheid". | "Bij gegeven $T$ en $P$ is de evenwichtsdichtheid (equilibrium density) de dichtheid die $G$ minimaliseert." |
| 12 | Opgave 1(c), first hint, "Vervang elk product door zijn vorm in het gemiddelde veld (mean field)" | minor | "in het gemiddelde veld" reads as a physical place ("inside the mean field"); the English means the form the approximation gives. | "Vervang elk product door zijn vorm in de gemiddeldeveldbenadering (mean-field approximation), zoals in de les: ..." |
| 13 | Introduction, second paragraph, "De data zijn weggelaten." | minor | "data" can be read as "gegevens" (that would mean MIT's data were dropped); the Dutch Sets 1 and 2 say "De inleverdatum is weggelaten". | "De datums van het blad zijn weggelaten." |

Plain maths in the English labels, titles and captions: none found.

Overall: an accurate, careful translation; every statement asks exactly what its box checks, and the physics (the extra state $S = 0$ lowering the slope to $\frac23$, $z = 2$ on the ring, the side of the line where water is stable, $\Delta n = 2\delta n_0$, the order $T_0 < T_c < T_1$, the sign of the latent heat) is intact. The findings are one binding term ("kooklijn"), one pronoun gender for the Gibbs potential, one misreadable verb ("vraagt ze uit") and a set of small consistency points and calques; none changes the meaning.

## Resolution (2026-12-04, by the translator)

1. Applied (orchestrator term): "de echte kooklijn (boiling curve) van water is gekromd." (only use on the page, so it takes the bracket).
2. Applied: "Met $h_1T - h_2P = 0$ is hij even in $\delta n$, en zijn twee minima ..." (de Gibbspotentiaal: hij/zijn).
3. Applied: "(Het blad van MIT vraagt ze uit te drukken in $h_1$, ...)".
4. Applied: "Als de vierdemachtscoëfficiënt van een vrije energie van Ginzburg en Landau negatief is" ("een term van de zesde orde" kept); the page now uses only "vierdemachtscoëfficiënt".
5. Applied: bracket dropped, "zolang haar discriminant positief is."
6. Applied: "het product van de twee fluctuaties (fluctuations) weg:".
7. Applied: "Voor $T_0 < T < T_1$ is $\alpha > 0$ (dus $m = 0$ is een lokaal minimum) en bestaat ook het geordende minimum: ...".
8. Applied: "Lees uit de uitkomsten van de onderdelen (b) en (c) af hoe ze van $b$ afhangen."
9. Applied: "Dat is een hysteresevenster (hysteresis window) van 10 K breed."
10. Applied: "en de iteratie convergeert naar $\langle S\rangle = 0.937$."
11. Applied: "is de evenwichtsdichtheid (equilibrium density) de dichtheid die $G$ minimaliseert."
12. Applied: "Vervang elk product door zijn vorm in de gemiddeldeveldbenadering (mean-field approximation), zoals in de les: ...".
13. Applied: "De datums van het blad zijn weggelaten."

parity.py: OK. spotcheck.py: the hits judged in the review (false "druk op", the maths aside "(alleen $S = \pm 1$)", unit K in two labels). status: draft.
