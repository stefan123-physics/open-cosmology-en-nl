Reviewer: Opus. Pair: content/year-2/8.04/8-04-problem-set-4.mdx / content-nl/year-2/8.04/8-04-problem-set-4.mdx.

**Statements against their answer boxes.** I compared all 18 Answer boxes by script and by eye: ids, value, unit, tolerance, calc, expr, vars, names, the order of the choices, the `answer` indices and every listed mistake expr are unchanged. Part by part, every Dutch statement still asks what its box checks:
- 1(a): both times "in seconden", "elk vak accepteert waarden binnen 5%"; the labels keep $\Delta x = 10^{-10}$ m and $\Delta x = 1$ cm. 1(b): "de verhouding van de tijd $t_\text{pass}$ ... tot de uitlooptijd $t_s$", "Typ `dp` voor $\Delta p$": matches the box $t_\text{pass}/t_s$.
- 2(a): "$\vec J_1 = (\ldots)\,\hat z$, met $(\ldots) =$"; the flux choices are in the English order ("Nul voor elke R" first). 2(b): "Typ in het vak `F` voor $|f(\theta)|^2$", and the second box is the flux for a constant $|f| = f_0$. 2(c): the box is $\hat r\cdot\vec J_{12}$ for a real $f = f_0$ at the angle $\theta$.
- 3(b): $\Phi_a(k)$, the amplitude (the mistake note says so). 3(d): "geef $a(t)$".
- 4(b): $N$ and $N'$ "reëel en positief"; the probability that the momentum's magnitude "groter is dan $\hbar/a_0$", "binnen 1%".
- 7(a), 7(b): $\langle\hat x\rangle$ and $\langle\hat p\rangle$ in $\psi_\text{new}$; 7(c): choices in the English order; 7(d): "geef de twee getallen" for $[\hat p, \hat B_q]$ and $[\hat x, \hat B_q]$.
- Typing examples in "Zo geef je antwoord" use the decimal comma (`1,6e-13`, `1,6 × 10^-13`); the formula example and symbol names are unchanged.
- The orchestrator's dollar fixes are mirrored: the labels with $t_\text{pass}$ and $t$, "Het Gaussische pakket op tijdstip $t$", "Kansdichtheid op tijdstip $t$", "Kans op een impuls boven $\hbar/a_0$", and the Step titles "De integraal over $k$", "De constante $N$", "De constante $N'$" carry the same maths as the English.

Terms follow the term extract and 8.05: "de kansstroom", "de uitlooptijd" and "de passeertijd", "het pakket loopt uit", "de trefplaat (target)", "de poolhoek", "de azimut", "de bolgolf", "de ruimtehoek", "de kruistermen", "de optische stelling", "de integraal van Gauss", "de Fourierrepresentatie", "het Fourierpaar", "de identiteit van Parseval", "de normeringsconstante", "de Bohrstraal", "de primitieve", "de testfunctie", "de impulsoperator", "de totale factor" for "overall factor" (as 8.05), "het rechterlid". parity.py: OK.

spotcheck.py: three hits, all correct. Line 43/48 "zijn delen" refers to "het pakket"; line 69/74 "behoudt het zijn vorm" refers to "het proton"; line 845 "de kracht bij de gemiddelde plaats ... De twee zijn gelijk" has no pronoun problem.

The translator's questions:
- `\text{geldig voor grote } r` and `(\text{impuls})^{-1/2}`: accepted. Both are stand-alone words in a formula (a phrase and a written-out quantity name), which STIJL §3 translates; neither is a subscript label.
- Brackets right after each link in the intro ("[de kansstroom](...) (probability current)" and so on): accepted, as the orchestrator rule asks; the combined "(wave packets, spreading)" and "(momentum space, expectation values)" are fine.
- New terms "de uitlooptijd", "de passeertijd", "de trefplaat", "de optische stelling", "de breedteparameter", "de testfunctie", "de normeringsconstante", "de azimut" (or "de azimuthoek", closer to "azimuthal angle"; both are correct): accepted. "de boostoperator" and "de gebooste golffunctie" are acceptable Dutch (spelling "gebooste" is right), but see finding 8 for decision 21.
- The label "Het pakket in de k-ruimte": it mirrors the English "The packet in k space", where k is a symbol written as plain text. It should be in dollars in both languages: "The packet in $k$ space" and "Het pakket in de $k$-ruimte" (see the note on the English page below).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Opgave 2 intro: "De tijdsafhankelijkheid is weggelaten" | minor | TERMEN.md: "de tijdafhankelijkheid", without s. | "De tijdafhankelijkheid is weggelaten" |
| 2 | Opgave 3 intro: "Een deeltje met massa $m$ bevindt zich op $t = 0$ in" | minor | STIJL §4: a moment in time is "bij t = …", never "op". | "bevindt zich bij $t = 0$ in het genormeerde Gaussische golfpakket uit de les" |
| 3 | Opgave 2(b) solution, "Het idee": "Dus gaat er elke seconde evenveel kans door elke bol." | minor | "kans" gets no English bracket anywhere on the page; this is its first use in the body (the confirmed rule: "kans (probability)" at the first use on every page). | "Dus gaat er elke seconde evenveel kans (probability) door elke bol." |
| 4 | Opgave 4(a) hint 1 "vervang elke factor door zijn Fourierintegraal", label "Beide factoren als Fourierintegralen", 4(b) check "door de Fourierintegraal van $N e^{-r/a_0}$" | minor | The 8.04 additions in TERMEN.md fix "de integraal van Fourier" (decision 1). (Term-list note in the report: "Fourierintegraal" fits "Fourierpaar" and "Fourierrepresentatie" better; either way one form across 8.04.) | "door zijn integraal van Fourier"; "Beide factoren als integralen van Fourier"; "door de integraal van Fourier van $N e^{-r/a_0}$" |
| 5 | 1(b) check "een onbenoemd getal", 4(a) check "onbenoemde getallen", 4(b) hint 2 "een onbenoemd getal" | minor | Correct Dutch, but TERMEN.md has "pure number" as "het dimensieloze getal" (8.05, the quantum reference) and "een zuiver getal" (18.01); use one listed form. | "een dimensieloos getal"; "dimensieloze getallen" |
| 6 | 2(a) "de totale flux (flux)", 2 intro "de amplitude (amplitude)", 3(d) hint 1 "de modulus (modulus)", 5(a) hint 1 "de commutator (commutator)" | minor | STIJL §2: no bracket when the Dutch and English words are the same. | Drop the four brackets. |
| 7 | 2(c) statement: "(Het blad van MIT voegt eraan toe dat ... : ze leidt naar de optische stelling (optical theorem).)" | minor | Orchestrator rule: no English-term bracket inside a bracketed aside. The term occurs nowhere else, so either drop the bracket or make the aside a sentence. | "Het blad van MIT voegt eraan toe dat de flux van deze term door de grote bol een lastige kwestie is die voor later blijft. Ze leidt naar de optische stelling (optical theorem)." |
| 8 | Opgave 7 intro: "Definieer de boostoperator (boost operator)"; "Een boost van de eerste golffunctie geeft een nieuwe" | minor | TERMEN decision 21 keeps *boost* in English, in italics, with a short Dutch explanation at its first use on a page (as 8.033 Set 1 does: "*boosts* (overgangen naar ...)"). Here the stand-alone word has no italics and its meaning is only explained in 7(c). | "Een *boost* (hier: de golffunctie een extra impuls geven) van de eerste golffunctie geeft een nieuwe:" |
| 9 | Opgave 5(a) solution, "Het idee": "Een verwachtingswaarde verandert met een snelheid die vastligt door de commutator" | minor | "vastliggen door" is not idiomatic for "set by". | "... met een snelheid die wordt bepaald door de commutator met de hamiltoniaan." |
| 10 | Step titles "De snelheid van verandering" (5(a), 5(b)), labels "Snelheid van verandering van de verwachte plaats/impuls", 6 "voor de snelheid van verandering" | minor | Calque of "rate of change"; Dutch has the single word "de veranderingssnelheid". | "De veranderingssnelheid"; "Veranderingssnelheid van de verwachte plaats" / "... impuls"; "voor de veranderingssnelheid" |
| 11 | Opgave 7(c) choices "Ze laat de plaatsverdeling ongemoeid ...", "Ze verplaatst ...", "Ze telt q op ..."; solution "en daarom doet ze ertoe" | minor | "Ze" has no feminine antecedent: the question is about "het vermenigvuldigen", and the thing that matters is "de factor" (hij). | Choices "Het laat ...", "Het verplaatst ...", "Het telt ..."; "en daarom doet hij ertoe" |
| 12 | Opgave 3(b), mistake note for `(2*a^2/pi)^(1/2)*exp(-2*a^2*k^2)`: "De vraag is naar de amplitude." | minor | Not idiomatic Dutch. | "Gevraagd is de amplitude." |
| 13 | Opgave 4(b) check, last sentence: "de onbepaaldheidsrelatie geeft een elektron dat is opgesloten in een gebied met grootte $a_0$ impulsen van die orde" | minor | Two objects in a row with a long relative clause between them; hard to read. | "Volgens de onbepaaldheidsrelatie heeft een elektron dat is opgesloten in een gebied met grootte $a_0$, impulsen van die orde, dus ..." |

Note on the English page: the Formula label "The packet in k space" (Problem 3(b), Step "Tidying the constant") has the symbol k as plain text; it should read "The packet in $k$ space", and the Dutch "Het pakket in de $k$-ruimte". No other maths as plain text remains in its Formula labels, Step titles or Exercise titles.

Overall: a faithful translation of a long set, with correct physics and every answer box intact; each statement asks exactly what its box checks, and hints, solutions and mistake notes say the same as the English. There are no errors. The minor findings are the s-form of "tijdafhankelijkheid", "op t = 0", a missing "kans" bracket, identical-word brackets and one bracket inside an aside, decision 21 for *boost*, a few calques and pronouns, and two term choices to align with TERMEN.md.

## Resolution (2026-12-04, by the translator)

1. Applied: "De tijdafhankelijkheid is weggelaten".
2. Applied: "bevindt zich bij $t = 0$ in ...".
3. Applied: "Dus gaat er elke seconde evenveel kans (probability) door elke bol."
4. Applied (orchestrator decision: "de integraal van Fourier"): "door zijn integraal van Fourier"; label "Beide factoren als integralen van Fourier"; "door de integraal van Fourier van $N e^{-r/a_0}$".
5. Applied with the orchestrator's choice "een zuiver getal" (not "dimensieloos"): "een zuiver getal" (1(b) check, 4(b) hint 2) and "zuivere getallen" (4(a) check).
6. Applied: the brackets after flux, amplitude, modulus and commutator are removed.
7. Applied: the aside is now two sentences, ending in "Ze leidt naar de optische stelling (optical theorem)."
8. Applied per decision 21, with a neutral explanation that does not give away the answer to 7(c): "Definieer de boostoperator $\hat B_q$, naar het Engelse *boost* (letterlijk: een zetje), als ...". The stand-alone word is now in italics in the prose ("Een *boost* van ...", "geeft de *boost*", "een *boost*."). The labels keep plain "boost" and "boostoperator".
9. Applied: "met een snelheid die wordt bepaald door de commutator met de hamiltoniaan."
10. Applied: Step titles "De veranderingssnelheid" (5(a), 5(b)); labels "Veranderingssnelheid van de verwachte plaats/impuls"; Problem 6 "voor de veranderingssnelheid".
11. Applied: the choices now read "Het laat ...", "Het verplaatst ...", "Het telt ..." (order and answer index unchanged), and the solution reads "en daarom doet hij ertoe".
12. Applied: "Gevraagd is de amplitude."
13. Applied: "volgens de onbepaaldheidsrelatie heeft een elektron dat is opgesloten in een gebied met grootte $a_0$, impulsen van die orde, dus ...".

The answer boxes are unchanged apart from the reader text of the 7(c) choices. The orchestrator's dollar-maths labels and Step titles are kept. translatedFrom refreshed to "0bdbe0b9a4d4". parity.py: OK. spotcheck.py: only false positives ("zijn" refers to het pakket; "de twee zijn" is the verb). status: draft.
