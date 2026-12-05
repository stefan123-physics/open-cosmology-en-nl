Reviewer: Opus. Pair: content/year-4/8.09/8-09-problem-set-5.mdx / content-nl/year-4/8.09/8-09-problem-set-5.mdx.

What I checked first for this problem set: every statement still asks what its answer box checks. 1(a) asks for the type-3 identity $F_3(p, Q)$ for one degree of freedom, typed with `p`, `Q`; 1(b) for $F_1(q, Q, t)$; 1(c) for $\ell$, $m$, $n$ in $k$, the excluded $k$ (choices in English order, `answer={2}` is still "k = 1"; "geen: elke k werkt" is the fourth) and $F_1$ for $k = 3$; 1(d) for $F_2$ in one dimension with `x`, `P`, `q`, `f` and the new Hamiltonian (choices unchanged, "H zelf, met ongewijzigde waarde" says the same as "H itself, unchanged in value"). 2(b) asks for the positive $a$, $K$ (`answer={3}`, iωQP), $q(t)$ and $p(t)$ with $q_0$, $p_0$ at $t = 0$. 3 asks for $\{p_1 + aq_1, H\}$. 4(a) for the three sample components; 4(b) for $\{p_1, H\}$ with `x1` for $r_1$; 4(c) for the direction (order kept, `answer={2}` "naar het dichtstbijzijnde punt van de baan") and $|\vec A|$ in `mu`, `k`, `eps`. 5(a) for $p$ and $F_2$ with $P > 0$ and $F_2 = 0$ at the turning point; 5(b) for $P(x, p)$, $Q(x, p)$; 5(c) for $x(t)$, $p(t)$ with $t < t_0$. 6(a) for $\alpha_x$; 6(b) for $y(x)$ and the range in metres (1%); 6(c) for $x(t)$, $y(t)$. Every `expr`, `value`, `vars`, `names`, `tolerance`, `calc` and mistake `expr` is unchanged, and the mistake notes say the same as in English. One label names a different quantity (finding 1). No stand-alone English `\text{}` words; the prose decimal "20,4 m" has a comma, decimals in maths keep the point. No em dashes.

spotcheck.py hits:
- "keerpunt (turning point)" not at the first use: right, see finding 2.
- "omhoog (onze keuze)": not an English-term bracket (the page's "our choice" mark). No finding.
- line 221 "Zijn hamiltoniaan" after "de lading": "zijn" refers to "het deeltje". No finding.
- line 919 "zijn baan" after "de vergelijking": "zijn" refers to "het projectiel". No finding.

The translator's choices:
- "de Laplace-Runge-Lenzvector": right; it follows the Dutch compound rule for names (koppeltekens between the names, the noun attached) and TERMEN's "de Runge-Lenzvector". Add the three-name form to TERMEN.
- "de dracht (range)": correct ballistic Dutch (the dracht of a gun), but TERMEN already uses "dracht" for the finite range of a potential (8.04), and a Dutch student knows the projectile's range from "de schuine worp" as "de worpafstand". I prefer "de worpafstand" (finding 3); "dracht" is not wrong.
- "het lanceerpunt", "de lanceerhoogte", "de lanceergegevens", "bij de lancering": clear and natural; fine.
- "puntvormig projectiel": right for "point projectile".
- "breuksplitsing (partial fractions)": the TERMEN term; right.
- "de inverse sinus hyperbolicus (inverse hyperbolic sine)": right and faithful to the English. "de areasinus hyperbolicus" would match the notation arsinh, but the English names the inverse, so keep.
- "de commutatieregel (commutation rule)": understandable, but the Dutch physics term is "de commutatierelatie" (TERMEN: "de kanonieke commutatierelatie") (finding 4).
- "een cyclische verwisseling van de volgorde": acceptable for "a cyclic change of order"; "een cyclische verwisseling van de indices" would be slightly tighter. No finding.
- "als opwarmer": a calque of "as a warm-up"; TERMEN has "de opwarmoefening" (finding 5).
- "een veelgemaakte fout" for "a common slip": good.
- "van het tweede type" (prose) beside "van type 2" (labels): fine, both natural.
- "keerpunt (turning point)": bracket one use too late (finding 2).
- "baan (orbit)" at "een elliptische baan (orbit)" in the introduction: right, the first use from the top. Problem 6 then uses "baan" for the path, which is the normal Dutch word for a trajectory; no second bracket needed.
- "precies als" for "exactly when" (three times): the earlier Dutch 8.09 pages (hamiltonian-generators-conservation-laws, calculus-of-variations-review) use it the same way, so consistent; no finding. "de hoofdfunctie (principal function)", "de werking-hoekvariabelen" in link text, "het uitproduct (cross product)", "het Levi-Civitasymbool", "geconjugeerd aan $E$": as in TERMEN and the earlier pages.

| # | Place (section, sentence start) | Kind | Problem | Suggested Dutch |
|---|---|---|---|---|
| 1 | 6(b), label of box p6b-range: "Afgelegde afstand tot de terugkeer op de lanceerhoogte:" | error | "de afgelegde afstand" is the Dutch term for the distance travelled along the path (TERMEN, velocity and speed note); along the parabola that is 37.2 m, outside the 1% tolerance of the box's 35.3 m, which is the horizontal distance. The statement above ("hoe ver het projectiel vliegt") is fine. (The English "Distance flown" is loose too; see the note below.) | "Horizontale afstand tot de terugkeer op de lanceerhoogte:" |
| 2 | Introduction, choices list (Opgave 5): "zo vastgelegd dat $F_2 = 0$ in het keerpunt"; bracket now in 5(a) "in het keerpunt (turning point)" | minor | The English-term bracket is not at the first use from the top. | "zo vastgelegd dat $F_2 = 0$ in het keerpunt (turning point)"; then in 5(a) "in het keerpunt $e^x = P^2$" without bracket |
| 3 | Introduction: "de dracht (range) van een projectiel"; 6(b) Step title "De dracht", Controle "de dracht $v_0^2/g$", 6(c) Controle "de dracht die daar gevonden is" | minor | Not wrong, but "dracht" is TERMEN's word for the range of a potential; for a thrown body the familiar and unambiguous Dutch word is "de worpafstand" (schuine worp). Change all four together if adopted. | "de worpafstand (range) van een projectiel"; "De worpafstand"; "de worpafstand $v_0^2/g$"; "de worpafstand die daar gevonden is" |
| 4 | 4(a), Step "Controle": "de klassieke vorm van de commutatieregel (commutation rule) uit de quantummechanica" | minor | The Dutch term is "de commutatierelatie" (TERMEN "de kanonieke commutatierelatie"). | "de klassieke vorm van de commutatierelatie (commutation rule) uit de quantummechanica" |
| 5 | 4(a), statement: "Bepaal als opwarmer de Poissonhaakjes …" | minor | "als opwarmer" is a calque; TERMEN has "de opwarmoefening". | "Bepaal als opwarmoefening de Poissonhaakjes …" (or "Bepaal ter opwarming …") |
| 6 | Introduction, first list item: "in Opgave 1 nemen de vakken één vrijheidsgraad"; 5(c) statement: "De vakken nemen tijden vóór het omkeren" | minor | "nemen" is a calque of "take" (assume). | "in Opgave 1 gaan de vakken uit van één vrijheidsgraad …"; "De vakken gaan uit van tijden vóór het omkeren, $t < t_0$, waarbij $p > 0$." |
| 7 | Introduction, second paragraph: "omdat elke opgave ook zonder ze volledig gegeven is" | minor | "zonder ze" is spoken Dutch for things. | "omdat elke opgave ook zonder die verwijzingen volledig gegeven is" |
| 8 | 6(a), Step "De vergelijking": "luidt de vergelijking van Hamilton en Jacobi $H + \partial S/\partial t = 0$ (vergelijking (4.104) …, pagina 73)" followed by the formula | minor | With the inline equation directly after "luidt … Jacobi", the sentence reads as if the equation "luidt" $H + \partial S/\partial t = 0$, and the displayed formula then hangs without a verb. | "luidt de vergelijking van Hamilton en Jacobi, $H + \partial S/\partial t = 0$ (vergelijking (4.104) van de aantekeningen, pagina 73), hier:" |
| 9 | 5(c), Step "De nieuwe beweging": "onze keuze van de vrije functie legt $Q = 0$ waar $p = 0$" | minor | "legt" without "vast" is incomplete Dutch. | "onze keuze van de vrije functie maakt $Q = 0$ waar $p = 0$, bij het omkeren, $t = t_0$" |
| 10 | 1(a), Step "Controle": "zoals de identieke transformatie moet"; 1(d), Step "Controle": "zoals een andere ijk het moet laten" | minor | Both are word-for-word ("as the identity must", "as a change of gauge must leave it") and read unfinished. | "zoals het bij de identieke transformatie hoort"; "zoals het bij een andere ijk hoort" |

Note for the orchestrator (English page): no maths as plain text in its titles, labels or captions. The English label "Distance flown before returning to the launch height:" is loose in the same way as finding 1 ("distance flown" can be read as the path length); "Horizontal distance flown before returning to the launch height:" would remove the doubt.

Overall: a faithful, accurate translation. Every statement asks what its box checks, the physics wording is right throughout (signs, "aantrekkend", "naar de wand", "de bodem van de effectieve potentiaal"), and the terms match TERMEN and the earlier 8.09 pages. The one real problem is the 6(b) box label (finding 1), where "afgelegde afstand" names the path length; the rest is a late bracket and wording.

## Resolution (2026-12-05, by the translator)

| # | Action |
|---|---|
| 1 | Applied (error): label of p6b-range "Horizontale afstand tot de terugkeer op de lanceerhoogte:". The English label now reads "Horizontal distance flown before returning to the launch height:". |
| 2 | Not applied. The first use of "keerpunt" is inside a bracketed aside ("(zo vastgelegd dat $F_2 = 0$ in het keerpunt)"), and the binding 8.09 rule forbids an English-term bracket inside a bracketed aside. So the bracket stays at the first use outside an aside, in 5(a). |
| 3 | Applied, all four places changed to "de worpafstand" (the orchestrator chose this term): "de worpafstand (range) van een projectiel"; Step title "De worpafstand"; "de worpafstand $v_0^2/g$"; "de worpafstand die daar gevonden is". |
| 4 | Applied: "de commutatierelatie (commutation rule)". |
| 5 | Applied: "Bepaal als opwarmoefening de Poissonhaakjes …". |
| 6 | Applied: "in Opgave 1 gaan de vakken uit van één vrijheidsgraad"; "De vakken gaan uit van tijden vóór het omkeren". |
| 7 | Applied: "ook zonder die verwijzingen volledig gegeven is". |
| 8 | Applied: "luidt de vergelijking van Hamilton en Jacobi, $H + \partial S/\partial t = 0$ (vergelijking (4.104) van de aantekeningen, pagina 73), hier:". |
| 9 | Applied: "onze keuze van de vrije functie maakt $Q = 0$ waar $p = 0$". |
| 10 | Applied: "zoals het bij de identieke transformatie hoort"; "zoals het bij een andere ijk hoort". |

parity.py: OK. spotcheck.py: 4 hits, none real (keerpunt bracket kept outside the aside, see 2; omhoog is the our-choice mark; zijn refers to het deeltje and het projectiel). status: draft.
