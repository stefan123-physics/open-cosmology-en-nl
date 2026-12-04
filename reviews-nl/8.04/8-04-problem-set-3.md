Reviewer: Opus. Pair: content/year-2/8.04/8-04-problem-set-3.mdx / content-nl/year-2/8.04/8-04-problem-set-3.mdx.

**Statements against their answer boxes.** I checked these part by part, and every Dutch statement still asks what its box checks. Ids, expr, vars, names, choice order, `answer` indices and listed mistakes are all unchanged.
- 1(d) and 1(e): "Elke uitkomst is $i\hbar$ maal een operator. Typ die operator ..., met `x` voor $\hat x$ en `p` voor $\hat p$". This matches the four boxes, and the sign mistake notes keep "met de twee plaatsen verwisseld".
- 2(a): "Kies de voorspelde plaats van de piek, en typ $|\Psi(x)|$". The choices are in the same order ("Bij x = 0" first). 2(b): "Typ de voorspelde plaats van de piek en $|\Psi(x)|$", for both formula boxes.
- 3(a): "$f = e^{i\theta(x, t)}$ met een reële fase $\theta$: typ $\theta$", with $f(0, 0) = 1$ fixed as in English. 3(b): $k'$ and $\omega'$ "uitgedrukt in $k$, $\omega$, $m$, $v$ en $\hbar$". The sentence before the $\omega'$ box ("vervang $\omega$ niet door $\hbar k^2/2m$") is kept.
- 5: the four choices are in the same order, and `answer={0}` is still "Ze verandert helemaal niet".
- 6(a) to 6(c): "typ `A` voor $|A|$ en `B` voor $|B|$", `g` for $\gamma$, and `N` and `Sp`, as in English.

**Typing examples.** The only typing example is a formula (`hbar*k*(A^2 - B^2)/m`), and it is unchanged. There are no decimals to convert. **Notation.** `\text{Re}` and `\text{Im}` are operator names and are correctly left alone, and there are no English words in `\text{}`. "drie vierde" keeps the English words "three quarters" as words.

**Orchestrator's maths fixes.** These all match the English:
- the Step titles "Machten van $\hat x$" and "Machten van $\hat p$";
- the labels "Eén stap omlaag voor machten van $\hat x$" and "... van $\hat p$";
- the labels "Commutator van een macht van $\hat x$ met $\hat p$" and "Commutator van $\hat x$ met een macht van $\hat p$";
- the Step titles "De commutator met $\hat x^2$" and "... $\hat p^2$", and the labels "Commutator van $\hat x\hat p$ met ...";
- the label "Voorwaarden voor $f$".

`parity.py` reports OK.

**spotcheck.py hits.**
- "operatoren (operators)", "fase (phase)" and "stationaire fase (stationary phase argument)" are not at the first use. This is correct. The earlier uses are inside the intro's bracketed asides after the links, where no bracket may go, so the bracket belongs at the first later prose use. That is where the translator put them, as in the Set 1 ruling.
- "kruistermen (cross terms)" is not at the first use. This is also correct: the first use is in a listed mistake note (6(c)), where no bracket is allowed.

**Translator's open questions.**
- 1(c), "Dit staat bekend als de identiteit van Jacobi (Jacobi identity).": good. The English bracketed sentence becomes a plain sentence with the same content, and no bracket sits inside another.
- 1(d), hint ", met volledige inductie (induction)": good, for the same reason. "volledige inductie" is the right Dutch term for mathematical induction.
- Brackets for "operatoren", "fase" and "stationaire fase" at the first prose use after the intro asides: correct (see spotcheck above).
- New terms:
  - "de plaats (slot)": acceptable.
  - "geneste commutatoren": right.
  - "de geaccentueerde variabelen": right, as in row 429 ("de geaccentueerde coördinaten").
  - "de fasefactor van Galilei": see finding 5.
  - "Formules voor commutatoren" in the summary, for "Commutator identities": right under row 1452 ("a formula identity is 'de formule'").
  - "de tijdsevolutie": as in 8.05.
  - "de hamiltoniaan", "hermitisch", "de Paulimatrices", "de Gaussische functie" and "de integraal van Gauss": all follow the term list.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Brackets missing at first use: "de vergelijking van Schrödinger" (first prose use after the intro link and its aside: 3(b) Uitwerking, "Controleer de uitkomst", "de geaccentueerde vergelijking van Schrödinger"); "voor een afgeleide" (1(a) Uitwerking, "Controleer de uitkomst") | minor | Subject terms without their English bracket (STIJL §2). The Dutch 8.04 lessons bracket "vergelijking van Schrödinger (Schrödinger equation)". | "de geaccentueerde vergelijking van Schrödinger (Schrödinger equation)"; "voor een afgeleide (derivative)" |
| 2 | Opgave 5 Uitwerking: "de normering (normalization): de hamiltoniaan (Hamiltonian) is hermitisch (Hermitian)", then "Gebruik dat ...": "een hermitische operator (Hermitian operator; aantekeningen van college 6, vergelijking (2.12))" | minor | Two brackets per term family. "genormeerd (normalized)" already appears in the Opgave 5 intro, and "hermitisch (Hermitian)" two sentences earlier. The orchestrator rule is one bracket per term per page. | "om dezelfde reden als de normering: de hamiltoniaan (Hamiltonian) is hermitisch (Hermitian)"; "De definitie van een hermitische operator (aantekeningen van college 6, vergelijking (2.12)) is ..." |
| 3 | Formula labels "Behoud van kans in één dimensie" and "Behoud van kans in drie dimensies" (Opgave 4) | minor | TERMEN.md row 916 (binding) gives "het behoud van waarschijnlijkheid" (also "het kansbehoud"), and the Dutch Lesson 6 uses it. Keep Sets 2 and 3 and the lesson the same. | "Behoud van waarschijnlijkheid in één dimensie"; "Behoud van waarschijnlijkheid in drie dimensies" |
| 4 | 2(a), first hint: "Hier is $\Phi(k)$ reëel en positief, dus het voegt niets aan de fase toe." | minor | Pronoun gender. $\Phi(k)$ was introduced as "De functie $\Phi(k)$", so ze (STIJL §5a). | "dus ze voegt niets aan de fase toe" |
| 5 | 3(a) Uitwerking, label "De fasefactor van Galilei"; 3(b) hint "In de natuurkunde van Galilei"; 3(b) Uitwerking "de regel van Galilei voor de impuls" | minor | The "van" form makes these read as Galilei's own factor or rule. Galilei never wrote a phase factor. The term list has "de relativiteit volgens Galilei" (row 956) and "de Galileitransformatie" (row 164). | "De fasefactor van de Galileitransformatie"; "In de natuurkunde volgens Galilei"; "de transformatieregel van Galilei voor de impuls" (or "de regel voor de impuls onder een Galileitransformatie") |
| 6 | 1(c) Uitwerking, "Werk elke term uit": "volgen door de letters in een kring te verschuiven" | minor | Dutch mathematics says "cyclisch verwisselen" for this. | "volgen door de letters cyclisch te verwisselen" |

Overall: a careful translation. It has no meaning, physics or number errors, and every statement, label, choice and listed mistake note checks exactly what the English checks. The orchestrator's typeset titles and labels are mirrored correctly. The findings are a missing bracket for "vergelijking van Schrödinger", two duplicated brackets, "behoud van kans" against the binding list, one pronoun, and the "van Galilei" phrasings.

Note on the English page: no maths is left as plain text in Formula labels, captions, Step titles or Exercise titles.

## Resolution (2026-12-04, by the translator)

1. Applied: "de geaccentueerde vergelijking van Schrödinger (Schrödinger equation)" (3(b) check); "voor een afgeleide (derivative)" (1(a) check).
2. Applied: "om dezelfde reden als de normering: de hamiltoniaan (Hamiltonian) is hermitisch (Hermitian)"; "een hermitische operator (aantekeningen van college 6, vergelijking (2.12))".
3. Applied: labels "Behoud van waarschijnlijkheid in één dimensie" and "... in drie dimensies".
4. Applied: "dus ze voegt niets aan de fase toe".
5. Applied: label "De fasefactor van de Galileitransformatie"; "In de natuurkunde volgens Galilei"; "de transformatieregel van Galilei voor de impuls".
6. Applied: "door de letters cyclisch te verwisselen".

The orchestrator's typeset Step titles and labels are kept. translatedFrom "ffc6196db2f9" (unchanged). Answer boxes unchanged.

parity.py: OK. No control characters. status: draft.
