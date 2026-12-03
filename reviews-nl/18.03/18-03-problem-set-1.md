Reviewer: Claude Opus 5.5. Pair: content/year-2/18.03/18-03-problem-set-1.mdx / content-nl/year-2/18.03/18-03-problem-set-1.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 0(a) asks for the units of $a$ and $k_0$, and the four choices keep their order and meaning (`answer={0}` is still "a in jaren, k0 in jaren"). 0(b) asks for the right-hand side $x'$; 0(c) for "$C$ maal een exponentiële functie"; 0(d) for the limit in $x_0$, $k_0$ and $a$. 1(b) says the box is "onze toevoeging" and asks which curve the separatrix approaches; 1(c) asks for $a$ and $b$ "als decimale getallen"; 1(d) keeps "een constante maal een macht van $x$" and the second box with its four choices in English order; 1(e) "Geef $c$ uitgedrukt in $d$"; 1(f) asks for $y''$. 2(c) keeps "op vier decimalen", 3(c) "in dollar", 3(d) "tot op de cent nauwkeurig" and the label "(dollar, 2 decimalen)". All listed-mistake hints say the same as in English. Prose numbers are in Dutch notation ("151 708,93", "240 000 dollar", "5 procent"); decimals inside `$…$` are left to the build step, as STIJL §3 says. No em dashes.

The points I was asked to judge:
- "het stationaire punt" for critical point (1(e), 1(f)): correct. Here a critical point is a point of a solution where $y'(c) = 0$, which is the $f' = 0$ case of TERMEN decision 19 ("het stationaire punt"), as in 18.02. The reviewed lesson autonomous-equations uses "het kritieke punt", but there it means an equilibrium of $y' = f(y)$, a different idea; keep both.
- "de nulcline (nullcline)": good. It matches "de isocline" (TERMEN: isocline kept as "isocline"), and Dutch dynamical-systems texts use "nulcline". Add it to TERMEN.md.
- "de natuurlijke groeisnelheid (natural growth rate)": good; "de groeisnelheid" is the listed term for rate of growth. But see finding 5 for the bare "snelheid" elsewhere.
- "de rentevoet": good; the reviewed lesson autonomous-equations uses "rentevoet $r$" for the same quantity. It needs its bracket (finding 2).
- "een onbenoemd getal": inconsistent; TERMEN.md lists "een zuiver getal" (18-01-problem-set-4), used 48 times in content-nl against 6 for "onbenoemd getal" (finding 4).
- "Scrooge McDuck" and "Don": "Don" should stay (it is not a Disney name, and "Donald" would change the English). For the uncle, the character has an established Dutch name, "Dagobert Duck" ("Oom Dagobert"), which every Dutch reader knows, while "Oom Scrooge" reads as untranslated; STIJL §3 uses the established Dutch form of a name where one exists. Recommended, but it is a style choice for the owner (finding 17).
- "het vak" for the answer box: acceptable. The reviewed Year I sets use it throughout ("in het vak" 64 times, "Het vak vraagt" 7 times), next to "het vak" for the course in their intros, and the context always decides ("Het vak vraagt de fout", "de colleges van het vak"). No finding; finding 15 is about the verb, not the noun.
- Nested bracket "(separabele vergelijkingen (separable equations), …)": awkward; see finding 1.
- Spot check: the bracket hit "is aan (negatieve)" is a false positive (the bracket is ordinary text, not a term). The nine "maths as plain text" hits in titles and labels mirror the English page (see the note at the end).

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | Intro, third paragraph: "Opgave 0 hoort bij het werkcollege vóór college 1 (separabele vergelijkingen (separable equations), op deze site …)" | minor | A term bracket inside an aside bracket is hard to read. | "Opgave 0 hoort bij het werkcollege vóór college 1, over separabele vergelijkingen (separable equations), die op deze site in de les over het scheiden van variabelen aan bod komen. Opgave 1 hoort bij college 1, …" |
| 2 | First uses: "Geef het rechterlid" (0(b)), "de limiet $\Delta t \to 0$" (0(b) Uitwerking), "met hellingen $m = -1$" (1(a)), "in de oorsprong" (1(a) Uitwerking), "de constante rentevoet $I$" (Opgave 3) | minor | Subject terms without their English bracket at first use (STIJL §2); "helling" in particular is bracketed on every earlier page. | "het rechterlid (right-hand side)", "de limiet (limit)", "hellingen (slopes)", "de oorsprong (origin)", "de constante rentevoet (interest rate) $I$" |
| 3 | 1(b): "Een *separatrix* (separatrix)" | minor | Bracket repeats the identical word; STIJL §2: no bracket when Dutch and English are the same. | "Een *separatrix* is een kromme …" |
| 4 | 0(a), fourth choice: "a is een onbenoemd getal" | minor | TERMEN.md: pure number = "een zuiver getal". | "a is een zuiver getal, k0 in 1/jaar" |
| 5 | 0(a) Uitwerking: "het is een snelheid per jaar", "inderdaad een snelheid"; Opgave 3: "tegen de constante snelheid van $q$ dollar per jaar"; 3(c): "met de snelheid $q = 12\,000$ dollar per jaar" | minor | A bare "snelheid" reads as a speed (TERMEN: avoid a bare "snelheid" for a rate); for money it is unidiomatic. | "het is een groeisnelheid per jaar", "inderdaad een groeisnelheid"; "geld uit te betalen aan zijn verkwistende neef, een constant bedrag van $q$ dollar per jaar"; "als een continue stroom van $q = 12\,000$ dollar per jaar" |
| 6 | Title of Opgave 0, summary, "de groeisnelheid sterft daarna met de tijd weg", 0(b) third mistake hint, 0(d) "de wegstervende groeisnelheid" | minor | "wegsterven" (calque of "fade away") is confusing in a problem where a virus kills animals: it suggests dying. | "Een kudde oryxen waarvan de groeisnelheid uitdooft"; "de groeisnelheid neemt daarna met de tijd af volgens"; "maar het virus laat haar afnemen"; "de afnemende groeisnelheid" |
| 7 | 0(a) hint and Uitwerking, 0(b), 0(c): "in duizenden dieren is", "$k$ is in 1/jaar", "dat in jaren is, dus $a$ is in jaren", "moet in 1/jaar zijn" | minor | "is in jaren" calques "is in years" (the 18.01 Set 1 review flagged "zijn in kilometer"). | "wordt uitgedrukt in duizenden dieren", "$k$ heeft de eenheid 1/jaar", "dat in jaren wordt gemeten, dus ook $a$ wordt in jaren gemeten", "moet de eenheid 1/jaar hebben" |
| 8 | 0(d): "Laat de wegstervende groeisnelheid de populatie voor grote $t$ tot een limiet komen, of groeit de populatie onbegrensd?" | minor | A question opening with "Laat" first reads as an instruction ("Let …"). | "Komt de populatie door de afnemende groeisnelheid voor grote $t$ tot een limiet, of groeit ze onbegrensd?" |
| 9 | 1(d) "Laat nu $y(x)$ een oplossing zijn", Uitwerking "Laat $y(a) < b$", Opgave 2 "Laat $y(x)$ de oplossing zijn", 2(d) "Laat nu $n$ … zijn", Opgave 3 "Laat $x(t)$ … zijn, en laat de rente continu worden bijgeschreven" | minor | "Laat … zijn" calques "Let … be" (flagged in the 18.01 Set 1 review). | "Stel dat $y(x)$ een oplossing is …", "Stel dat $y(a) < b$", "Neem voor $y(x)$ de oplossing van …", "Neem nu voor $n$ een willekeurig natuurlijk getal", "Noem $x(t)$ de waarde van het fonds …, en neem aan dat de rente continu wordt bijgeschreven" |
| 10 | 1(b) label "De separatrix is asymptotisch, voor $x \to +\infty$, aan"; Uitwerking "is asymptotisch aan $y = \sqrt x$"; 1(d) "zijn al deze functies asymptotisch aan dezelfde oplossingen" | minor | "asymptotisch aan" calques "asymptotic to". | label "Voor $x \to +\infty$ nadert de separatrix asymptotisch"; "nadert asymptotisch $y = \sqrt x$"; "naderen al deze functies asymptotisch dezelfde oplossingen" |
| 11 | 1(b) Uitwerking, "Wat je ziet": "Die hoog beginnen, gaan naar oneindig: ze gaan bij een eindige $x$ naar oneindig" | minor | Says the same thing twice and lacks a subject. | "Oplossingen die hoog beginnen, exploderen (blow up): ze gaan bij een eindige $x$ naar oneindig. Oplossingen die lager beginnen, stijgen, …" |
| 12 | 1(d) Uitwerking, "Insluiten": "met die functies zou de vergelijking van $m$ afhangen" | minor | On this page "de vergelijking" is the differential equation, so the sentence can be read as "the equation would depend on $m$"; the English means the comparison (above or below). Also "De twee grenzen verschillen $\sqrt x - …$" lacks "met" or a noun. | "met die functies zou het antwoord (erboven of eronder) van $m$ afhangen"; "Het verschil tussen de twee grenzen is $\sqrt x - \sqrt{x-1} = …$, en dat gaat naar $0$." |
| 13 | 1(d) Uitwerking, "Controleer het resultaat": "bij $x = 100$ in elk geval $0.0025$" | minor | "in elk geval" usually means "anyway"; the English means "in every case". | "bij $x = 100$ in alle vijf gevallen $0.0025$" |
| 14 | 1(a), Plot caption: "Elk is een parabool met de opening naar rechts." | minor | Stand-alone "Elk" for a de-word reads oddly. | "Elke isocline is een parabool met de opening naar rechts." |
| 15 | 1(d): "Het vak neemt $f$ aan als een constante maal een macht van $x$." | minor | "neemt aan als" calques "takes … as". | "Het vak verwacht $f$ in de vorm van een constante maal een macht van $x$." |
| 16 | 0(c): "niet alleen die van belang voor oryxen" | minor | Clipped; "die" has no clear noun. | "niet alleen voor de waarden die voor oryxen van belang zijn" |
| 17 | Opgave 3: "Scrooge McDuck wil …"; 3(c) "Oom Scrooge"; 3(d) "Maar Scrooge wil" | minor | The character has an established Dutch name; "Oom Scrooge" reads untranslated (owner's choice). Keep "Don". | "Dagobert Duck wil een trustfonds (trust fund) opzetten voor zijn neef Don."; "Oom Dagobert"; "Maar Dagobert wil" |

Overall: a faithful, careful translation with no meaning, maths or number errors. Every statement, label, choice and mistake hint asks and says what its English counterpart does, and the units and precision of every box match the questions. The findings are terms and style: missing first-use brackets (helling, rechterlid, limiet), "onbenoemd getal" against the listed "zuiver getal", a bare "snelheid" for rates of money and growth, "wegsterven" for "fade", and calques ("Laat … zijn", "is in jaren", "asymptotisch aan"), plus one ambiguous "vergelijking" for "comparison" in 1(d).

Note on the English page (maths as plain text in titles and labels, not a finding on the Dutch): Exercise titles "The direction field of y′ = y² − x" and "Euler's method for y′ = 2x"; Step titles "Find C", "Solve for x", "Require x(T) = 0"; Formula labels "The isocline of slope m", "Euler's approximation with n steps", "The approximation of y(1)", "The starting fund that lasts exactly T years". The Dutch mirrors them, so both should get `$…$` together.

## Resolution (2026-12-03, by the translator)

- 1: applied (the aside is now its own sentence: "…, over separabele vergelijkingen (separable equations), die op deze site in de les over het scheiden van variabelen aan bod komen. Opgave 1 hoort bij college 1, …").
- 2: applied: "het rechterlid (right-hand side)", "de limiet (limit)", "hellingen (slopes)", "de oorsprong (origin)", "de constante rentevoet (interest rate) $I$".
- 3: applied (bracket removed after "separatrix").
- 4: applied: "a is een zuiver getal, k0 in 1/jaar" (orchestrator decision, as TERMEN.md).
- 5: applied: "een groeisnelheid per jaar", "inderdaad een groeisnelheid", "een constant bedrag van $q$ dollar per jaar", "als een continue stroom van $q = 12\,000$ dollar per jaar".
- 6: applied: summary "afneemt", Exercise title "uitdooft", "neemt daarna met de tijd af volgens", mistake hint "laat haar afnemen"; 0(d) see 8.
- 7: applied, also to the matching phrases in 0(a) Controleer ("de eenheid 1/jaar had … de eenheid 1/jaar³ hebben … niet in duizenden dieren worden uitgedrukt"), 0(b) Controleer ("Het rechterlid wordt uitgedrukt in …") and 0(c) Controleer ("$k_0$ wordt in jaren gemeten, en $a + t$ ook").
- 8: applied as suggested.
- 9: applied as suggested (all five places).
- 10: applied (label, 1(b) Uitwerking, 1(d) Uitwerking).
- 11: applied, with "exploderen (blow up)".
- 12: applied (both sentences).
- 13: applied: "in alle vijf gevallen".
- 14: applied: "Elke isocline is een parabool …".
- 15: applied: "Het vak verwacht $f$ in de vorm van …".
- 16: applied as suggested.
- 17: not applied: orchestrator decision, "Scrooge McDuck" and "Don" stay as in English until the owner decides.

Nothing an answer box checks was changed; the English page was not changed.

parity.py: OK. spotcheck.py: one bracket hit, "is aan (negatieve)", a false positive (ordinary aside, not a term); the nine "maths as plain text" hits mirror the English titles and labels. status: draft.
