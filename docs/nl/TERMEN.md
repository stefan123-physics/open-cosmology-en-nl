# Term list for the Dutch pages (TERMEN)

Started 2026-11-30 by Account B (DUTCH-PLAN.md §5). **Binding for every translator and reviewer**, together with [STIJL.md](STIJL.md).

**Status: draft; the decisions below are made (2026-11-30), the rows are not yet checked one by one by the owner.** The main list below gives a Dutch term for each of the 2349 entries of the site's glossary (`data/glossary/*.json`), drafted by two agents from the model's own knowledge, without any Dutch source (STIJL.md §7). 360 of them are marked "?" in the Note column: Dutch usage is split or the agent was not sure. The owner checks the list against Dutch sources by hand, starting with the "?" rows.

## How to use it

- Use the Dutch term in the "Nederlands" column for that English term, on every page. Nouns carry their article (de/het).
- The `id` is the glossary id: `data/glossary-nl/` will use the same ids (DUTCH-PLAN.md §3.8), so a changed term here is changed there too.
- A term that is not in the main list: choose one, use it consistently, and add it to **your own account's section** at the end, in the same commit as the page. Never edit the other account's section.
- The owner checks additions and moves them into the main list. A row the owner has checked is marked ✓ in its Note.
- Symbols (meanings and spoken names) are not here: they go in `data/symbols-nl.json` (Account A), using these terms.

## Decisions (2026-11-30)

The owner decided 1 to 6 and 17 on 2026-11-30. Claude (Account B) settled the rest at the owner's request ("my suggestions, you review"): they are binding for translators now, and the owner may change any of them; a change is made in the main list and noted here. Rows that follow a decision say so in their Note ("besluit N").

**Spelling**
1. **Compounds with one name** (owner): the "van" form for laws, equations, constants, series, theorems, principles, rules, relations, sums, limits, methods and criteria ("de wet van Hubble", "de constante van Hubble", "de vergelijking van Schrödinger", "de reeks van Taylor"); otherwise one word with the name's capital kept, the official rule ("het Dopplereffect", "de Lorentzkracht", "de Fouriertransformatie", "de Plancklengte"). A hyphen only where Dutch spelling needs one: vowels meeting ("de Hubble-expansie"), a name of several words ("de De Broglie-golflengte"), a letter or abbreviation ("de G-dwerg", "de RC-kring"), or for readability with three equal letters ("de Riemann-normaalcoördinaten"). Some eponyms are written in small letters in the Woordenlijst (for example "dopplereffect", "röntgenstraling"); the owner checks those by hand and corrects the main list where the Woordenlijst differs. Applied to 201 rows on 2026-11-30.
2. **Two names** (owner): the "van" form with "en" ("de benadering van Born en Oppenheimer", "het effect van Sachs en Wolfe", "het heelal van Einstein en De Sitter"). One person with a double name stays one name ("het Levi-Civitasymbool").
3. **quantum** (owner): "quantum" in compounds ("de quantummechanica", "het quantumgetal", "gequantiseerd"). Words that only look similar keep their spelling ("kwantitatief", "kwantificeren").
4. **Russian names** (owner): the English forms of the sources ("Zel'dovich", "Sunyaev", "Lyapunov", "Cherenkov", "Bogoliubov").

**Single terms**
5. **notch** (owner): "de notch", explained at its first use on a page as Guth's own unit of comoving distance.
6. **momentum and impulse** (owner): momentum "de impuls", impulse "de stoot" ("krachtstoot" where it helps). Never "impuls" for impulse.
7. **concave and convex**: translate by meaning, never word for word: "concave up" is "convex" (valley-shaped), "concave down" is "concaaf".
8. **velocity and speed** (revised 2026-11-30 in the High School pilot, owner to review): velocity is "de snelheid" (it has a sign or a direction: "de snelheid is negatief", "de gemiddelde snelheid is de verplaatsing gedeeld door de tijd"); speed is "de baansnelheid" wherever the English contrasts it with velocity or means distance over time ("de gemiddelde baansnelheid is de afgelegde afstand gedeeld door de tijd", "de baansnelheid is nooit negatief"). Where the English says "speed" loosely and no contrast is meant, "de snelheid" is fine. Fixed compounds stay: "de lichtsnelheid", "de geluidssnelheid", "de snelheidsmeter". The first version ("both de snelheid") could not carry lesson 1.2, which is about the difference. The size of a velocity (also in 2D) is "de grootte van de snelheid"; a relative speed "de grootte van de relatieve snelheid"; "baansnelheid" never for a signed or directed quantity (High School Block 3 review).
9. **action**: "de werking" ("het principe van de kleinste werking", "de werkingsvariabele", "de werking van Einstein en Hilbert").
10. **partition function**: "de toestandssom".
11. **event horizon**: "de waarnemingshorizon".
12. **galaxy**: "het sterrenstelsel"; galaxy cluster "de cluster van sterrenstelsels".
13. **distances**: angular diameter distance "de hoekdiameterafstand", luminosity distance "de lichtkrachtafstand", proper distance "de eigenafstand".
14. **spacetime words**: timelike "tijdachtig", null "lichtachtig", connection "de connectie", one-form "de één-vorm" (owner, 2026-12-04; was "de 1-vorm": the number check counts the digit; "1-vorm" only where the English writes "1-form").
15. **degenerate**: "ontaard", "de ontaarding".
16. **Hubble rate**: "de Hubbleparameter" for H(t); H₀ "de constante van Hubble" (decision 1).
17. **Big Bang and Big Crunch** (owner): "de oerknal"; "de Big Crunch" stays English.
18. **mechanics**: torque "het krachtmoment", net force "de resulterende kracht", cross section "de werkzame doorsnede", Fermi's golden rule "de gulden regel van Fermi".
19. **maths**: critical point "het kritieke punt" ("het stationaire punt" where f′ = 0), span "het opspansel", similar matrices "gelijkvormig", phase-plane sinks and sources "stabiele/instabiele spiraal" and "stabiele/instabiele knoop".
20. **e-fold**: "de e-voudiging".

**English jargon**
21. Kept in English, in italics, with a short Dutch explanation at first use on a page: *slow roll*, *free-streaming*, *feedback*, *bias*, *assembly bias*, *fuzzy dark matter*, *too big to fail*, *splashback*, *downsizing*, *chirp*, *firewall*, *reheating*, *boost*. Translated: fine-tuning "de fijnafstemming".
22. Strang's and MIT's own names with no Dutch standard (row picture, column picture, special solution, exponential input theorem, cover-up method, vertically simple): the drafted Dutch term, with the English name in brackets at first use (STIJL.md §2).

**Added during the High School translation (Claude, owner to review)**
24. **weight** (2026-11-30, after two physics errors in the review of lessons 2.1 and 2.3): English "weight" meaning the Earth's pull on an object (W = mg) is "de zwaartekracht"; in Dutch physics "het gewicht" is the force on a support or what a scale reads (zero in free fall), so "het gewicht" is used only where the English means that ("het schijnbare gewicht", "de gewichtloosheid") or in everyday phrases ("massa is geen gewicht").
25. **gravitational potential energy** (2026-11-30, High School Block 3): "de zwaarte-energie" for m g h near the Earth (Dutch school usage), "de gravitatie-energie" for the general form −GMm/r. Elastic potential energy is "de veerenergie"; the work–energy theorem "de wet van arbeid en energie"; net work "de nettoarbeid".
26. **expansion rate** (2026-11-30, High School Block 3): H as the rate of expansion is "het uitdijingstempo" (not "de uitdijingssnelheid": H has unit 1/s, and the same pages use v for a real speed). Newton's shell results: "de schilstellingen van Newton".
27. **thermodynamics words** (2026-11-30, High School Block 4): heat engine "de warmtemachine"; thermal conductivity "de warmtegeleidingscoëfficiënt" (λ, as Dutch school tables name it; "het warmtegeleidingsvermogen" as alternative); reversible/irreversible "omkeerbaar/onomkeerbaar" on High School pages ("reversibel/irreversibel" may stay on university pages); Carnot limit "het rendement van Carnot", Carnot cycle "de Carnotkringloop".
28. **iodine** (2026-11-30, Claude at the owner's request, High School Block 7): "het jodium" (jodium-131, de jodiumtracer). Both "jood" (the chemistry name) and "jodium" are correct Dutch; "jodium" is the everyday and medical word (jodiumtabletten) and cannot be misread as "Jood" (a Jewish person).
29. **uncertainty principle** (2026-11-30, Claude at the owner's request, High School Block 8): "de onbepaaldheidsrelatie (van Heisenberg)", the Dutch school and textbook term, on every page; in a quantum sense "uncertainty" is "de onbepaaldheid" (Δx, Δp), while a measurement uncertainty stays "de onzekerheid".
30. **De Broglie wavelength** (2026-11-30, Claude at the owner's request): "de golflengte van De Broglie", as the main list has it (it avoids "de De Broglie-golflengte"); the hyphen example of decision 1 does not apply to this term. The thermal version on university pages keeps "de thermische De Broglie-golflengte".

**Abbreviations**
23. "OCW" is written "OpenCourseWare" in full (in the Netherlands OCW is the education ministry); "Eq." is "vergelijking" in full, never "vgl."; ODE is "GDV (gewone differentiaalvergelijking)"; rms is "de effectieve waarde (rms)".

**Notes on the data**
- 48 ids appear in more than one glossary file (another meaning in another course). They have the same Dutch term everywhere, except `argument`, which is "de redenering" in the general list and "het argument" in 18.03 (a complex number's angle): two meanings, both right.
- 42 entries have no English term of their own in their file (an extra meaning of a term defined elsewhere): their English column was filled from the other file or from the id.

## Main list (by glossary file, in course order)

### 8.01

| English | Nederlands | Note | id |
|---|---|---|---|
| acceleration | de versnelling |  | `acceleration` |
| velocity | de snelheid | besluit 8: velocity "de snelheid" (met teken of richting); speed "de baansnelheid" waar het Engels die twee onderscheidt | `velocity` |
| average velocity | de gemiddelde snelheid |  | `average-velocity` |
| instantaneous velocity | de momentane snelheid | ook: de ogenblikkelijke snelheid | `instantaneous-velocity` |
| displacement | de verplaatsing |  | `displacement` |
| position vector | de plaatsvector |  | `position-vector` |
| vector | de vector |  | `vector` |
| scalar | de scalar | ? ook: de scalair, de scalaire grootheid; bijvoeglijk: scalair | `scalar` |
| magnitude | de grootte | sterrenkunde: de magnitude | `magnitude` |
| unit vector | de eenheidsvector |  | `unit-vector` |
| coordinate system | het coördinatenstelsel | ook: het assenstelsel | `coordinate-system` |
| Cartesian coordinates | de cartesische coördinaten |  | `cartesian-coordinates` |
| polar coordinates | de poolcoördinaten |  | `polar-coordinates` |
| cylindrical coordinates | de cilindercoördinaten |  | `cylindrical-coordinates` |
| commutative | commutatief |  | `commutative` |
| associative | associatief |  | `associative` |
| scalar product | het scalair product | ook: het inproduct | `scalar-product` |
| cross product | het uitproduct | ook: het vectorproduct, het kruisproduct | `cross-product` |
| right-hand rule | de rechterhandregel |  | `right-hand-rule` |
| right-handed | rechtshandig | ook: rechtsdraaiend (assenstelsel) | `right-handed` |
| cyclic | cyclisch |  | `cyclic` |
| derivative | de afgeleide |  | `derivative` |
| second derivative | de tweede afgeleide |  | `second-derivative` |
| integral | de integraal |  | `integral` |
| line integral | de lijnintegraal |  | `line-integral` |
| chain rule | de kettingregel |  | `chain-rule` |
| product rule | de productregel |  | `product-rule` |
| differential equation | de differentiaalvergelijking |  | `differential-equation` |
| separation of variables | het scheiden van variabelen | ook: de scheiding van variabelen | `separation-of-variables` |
| tangent | de raaklijn | goniometrie: de tangens | `tangent` |
| tangential | tangentieel |  | `tangential` |
| secant | de koorde | goniometrie: de secans | `secant` |
| small-angle approximation | de kleinehoekbenadering | ? ook: de benadering voor kleine hoeken | `small-angle-approximation` |
| reference frame | het referentiestelsel | ook: het referentiekader | `reference-frame` |
| inertial frame | het inertiaalstelsel |  | `inertial-frame` |
| laboratory frame | het laboratoriumstelsel |  | `laboratory-frame` |
| centre-of-mass frame | het zwaartepuntsstelsel | ook: het massamiddelpuntsstelsel | `centre-of-mass-frame` |
| principle of relativity | het relativiteitsprincipe |  | `principle-of-relativity` |
| relative velocity | de relatieve snelheid |  | `relative-velocity` |
| inertia | de traagheid | ook: de inertie | `inertia` |
| inertial mass | de trage massa |  | `inertial-mass` |
| gravitational mass | de zware massa |  | `gravitational-mass` |
| net force | de resulterende kracht | besluit 18 (Claude, eigenaar controleert) | `net-force` |
| Newton's first law | de eerste wet van Newton |  | `newtons-first-law` |
| Newton's second law | de tweede wet van Newton |  | `newtons-second-law` |
| Newton's third law | de derde wet van Newton |  | `newtons-third-law` |
| force law | de krachtwet |  | `force-law` |
| fictitious force | de schijnkracht |  | `fictitious-force` |
| free-body diagram | het vrijlichaamsdiagram | ? ook: het krachtendiagram | `free-body-diagram` |
| contact force | de contactkracht |  | `contact-force` |
| normal force | de normaalkracht |  | `normal-force` |
| static friction | de statische wrijving | ook: de statische wrijvingskracht | `static-friction` |
| kinetic friction | de kinetische wrijving | ook: de glijwrijving; "de dynamische wrijving" is dynamical friction (8.902). Change request of Account B, applied 2026-12-05; 18 High School and 8.01 pages still say "de dynamische wrijving" for kinetic friction: for the owner to decide whether they change | `kinetic-friction` |
| coefficient of friction | de wrijvingscoëfficiënt |  | `coefficient-of-friction` |
| frictionless | wrijvingsloos |  | `frictionless` |
| constraint force | de dwangkracht |  | `constraint-force` |
| constraint | de dwangvoorwaarde (mechanics) / de nevenvoorwaarde (calculus, optimisation) | ook: de beperking | `constraint` |
| tension | de spankracht | onenigheid: de spanning | `tension` |
| massless | massaloos |  | `massless` |
| Hooke's law | de wet van Hooke |  | `hookes-law` |
| spring constant | de veerconstante |  | `spring-constant` |
| restoring force | de terugdrijvende kracht |  | `restoring-force` |
| virtual displacement | de virtuele verplaatsing |  | `virtual-displacement` |
| impulse | de stoot | besluit 6 (eigenaar) | `impulse` |
| angular impulse | de impulsmomentstoot | ? geen vaste term; ook: de draaistoot | `angular-impulse` |
| momentum | de impuls | besluit 6 (eigenaar) | `momentum` |
| isolated system | het geïsoleerde systeem |  | `isolated-system` |
| external force | de uitwendige kracht | ook: de externe kracht | `external-force` |
| internal force | de inwendige kracht | ook: de interne kracht | `internal-force` |
| conserved | behouden |  | `conserved` |
| centre of mass | het massamiddelpunt | ook: het zwaartepunt | `centre-of-mass` |
| centre of gravity | het zwaartepunt |  | `centre-of-gravity` |
| density | de dichtheid |  | `density` |
| linear mass density | de lineaire massadichtheid | ook: de massa per lengte-eenheid | `linear-mass-density` |
| recoil | de terugslag | ook: de terugstoot | `recoil` |
| rocket equation | de raketvergelijking | ook: de vergelijking van Tsiolkovski | `rocket-equation` |
| thrust | de stuwkracht |  | `thrust` |
| elastic | elastisch | ook: volkomen elastisch (botsing) | `elastic` |
| inelastic | inelastisch | ook: niet-elastisch | `inelastic` |
| totally inelastic | volkomen inelastisch |  | `totally-inelastic` |
| superelastic | superelastisch |  | `superelastic` |
| coefficient of restitution | de restitutiecoëfficiënt | ? ook: het stootgetal | `coefficient-of-restitution` |
| work | de arbeid |  | `work` |
| work–kinetic energy theorem | de wet van arbeid en kinetische energie |  | `work-kinetic-energy-theorem` |
| joule | de joule |  | `joule` |
| watt | de watt |  | `watt` |
| power | het vermogen |  | `power` |
| potential energy | de potentiële energie |  | `potential-energy` |
| mechanical energy | de mechanische energie |  | `mechanical-energy` |
| conservative force | de conservatieve kracht |  | `conservative-force` |
| non-conservative force | de niet-conservatieve kracht |  | `non-conservative-force` |
| path-independent | padonafhankelijk | ook: wegonafhankelijk | `path-independent` |
| irreversible | irreversibel | ook: onomkeerbaar | `irreversible` |
| turning point | het keerpunt |  | `turning-point` |
| stable equilibrium | het stabiele evenwicht |  | `stable-equilibrium` |
| unstable equilibrium | het labiele evenwicht | ook: het instabiele evenwicht | `unstable-equilibrium` |
| hydrostatic equilibrium | het hydrostatisch evenwicht |  | `hydrostatic-equilibrium` |
| uniform circular motion | de eenparige cirkelbeweging |  | `uniform-circular-motion` |
| centripetal | centripetaal | ook: middelpuntzoekend | `centripetal` |
| angular velocity | de hoeksnelheid |  | `angular-velocity` |
| angular speed | de hoeksnelheid | de grootte van de hoeksnelheid | `angular-speed` |
| angular acceleration | de hoekversnelling |  | `angular-acceleration` |
| angular frequency | de hoekfrequentie | ook: de cirkelfrequentie | `angular-frequency` |
| frequency | de frequentie |  | `frequency` |
| hertz | de hertz |  | `hertz` |
| period | de periode | ook: de trillingstijd, de omlooptijd | `period` |
| torque | het krachtmoment | besluit 18 (Claude, eigenaar controleert) | `torque` |
| moment arm | de arm | ook: de momentarm | `moment-arm` |
| angular momentum | het impulsmoment | ook: het draai-impulsmoment | `angular-momentum` |
| rigid body | het starre lichaam |  | `rigid-body` |
| rolling without slipping | het rollen zonder slippen |  | `rolling-without-slipping` |
| translational | translatie- | ? bijvoeglijk, als in translatiebeweging, translatie-energie; ook: translationeel | `translational` |
| spin | de spin | Engels behouden; draaien om een as: de rotatie, het tollen | `spin` |
| cycloid | de cycloïde |  | `cycloid` |
| inverse-square law | de omgekeerde-kwadratenwet | ? ook: de kwadratenwet, "omgekeerd evenredig met het kwadraat van de afstand" | `inverse-square-law` |
| gravitational constant | de gravitatieconstante |  | `gravitational-constant` |
| Kepler's third law | de derde wet van Kepler |  | `keplers-third-law` |
| sidereal month | de siderische maand |  | `sidereal-month` |
| synodic month | de synodische maand |  | `synodic-month` |
| rotation curve | de rotatiekromme |  | `rotation-curve` |
| superposition | de superpositie |  | `superposition` |
| projectile | het projectiel | VWO: de beweging heet de worp (horizontale of schuine worp) | `projectile` |
| free fall | de vrije val |  | `free-fall` |
| escape velocity | de ontsnappingssnelheid |  | `escape-velocity` |
| drag | de weerstandskracht | ? ook: de luchtweerstand (in lucht), de wrijvingskracht | `drag` |
| drag coefficient | de weerstandscoëfficiënt | ook: de cw-waarde | `drag-coefficient` |
| viscosity | de viscositeit | ook: de stroperigheid | `viscosity` |
| Stokes' law | de wet van Stokes |  | `stokes-law` |
| terminal velocity | de eindsnelheid |  | `terminal-velocity` |
| time constant | de tijdconstante |  | `time-constant` |
| boundary condition | de randvoorwaarde |  | `boundary-condition` |
| linear | lineair |  | `linear` |
| nonlinear | niet-lineair |  | `nonlinear` |
| perpendicular | loodrecht |  | `perpendicular` |
| uniform | uniform | ook: homogeen (ruimte), eenparig (beweging) | `uniform` |
| weight | de zwaartekracht | besluit 24 (Claude, eigenaar controleert): "het gewicht" alleen voor de kracht op een ondersteuning of wat een weegschaal aangeeft | `weight` |
| dark energy | de donkere energie |  | `dark-energy` |
| dark matter | de donkere materie |  | `dark-matter` |
| critical density | de kritieke dichtheid |  | `critical-density` |
| comoving coordinates | de meebewegende coördinaten |  | `comoving-coordinates` |
| scale factor | de schaalfactor |  | `scale-factor` |
| false vacuum | het valse vacuüm |  | `false-vacuum` |

### 18.01

| English | Nederlands | Note | id |
|---|---|---|---|
| limit | de limiet | ook: de grens (bovengrens, ondergrens) voor "bound"; de integratiegrens in een integraal | `limit` |
| limits of integration | de integratiegrenzen |  | `limits-of-integration` |
| continuous | continu | faseovergang: continu (van de tweede orde) | `continuous` |
| discontinuity | de discontinuïteit |  | `discontinuity` |
| jump discontinuity | de sprongdiscontinuïteit |  | `jump-discontinuity` |
| removable discontinuity | de ophefbare discontinuïteit |  | `removable-discontinuity` |
| infinite discontinuity | de oneindige discontinuïteit | ? ook: de pool; vaak omschreven als "verticale asymptoot" | `infinite-discontinuity` |
| differentiable | differentieerbaar |  | `differentiable` |
| differentiation | het differentiëren | ook: de differentiatie | `differentiation` |
| difference quotient | het differentiequotiënt |  | `difference-quotient` |
| rate of change | de veranderingssnelheid | ook: de mate van verandering | `rate-of-change` |
| power rule | de machtsregel |  | `power-rule` |
| quotient rule | de quotiëntregel |  | `quotient-rule` |
| implicit differentiation | het impliciet differentiëren | ook: de impliciete differentiatie | `implicit-differentiation` |
| implicit | impliciet |  | `implicit` |
| explicit | expliciet |  | `explicit` |
| logarithmic differentiation | het logaritmisch differentiëren |  | `logarithmic-differentiation` |
| logarithmic derivative | de logaritmische afgeleide |  | `logarithmic-derivative` |
| factorial | de faculteit | n! = "n-faculteit" | `factorial` |
| binomial theorem | het binomium van Newton |  | `binomial-theorem` |
| composition | de samenstelling | van functies; ook: de compositie, de samengestelde functie | `composition` |
| inverse function | de inverse functie | ook: de omgekeerde functie | `inverse-function` |
| radian | de radiaal |  | `radian` |
| unit circle | de eenheidscirkel |  | `unit-circle` |
| critical point | het kritieke punt | besluit 19: "het kritieke punt"; in de analyse (f′ = 0) "het stationaire punt" | `critical-point` |
| critical value | de kritieke waarde | ? ook: de stationaire waarde | `critical-value` |
| inflection point | het buigpunt |  | `inflection-point` |
| concave | concaaf | besluit 7: vertaal naar betekenis, niet woord voor woord: "concave up" is "convex" (dalvormig), "concave down" is "concaaf" | `concave` |
| asymptote | de asymptoot |  | `asymptote` |
| second derivative test | de tweede-afgeleidetest | ? ook: het criterium van de tweede afgeleide; geen vaste Nederlandse term | `second-derivative-test` |
| related rates | de gekoppelde veranderingssnelheden | ? geen vaste Nederlandse term; vaak omschreven | `related-rates` |
| Newton's method | de methode van Newton | ook: de methode van Newton-Raphson | `newtons-method` |
| mean value theorem | de middelwaardestelling |  | `mean-value-theorem` |
| theorem | de stelling |  | `theorem` |
| proof | het bewijs |  | `proof` |
| induction | de inductie | natuurkunde: de elektromagnetische inductie; wiskunde: de volledige inductie | `induction` |
| operator | de operator |  | `operator` |
| annihilation operator | de annihilatieoperator | ? ook: de vernietigingsoperator | `annihilation-operator` |
| Hubble rate | de Hubbleparameter | besluit 16 (Claude, eigenaar controleert) | `hubble-rate` |
| e-fold | de e-voudiging | besluit 20 (Claude, eigenaar controleert) | `e-fold` |
| metric | de metriek |  | `metric` |
| logarithm | de logaritme |  | `logarithm` |
| natural logarithm | de natuurlijke logaritme |  | `natural-logarithm` |
| hyperbolic functions | de hyperbolische functies |  | `hyperbolic-functions` |
| antiderivative | de primitieve | ook: de primitieve functie, de stamfunctie | `antiderivative` |
| indefinite integral | de onbepaalde integraal |  | `indefinite-integral` |
| definite integral | de bepaalde integraal |  | `definite-integral` |
| integrand | de integrand |  | `integrand` |
| Riemann sum | de som van Riemann | ook: de som van Riemann; Groene Boekje: Riemannsom | `riemann-sum` |
| fundamental theorem of calculus | de hoofdstelling van de integraalrekening | ? ook: de hoofdstelling van de analyse | `fundamental-theorem-of-calculus` |
| dummy variable | de integratievariabele | ? ook: de gebonden variabele, de dummyvariabele (bij sommen: de sommatie-index) | `dummy-variable` |
| integration | het integreren | ook: de integratie | `integration` |
| differential | de differentiaal | bijvoeglijk: differentiaal- (differentiaalvergelijking) | `differential` |
| integration by parts | de partiële integratie |  | `integration-by-parts` |
| reduction formula | de reductieformule | ook: de recursieformule | `reduction-formula` |
| inverse substitution | de inverse substitutie | ? geen vaste term; ook: de goniometrische substitutie | `inverse-substitution` |
| completing the square | het kwadraatafsplitsen | werkwoord: kwadraat afsplitsen | `completing-the-square` |
| partial fractions | de breuksplitsing | ook: het splitsen in partiële breuken | `partial-fractions` |
| cover-up method | de afdekmethode | ? geen vaste Nederlandse term; ook: de methode van Heaviside | `cover-up-method` |
| rational function | de rationale functie | VWO: gebroken (rationale) functie | `rational-function` |
| long division | de staartdeling |  | `long-division` |
| solid of revolution | het omwentelingslichaam |  | `solid-of-revolution` |
| shell method | de schillenmethode | ? ook: de cilinderschillenmethode | `shell-method` |
| arc length | de booglengte |  | `arc-length` |
| parametric curve | de geparametriseerde kromme | ook: de parameterkromme; VWO: de parametervoorstelling | `parametric-curve` |
| trajectory | de baan | ook: de trajectorie | `trajectory` |
| average value | de gemiddelde waarde |  | `average-value` |
| weighted average | het gewogen gemiddelde |  | `weighted-average` |
| normal distribution | de normale verdeling |  | `normal-distribution` |
| error function | de errorfunctie | ? ook: de foutfunctie | `error-function` |
| logarithmic integral | de integraallogaritme | ? ook: de logaritmische integraal | `logarithmic-integral` |
| transcendental | transcendent |  | `transcendental` |
| improper integral | de oneigenlijke integraal |  | `improper-integral` |
| converge | convergeren | mensen, meningen: samenkomen | `converge` |
| diverge | divergeren | ook: uiteenlopen | `diverge` |
| infinite series | de oneindige reeks |  | `infinite-series` |
| partial sum | de partiële som |  | `partial-sum` |
| geometric series | de meetkundige reeks |  | `geometric-series` |
| harmonic series | de harmonische reeks |  | `harmonic-series` |
| limit comparison | de limietvergelijkingstest | ? ook: het limietvergelijkingscriterium | `limit-comparison` |
| power series | de machtreeks |  | `power-series` |
| radius of convergence | de convergentiestraal |  | `radius-of-convergence` |
| Taylor series | de reeks van Taylor | ook: de reeks van Taylor; Groene Boekje: Taylorreeks | `taylor-series` |
| L'Hôpital's rule | de regel van l'Hôpital |  | `lhopital-rule` |
| indeterminate form | de onbepaalde vorm |  | `indeterminate-form` |
| trapezoidal rule | de trapeziumregel |  | `trapezoidal-rule` |
| Simpson's rule | de regel van Simpson |  | `simpsons-rule` |
| parabola | de parabool | partiële differentiaalvergelijking: parabolisch | `parabola` |
| even function | de even functie |  | `even-function` |
| odd function | de oneven functie |  | `odd-function` |
| symmetry | de symmetrie |  | `symmetry` |
| proportional | evenredig | ook: recht evenredig | `proportional` |
| dimensionless | dimensieloos |  | `dimensionless` |
| general solution | de algemene oplossing |  | `general-solution` |
| Lagrange multipliers | de multiplicatoren van Lagrange | ook: de Lagrange-multiplicatoren | `lagrange-multipliers` |
| base point | het steunpunt | ? ook: het ontwikkelpunt (van een Taylor-reeks) | `base-point` |
| zero of a function | het nulpunt | ook: de nul (nullen in een matrix) | `zero-of-a-function` |
| with respect to | naar | "de afgeleide naar x"; ook: ten opzichte van (relatieve snelheid) | `with-respect-to` |
| without limit | onbegrensd | ook: zonder grens | `without-limit` |
| differential operator | de differentiaaloperator |  | `differential-operator` |
| differential form | de differentiaalvorm | hier: een wet in differentiaalvorm (tegenover integraalvorm) | `differential-form` |
| differential rotation | de differentiële rotatie |  | `differential-rotation` |
| differential geometry | de differentiaalmeetkunde |  | `differential-geometry` |
| inverse tangent | de arctangens |  | `inverse-tangent` |

### 8.02

| English | Nederlands | Note | id |
|---|---|---|---|
| field | het veld | algebra: het lichaam (België ook: veld) | `field` |
| field theory | de veldentheorie | ook: de veldtheorie | `field-theory` |
| quantum field theory | de quantumveldentheorie |  | `quantum-field-theory` |
| action at a distance | de werking op afstand |  | `action-at-a-distance` |
| scalar field | het scalaire veld |  | `scalar-field` |
| vector field | het vectorveld |  | `vector-field` |
| field lines | de veldlijnen |  | `field-lines` |
| gravitational field | het gravitatieveld | ook: het zwaartekrachtveld | `gravitational-field` |
| electric field | het elektrisch veld |  | `electric-field` |
| magnetic field | het magnetisch veld |  | `magnetic-field` |
| quantized | gequantiseerd |  | `quantized` |
| energy | de energie |  | `energy` |
| pressure | de druk |  | `pressure` |
| energy density | de energiedichtheid |  | `energy-density` |
| intensity | de intensiteit |  | `intensity` |
| wave equation | de golfvergelijking |  | `wave-equation` |
| transverse | transversaal |  | `transverse` |
| polarization | de polarisatie |  | `polarization` |
| in phase | in fase |  | `in-phase` |
| node | de knoop | graaf: de knoop, het knooppunt | `node` |
| antinode | de buik |  | `antinode` |
| interference | de interferentie |  | `interference` |
| diffraction | de diffractie | ook: de buiging | `diffraction` |
| diffraction grating | het tralie | ? ook: de tralie, het buigingstralie | `diffraction-grating` |
| coherent | coherent |  | `coherent` |
| monochromatic | monochromatisch |  | `monochromatic` |
| Young's double-slit experiment | het dubbelspleetexperiment van Young |  | `youngs-double-slit-experiment` |
| Babinet's principle | het principe van Babinet |  | `babinets-principle` |
| thin film | de dunne laag | ook: de dunne film | `thin-film` |
| coulomb | de coulomb |  | `coulomb` |
| charge density | de ladingsdichtheid |  | `charge-density` |
| free charge | de vrije lading |  | `free-charge` |
| electric dipole | de elektrische dipool |  | `electric-dipole` |
| dipole moment | het dipoolmoment |  | `dipole-moment` |
| point dipole | de puntdipool |  | `point-dipole` |
| near field | het nabije veld | ? ook: het nabijheidsveld | `near-field` |
| far field | het verre veld |  | `far-field` |
| null point | het nulpunt | ook: het neutrale punt | `null-point` |
| polar molecule | het polaire molecuul |  | `polar-molecule` |
| flux | de flux | licht: de stralingsflux | `flux` |
| closed surface | het gesloten oppervlak |  | `closed-surface` |
| closed curve | de gesloten kromme |  | `closed-curve` |
| circulation | de circulatie |  | `circulation` |
| solid angle | de ruimtehoek |  | `solid-angle` |
| Gauss's law | de wet van Gauss |  | `gauss-law` |
| Gaussian surface | het Gaussoppervlak | ? ook: het gaussoppervlak | `gaussian-surface` |
| electric potential | de elektrische potentiaal |  | `electric-potential` |
| gravitational potential | de gravitatiepotentiaal |  | `gravitational-potential` |
| equipotential | het equipotentiaalvlak | ook: de equipotentiaallijn | `equipotential` |
| volt | de volt |  | `volt` |
| voltage | de spanning | ook: het potentiaalverschil | `voltage` |
| electron volt | de elektronvolt |  | `electron-volt` |
| conductor | de geleider |  | `conductor` |
| insulator | de isolator |  | `insulator` |
| electrostatic equilibrium | het elektrostatisch evenwicht |  | `electrostatic-equilibrium` |
| capacitor | de condensator |  | `capacitor` |
| capacitance | de capaciteit |  | `capacitance` |
| dielectric | het diëlektricum |  | `dielectric` |
| dielectric constant | de diëlektrische constante | ook: de relatieve permittiviteit | `dielectric-constant` |
| dielectric strength | de doorslagsterkte | ? ook: de diëlektrische sterkte | `dielectric-strength` |
| current density | de stroomdichtheid |  | `current-density` |
| drift speed | de driftsnelheid |  | `drift-speed` |
| conductivity | de geleidbaarheid | ook: het geleidingsvermogen | `conductivity` |
| resistivity | de soortelijke weerstand | ook: de resistiviteit | `resistivity` |
| resistance | de weerstand |  | `resistance` |
| ohm | de ohm |  | `ohm` |
| ohmic | ohms | "een ohmse weerstand" | `ohmic` |
| resistor | de weerstand | hetzelfde woord als resistance; ook: de weerstandscomponent | `resistor` |
| ampere | de ampère |  | `ampere` |
| electromotive force | de elektromotorische kracht | ook: de bronspanning; afkorting emk | `electromotive-force` |
| internal resistance | de inwendige weerstand |  | `internal-resistance` |
| junction rule | de knooppuntsregel | ook: de eerste wet van Kirchhoff | `junction-rule` |
| loop rule | de lusregel | ? ook: de maasregel, de tweede wet van Kirchhoff | `loop-rule` |
| in series | in serie |  | `in-series` |
| in parallel | parallel | ook: parallel geschakeld | `in-parallel` |
| voltage divider | de spanningsdeler |  | `voltage-divider` |
| ammeter | de stroommeter | ook: de ampèremeter | `ammeter` |
| voltmeter | de spanningsmeter | ook: de voltmeter | `voltmeter` |
| ohmmeter | de ohmmeter |  | `ohmmeter` |
| galvanometer | de galvanometer |  | `galvanometer` |
| Lorentz force | de Lorentzkracht | ? gangbare spelling: lorentzkracht | `lorentz-force` |
| tesla | de tesla |  | `tesla` |
| gauss | de gauss |  | `gauss-unit` |
| magnetic pole | de magnetische pool |  | `magnetic-pole` |
| magnetic dipole | de magnetische dipool |  | `magnetic-dipole` |
| magnetic dipole moment | het magnetisch dipoolmoment |  | `magnetic-dipole-moment` |
| Biot–Savart law | de wet van Biot en Savart | ook: de wet van Biot-Savart | `biot-savart-law` |
| permeability of free space | de permeabiliteit van het vacuüm | ook: de magnetische veldconstante | `permeability-of-free-space` |
| Ampère's law | de wet van Ampère |  | `amperes-law` |
| Amperian loop | de Ampèrelus | ook: de integratiekring | `amperian-loop` |
| Ampère–Maxwell law | de wet van Ampère-Maxwell |  | `ampere-maxwell-law` |
| displacement current | de verschuivingsstroom |  | `displacement-current` |
| solenoid | de solenoïde | ook: de (lange) spoel | `solenoid` |
| toroid | de toroïde | ook: de ringspoel | `toroid` |
| Helmholtz coil | de Helmholtzspoel | ook: het spoelenpaar van Helmholtz | `helmholtz-coil` |
| velocity selector | het snelheidsfilter |  | `velocity-selector` |
| mass spectrometer | de massaspectrometer |  | `mass-spectrometer` |
| magnetization | de magnetisatie |  | `magnetization` |
| magnetic susceptibility | de magnetische susceptibiliteit |  | `magnetic-susceptibility` |
| diamagnetic | diamagnetisch |  | `diamagnetic` |
| paramagnetic | paramagnetisch |  | `paramagnetic` |
| ferromagnetic | ferromagnetisch |  | `ferromagnetic` |
| hysteresis | de hysterese |  | `hysteresis` |
| magnetic flux | de magnetische flux |  | `magnetic-flux` |
| weber | de weber |  | `weber` |
| electromagnetic induction | de elektromagnetische inductie |  | `electromagnetic-induction` |
| Faraday's law | de inductiewet van Faraday | ook: de wet van Faraday | `faradays-law` |
| Lenz's law | de wet van Lenz |  | `lenzs-law` |
| eddy current | de wervelstroom |  | `eddy-current` |
| generator | de generator | ook: de dynamo | `generator` |
| inductance | de zelfinductie | ? ook: de inductantie, de zelfinductiecoëfficiënt | `inductance` |
| mutual inductance | de wederzijdse inductie |  | `mutual-inductance` |
| henry | de henry |  | `henry` |
| inductor | de spoel |  | `inductor` |
| back emf | de tegen-emk | ? ook: de zelfinductiespanning | `back-emf` |
| transformer | de transformator |  | `transformer` |
| simple harmonic motion | de harmonische trilling | ook: de harmonische beweging | `simple-harmonic-motion` |
| alternating current | de wisselstroom |  | `alternating-current` |
| AC | AC (wisselstroom) | in het Nederlands meestal uitgeschreven: wisselstroom, wisselspanning | `ac` |
| DC | DC (gelijkstroom) | in het Nederlands meestal uitgeschreven: gelijkstroom | `dc` |
| driving frequency | de aandrijffrequentie | ? ook: de frequentie van de aandrijvende kracht | `driving-frequency` |
| resonance | de resonantie |  | `resonance` |
| quality factor | de kwaliteitsfactor | ook: de Q-factor | `quality-factor` |
| phasor | de fasor |  | `phasor` |
| impedance | de impedantie |  | `impedance` |
| capacitive reactance | de capacitieve reactantie |  | `capacitive-reactance` |
| inductive reactance | de inductieve reactantie |  | `inductive-reactance` |
| power factor | de arbeidsfactor | ook: cos φ | `power-factor` |
| rms | de effectieve waarde (rms) | besluit 23 (Claude, eigenaar controleert) | `rms` |
| quarter-wave antenna | de kwartgolfantenne |  | `quarter-wave-antenna` |

### 18.02

| English | Nederlands | Note | id |
|---|---|---|---|
| contour map | de hoogtelijnenkaart | ? ook: de contourkaart | `contour-map` |
| level curve | de niveaulijn | ook: de niveaukromme, de hoogtelijn | `level-curve` |
| graph | de grafiek | netwerk: de graaf | `graph` |
| tangent plane | het raakvlak |  | `tangent-plane` |
| linear approximation | de lineaire benadering |  | `linear-approximation` |
| quadratic approximation | de kwadratische benadering |  | `quadratic-approximation` |
| taylor series | de reeks van Taylor | ook: de reeks van Taylor; Groene Boekje: Taylorreeks | `taylor-series` |
| total differential | de totale differentiaal |  | `total-differential` |
| exact differential | de exacte differentiaal |  | `exact-differential` |
| gradient | de gradiënt |  | `gradient` |
| directional derivative | de richtingsafgeleide |  | `directional-derivative` |
| local minimum | het lokale minimum |  | `local-minimum` |
| local maximum | het lokale maximum |  | `local-maximum` |
| global maximum or minimum | het globale maximum of minimum | ook: het absolute maximum of minimum | `global-extremum` |
| saddle point | het zadelpunt |  | `saddle-point` |
| degenerate | ontaard | besluit 15 (Claude, eigenaar controleert) | `degenerate` |
| second derivative test | de tweede-afgeleidetest | ? ook: het criterium van de tweede afgeleide | `second-derivative-test` |
| least squares | de kleinstekwadratenmethode | ook: de methode van de kleinste kwadraten | `least-squares` |
| best-fit line | de best passende lijn | ook: de regressielijn | `best-fit-line` |
| Moore's law | de wet van Moore |  | `moores-law` |
| dot product | het inproduct | ook: het inwendig product, het scalair product | `dot-product` |
| determinant | de determinant |  | `determinant` |
| triple product | het gemengd product | ? ook: het tripelproduct, het drievoudig product | `triple-product` |
| triple product rule | de cyclische regel | ? geen vaste term; ook: de drievoudige-productregel, de kettingregel van Euler | `triple-product-rule` |
| parallelepiped | het parallellepipedum | ook: het scheve blok | `parallelepiped` |
| coplanar | coplanair | ook: in één vlak | `coplanar` |
| normal vector | de normaalvector |  | `normal-vector` |
| matrix | de matrix |  | `matrix` |
| identity matrix | de eenheidsmatrix | ook: de identiteitsmatrix | `identity-matrix` |
| inverse | de inverse | 1/x: het omgekeerde; per seconde (s⁻¹) | `inverse` |
| minor | de minor |  | `minor` |
| cofactor | de cofactor |  | `cofactor` |
| adjoint matrix | de geadjugeerde matrix | ? ook: de adjunctmatrix | `adjoint-matrix` |
| transpose | de getransponeerde | werkwoord: transponeren | `transpose` |
| trivial solution | de triviale oplossing |  | `trivial-solution` |
| Lorentz transformation | de Lorentztransformatie | ook: de transformatie van Lorentz | `lorentz-transformation` |
| parametric curve | de geparametriseerde kromme | ook: de parameterkromme | `parametric-curve` |
| cusp | de spits | ook: het keerpunt; donkere-materiehalo: de cusp (Engels gebruikt) | `cusp` |
| velocity | de snelheid | besluit 8: velocity "de snelheid" (met teken of richting); speed "de baansnelheid" waar het Engels die twee onderscheidt | `velocity` |
| unit tangent vector | de eenheidsraakvector |  | `unit-tangent-vector` |
| central force | de centrale kracht |  | `central-force` |
| Kepler's second law | de tweede wet van Kepler | ook: de perkenwet | `keplers-second-law` |
| moment of inertia | het traagheidsmoment |  | `moment-of-inertia` |
| double integral | de dubbele integraal | ook: de dubbelintegraal | `double-integral` |
| triple integral | de drievoudige integraal |  | `triple-integral` |
| iterated integral | de herhaalde integraal |  | `iterated-integral` |
| change of variables | de variabelentransformatie | ook: de substitutie, de coördinatentransformatie | `change-of-variables` |
| Jacobian | de jacobiaan | ? ook: de Jacobi-determinant, de functionaaldeterminant | `jacobian` |
| spherical coordinates | de bolcoördinaten |  | `spherical-coordinates` |
| vertically simple | verticaal eenvoudig | ? geen vaste Nederlandse term | `vertically-simple` |
| surface integral | de oppervlakte-integraal |  | `surface-integral` |
| planimeter | de planimeter |  | `planimeter` |
| incentre | het middelpunt van de ingeschreven cirkel |  | `incentre` |
| force field | het krachtveld |  | `force-field` |
| velocity field | het snelheidsveld | differentiaalvergelijking: ook het richtingsveld | `velocity-field` |
| gradient field | het gradiëntveld |  | `gradient-field` |
| potential | de potentiaal | ook: de elektrische potentiaal | `potential` |
| curl | de rotatie | ook: rot; Engels "curl" ook gebruikt | `curl` |
| vorticity | de vorticiteit | ? ook: de wervelsterkte | `vorticity` |
| divergence | de divergentie |  | `divergence` |
| incompressible | onsamendrukbaar | ook: incompressibel | `incompressible` |
| divergence theorem | de divergentiestelling | ook: de stelling van Gauss | `divergence-theorem` |
| Green's theorem | de stelling van Green |  | `greens-theorem` |
| simply connected | enkelvoudig samenhangend |  | `simply-connected` |
| topology | de topologie |  | `topology` |
| torus | de torus |  | `torus` |
| Möbius strip | de Möbiusband | ? ook: de möbiusband (gangbare spelling) | `mobius-strip` |
| non-orientable | niet-oriënteerbaar |  | `non-orientable` |
| diffusion | de diffusie |  | `diffusion` |
| diffusion equation | de diffusievergelijking |  | `diffusion-equation` |
| Laplacian | de laplaciaan | ook: de Laplace-operator | `laplacian` |

### 8.03

| English | Nederlands | Note | id |
|---|---|---|---|
| adiabatic | adiabatisch |  | `adiabatic` |
| commute | commuteren |  | `commute` |
| commutator | de commutator |  | `commutator` |
| envelope | de omhullende |  | `envelope` |
| carrier | de drager | ook: de ladingsdrager; signaal: de draaggolf | `carrier` |
| beats | de zwevingen |  | `beats` |
| group velocity | de groepssnelheid |  | `group-velocity` |
| phase velocity | de fasesnelheid |  | `phase-velocity` |
| dispersion | de dispersie |  | `dispersion` |
| dispersion relation | de dispersierelatie |  | `dispersion-relation` |
| non-dispersive | dispersieloos | ook: niet-dispersief | `non-dispersive` |
| steady state | de stationaire toestand |  | `steady-state` |
| transient | het inschakelverschijnsel | circuits; in 18.03 "het transiënte deel" (Additions of 2026-12-03) | `transient` |
| perfect conductor | de ideale geleider |  | `perfect-conductor` |
| Chladni figures | de figuren van Chladni | ook: de klankfiguren van Chladni | `chladni-figures` |
| circular polarization | de circulaire polarisatie |  | `circular-polarization` |
| elliptical polarization | de elliptische polarisatie |  | `elliptical-polarization` |
| linear polarization | de lineaire polarisatie |  | `linear-polarization` |
| unpolarized light | het ongepolariseerde licht |  | `unpolarized-light` |
| kink | de knik |  | `kink` |
| LIGO | LIGO (Laser Interferometer Gravitational-wave Observatory) | naam blijft Engels | `ligo` |
| normal incidence | de loodrechte inval |  | `normal-incidence` |
| grazing incidence | de scherende inval |  | `grazing-incidence` |
| resolution | het oplossend vermogen | ook: de resolutie | `resolution` |
| retarded time | de vertraagde tijd | ? ook: de geretardeerde tijd | `retarded-time` |
| separation of variables | het scheiden van variabelen | ook: de scheiding van variabelen | `separation-of-variables` |
| standing wave | de staande golf |  | `standing-wave` |
| travelling wave | de lopende golf |  | `travelling-wave` |
| surface mass density | de oppervlaktemassadichtheid | ook: de massa per oppervlakte-eenheid | `surface-mass-density` |
| wave number | het golfgetal |  | `wave-number` |
| amplitude modulation | de amplitudemodulatie |  | `amplitude-modulation` |
| Brewster's angle | de hoek van Brewster | ook: de Brewster-hoek | `brewsters-angle` |
| chiral | chiraal |  | `chiral` |
| closed end | het gesloten uiteinde |  | `closed-end` |
| open end | het open uiteinde |  | `open-end` |
| free end | het vrije uiteinde | ook: het losse uiteinde | `free-end` |
| constructive interference | de constructieve interferentie |  | `constructive-interference` |
| destructive interference | de destructieve interferentie |  | `destructive-interference` |
| coupled oscillators | de gekoppelde oscillatoren | ook: de gekoppelde trillers | `coupled-oscillators` |
| Cramer's rule | de regel van Cramer |  | `cramers-rule` |
| delta function | de deltafunctie | ook: de diracdeltafunctie | `delta-function` |
| electric displacement | de diëlektrische verschuiving | ook: de elektrische verschuiving | `electric-displacement` |
| electromagnetic wave | de elektromagnetische golf |  | `electromagnetic-wave` |
| equation of motion | de bewegingsvergelijking |  | `equation-of-motion` |
| Fourier transform | de Fouriertransformatie | het resultaat: de Fourier-getransformeerde | `fourier-transform` |
| gravitational wave | de zwaartekrachtgolf | ? ook: de gravitatiegolf | `gravitational-wave` |
| uncertainty principle | de onbepaaldheidsrelatie van Heisenberg | besluit 29 | `uncertainty-principle` |
| hidden variable | de verborgen variabele |  | `hidden-variable` |
| Huygens's principle | het principe van Huygens |  | `huygens-principle` |
| longitudinal wave | de longitudinale golf |  | `longitudinal-wave` |
| millisecond pulsar | de millisecondepulsar |  | `millisecond-pulsar` |
| nodal lines | de knooplijnen |  | `nodal-lines` |
| optical fibre | de glasvezel | ook: de optische vezel | `optical-fibre` |
| permeability | de permeabiliteit |  | `permeability` |
| permittivity | de permittiviteit |  | `permittivity` |
| phase difference | het faseverschil |  | `phase-difference` |
| phased radar | de fasegestuurde radar | ? ook: de phased-arrayradar | `phased-radar` |
| photoelectric effect | het foto-elektrisch effect |  | `photoelectric-effect` |
| plane wave | de vlakke golf |  | `plane-wave` |
| Poynting vector | de Poyntingvector | ook: de vector van Poynting | `poynting-vector` |
| principal maximum | het hoofdmaximum |  | `principal-maximum` |
| secondary maxima | de nevenmaxima |  | `secondary-maxima` |
| probability wave | de waarschijnlijkheidsgolf |  | `probability-wave` |
| quark-gluon plasma | het quark-gluonplasma | quark en gluon zijn Engelse woorden die ook in het Nederlands gelden | `quark-gluon-plasma` |
| quarter-wave plate | het kwartgolfplaatje | ook: het λ/4-plaatje | `quarter-wave-plate` |
| wave plate | het golfplaatje | ? ook: het vertragingsplaatje | `wave-plate` |
| fast axis | de snelle as |  | `fast-axis` |
| slow axis | de langzame as |  | `slow-axis` |
| easy axis | de doorlaatrichting | ? ook: de transmissieas | `easy-axis` |
| Schrödinger equation | de vergelijking van Schrödinger | ook: de vergelijking van Schrödinger; gangbare spelling: schrödingervergelijking | `schrodinger-equation` |
| small angle approximation | de kleinehoekbenadering | ? ook: de benadering voor kleine hoeken | `small-angle-approximation` |
| Snell's law | de wet van Snellius | Nederlandse naam (Willebrord Snel van Royen) | `snells-law` |
| stiffness | de stijfheid |  | `stiffness` |
| surface tension | de oppervlaktespanning |  | `surface-tension` |
| time-translation invariance | de tijdtranslatie-invariantie |  | `time-translation-invariance` |
| total internal reflection | de totale reflectie | ook: de totale interne reflectie | `total-internal-reflection` |
| geometrical optics | de geometrische optica | ook: de stralenoptica | `geometrical-optics` |
| wave function | de golffunctie |  | `wave-function` |
| wave packet | het golfpakket |  | `wave-packet` |
| Wilberforce pendulum | de slinger van Wilberforce |  | `wilberforce-pendulum` |
| Rijke tube | de buis van Rijke | Rijke was Nederlander (Leiden) | `rijke-tube` |
| linear | lineair |  | `linear` |

### 18.03

| English | Nederlands | Note | id |
|---|---|---|---|
| stable | stabiel |  | `stable` |
| unstable | instabiel |  | `unstable` |
| semi-stable | semistabiel |  | `semi-stable` |
| asymptotically stable | asymptotisch stabiel |  | `asymptotically-stable` |
| symmetric | symmetrisch |  | `symmetric` |
| orthogonal | orthogonaal | ook: loodrecht | `orthogonal` |
| eigenvalue | de eigenwaarde |  | `eigenvalue` |
| eigenvector | de eigenvector |  | `eigenvector` |
| trace | het spoor |  | `trace` |
| centre | het centrum |  | `centre` |
| complete | volledig |  | `complete` |
| defective | defect | ? ook: niet-diagonaliseerbaar | `defective` |
| decoupling | de ontkoppeling |  | `decoupling` |
| initial condition | de beginvoorwaarde |  | `initial-condition` |
| initial value problem | het beginwaardeprobleem |  | `initial-value-problem` |
| limit cycle | de limietcyclus |  | `limit-cycle` |
| singularity | de singulariteit |  | `singularity` |
| transfer function | de overdrachtsfunctie |  | `transfer-function` |
| amplitude | de amplitude | kwantummechanica: de waarschijnlijkheidsamplitude | `amplitude` |
| autonomous | autonoom |  | `autonomous` |
| direction field | het richtingsveld |  | `direction-field` |
| existence and uniqueness theorem | de existentie- en uniciteitsstelling | ook: de stelling van Picard-Lindelöf | `existence-and-uniqueness-theorem` |
| integral curve | de integraalkromme |  | `integral-curve` |
| Jacobian matrix | de Jacobimatrix | ? ook: de jacobiaan, de functionaalmatrix | `jacobian-matrix` |
| linear combination | de lineaire combinatie |  | `linear-combination` |
| linear operator | de lineaire operator |  | `linear-operator` |
| linearly independent | lineair onafhankelijk |  | `linearly-independent` |
| periodic | periodiek |  | `periodic` |
| periodic table | het periodiek systeem | ook: het periodiek systeem der elementen | `periodic-table` |
| spiral sink | de stabiele spiraal | ? ook: het stabiele focus, de spiraalput | `spiral-sink` |
| spiral source | de instabiele spiraal | ? ook: het instabiele focus, de spiraalbron | `spiral-source` |
| nodal sink | de stabiele knoop | ? ook: de knoopput | `nodal-sink` |
| nodal source | de instabiele knoop | ? ook: de knoopbron | `nodal-source` |
| Wronskian | de wronskiaan | ? ook: de Wronski-determinant | `wronskian` |
| analytic | analytisch |  | `analytic` |
| argument | het argument |  | `argument` |
| modulus | de modulus | ook: de absolute waarde | `modulus` |
| Bernoulli equation | de vergelijking van Bernoulli | niet te verwarren met de wet van Bernoulli (stroming) | `bernoulli-equation` |
| closed trajectory | de gesloten baan |  | `closed-trajectory` |
| complementary solution | de homogene oplossing | ? ook: de complementaire oplossing | `complementary-solution` |
| particular solution | de particuliere oplossing |  | `particular-solution` |
| complex conjugate | de complex geconjugeerde | ? ook: het complex toegevoegde | `complex-conjugate` |
| complexify | complexificeren | ? geen vaste term; ook: complex maken | `complexify` |
| concave | concaaf | besluit 7: vertaal naar betekenis, niet woord voor woord: "concave up" is "convex" (dalvormig), "concave down" is "concaaf" | `concave` |
| convex | convex | besluit 7: vertaal naar betekenis, niet woord voor woord: "concave up" is "convex" (dalvormig), "concave down" is "concaaf" | `convex` |
| constant coefficients | de constante coëfficiënten |  | `constant-coefficients` |
| critically damped | kritisch gedempt |  | `critically-damped` |
| overdamped | overgedempt | ook: overkritisch gedempt | `overdamped` |
| underdamped | ondergedempt | ook: onderkritisch gedempt | `underdamped` |
| undamped | ongedempt |  | `undamped` |
| damping constant | de dempingsconstante |  | `damping-constant` |
| dashpot | de demper | ? ook: de oliedemper, de schokdemper | `dashpot` |
| periodic extension | de periodieke voortzetting |  | `periodic-extension` |
| exponential type | van exponentiële orde | ? ook: exponentieel begrensd | `exponential-type` |
| standard linear form | de lineaire standaardvorm | decided 2026-12-03 | `standard-linear-form` |
| first-order linear equation | de lineaire eersteordevergelijking | ook: de lineaire differentiaalvergelijking van de eerste orde | `first-order-linear-equation` |
| first-order system | het stelsel van eerste orde | ook: het eersteordestelsel | `first-order-system` |
| fundamental matrix | de fundamentaalmatrix | ? ook: de fundamentele matrix | `fundamental-matrix` |
| matrix exponential | de matrixexponentiaal | ? ook: de exponentiële van een matrix | `matrix-exponential` |
| Euler's method | de methode van Euler |  | `eulers-method` |
| Heun's method | de methode van Heun |  | `heuns-method` |
| Runge–Kutta method | de methode van Runge en Kutta | ook: de methode van Runge-Kutta | `runge-kutta-method` |
| identically zero | identiek nul |  | `identically-zero` |
| isocline | de isocline | ? ook: de isokline | `isocline` |
| line element | het lijnelement |  | `line-element` |
| logistic equation | de logistische vergelijking |  | `logistic-equation` |
| lumped constant | de samengenomen constante | ? geen vaste term | `lumped-constant` |
| natural frequency | de eigenfrequentie |  | `natural-frequency` |
| Newton's law of cooling | de afkoelingswet van Newton |  | `newtons-law-of-cooling` |
| normalised solutions | de genormeerde oplossingen |  | `normalized-solutions` |
| phase lag | de faseachterstand | ook: de faseverschuiving | `phase-lag` |
| polynomial operator | de polynoomoperator | ? | `polynomial-operator` |
| exponential input theorem | de stelling van de exponentiële invoer | ? MIT-term, geen Nederlandse standaardterm | `exponential-input-theorem` |
| practical resonance | de praktische resonantie | ? geen vaste term; ook: de resonantiefrequentie bij demping | `practical-resonance` |
| pseudo-frequency | de pseudofrequentie | ook: de quasifrequentie | `pseudo-frequency` |
| unit step function | de eenheidsstapfunctie | ook: de stapfunctie, de Heaviside-functie | `unit-step-function` |
| unit box | de eenheidsblokfunctie | ? ook: de rechthoekpuls | `unit-box` |
| Volterra's principle | het principe van Volterra |  | `volterras-principle` |
| weight function | de gewichtsfunctie | ? ook: de impulsresponsie | `weight-function` |
| Laplace transform | de Laplacetransformatie | ook: de Laplace-getransformeerde (het resultaat) | `laplace-transform` |
| integrating factor | de integrerende factor |  | `integrating-factor` |
| ODE | GDV (gewone differentiaalvergelijking) | besluit 23 (Claude, eigenaar controleert) | `ode` |
| separable | separabel | ook: met scheidbare variabelen | `separable` |
| variation of parameters | de variatie van constanten |  | `variation-of-parameters` |
| characteristic equation | de karakteristieke vergelijking |  | `characteristic-equation` |
| RC circuit | de RC-kring | ook: de RC-schakeling | `rc-circuit` |
| LC circuit | de LC-kring | ook: de LC-schakeling | `lc-circuit` |
| RLC circuit | de RLC-kring | ook: de RLC-schakeling | `rlc-circuit` |

### 8.033

| English | Nederlands | Note | id |
|---|---|---|---|
| timelike | tijdachtig | besluit 14 (Claude, eigenaar controleert) | `timelike` |
| spacelike | ruimteachtig |  | `spacelike` |
| null | lichtachtig | besluit 14 (Claude, eigenaar controleert) | `null` |
| event | de gebeurtenis |  | `event` |
| invariant | invariant |  | `invariant` |
| Doppler effect | het Dopplereffect | ? gangbare spelling: dopplereffect | `doppler-effect` |
| transverse Doppler effect | het transversale Dopplereffect |  | `transverse-doppler-effect` |
| aberration | de aberratie |  | `aberration` |
| Friedmann equation | de vergelijking van Friedmann | ook: de Friedmann-vergelijking | `friedmann-equation` |
| second Friedmann equation | de tweede vergelijking van Friedmann |  | `second-friedmann-equation` |
| Galilean transformation | de Galileitransformatie | ook: de transformatie van Galilei | `galilean-transformation` |
| Galilean invariance | de Galilei-invariantie |  | `galilean-invariance` |
| inflation | de inflatie |  | `inflation` |
| interval | het interval |  | `interval` |
| spacetime interval | het ruimtetijdinterval |  | `spacetime-interval` |
| kinetic energy | de kinetische energie |  | `kinetic-energy` |
| Lorentz–FitzGerald contraction | de contractie van Lorentz en FitzGerald | ook: de contractie van Lorentz en FitzGerald | `lorentz-fitzgerald-contraction` |
| length contraction | de lengtecontractie |  | `length-contraction` |
| proper distance | de eigenafstand | besluit 13 (Claude, eigenaar controleert) | `proper-distance` |
| rapidity | de rapiditeit |  | `rapidity` |
| strong equivalence principle | het sterke equivalentieprincipe |  | `strong-equivalence-principle` |
| weak equivalence principle | het zwakke equivalentieprincipe |  | `weak-equivalence-principle` |
| wavelength | de golflengte |  | `wavelength` |
| 4-potential | de vierpotentiaal | ook: de 4-potentiaal | `four-potential` |
| current 4-vector | de stroom-4-vector | as on the 8.033 pages; ook: de 4-stroom | `four-current` |
| Lorentz matrix | de Lorentzmatrix |  | `lorentz-matrix` |
| boost | de boost | ? Engels gebruikt; ook: de Lorentz-boost | `boost` |
| aether drag | het meeslepen van de ether | ? ook: de ethermeesleping | `aether-drag` |
| emission theory | de emissietheorie |  | `emission-theory` |
| antimatter | de antimaterie |  | `antimatter` |
| annihilation | de annihilatie |  | `annihilation` |
| Compton scattering | de Comptonverstrooiing |  | `compton-scattering` |
| Coulomb's law | de wet van Coulomb |  | `coulombs-law` |
| Lorentz force law | de wet van de Lorentzkracht | ? ook: de formule voor de Lorentz-kracht | `lorentz-force-law` |
| fine tuning | de fijnafstemming | ? Engels "fine-tuning" ook gebruikt | `fine-tuning` |
| fission | de splijting | ook: de kernsplijting | `fission` |
| fusion | de fusie | ook: de kernfusie; smelten: het smelten | `fusion` |
| gamma-ray burst | de gammaflits |  | `gamma-ray-burst` |
| interferometer | de interferometer |  | `interferometer` |
| Olbers' paradox | de paradox van Olbers |  | `olbers-paradox` |
| rest energy | de rustenergie |  | `rest-energy` |
| binding energy | de bindingsenergie |  | `binding-energy` |
| spectral line | de spectraallijn |  | `spectral-line` |
| Einstein field equations | de veldvergelijkingen van Einstein |  | `einstein-field-equations` |
| Hulse–Taylor pulsar | de pulsar van Hulse en Taylor | ook: de Hulse-Taylor-pulsar | `hulse-taylor-pulsar` |
| proton–proton chain | de proton-protonketen | ook: de pp-keten | `proton-proton-chain` |
| velocity addition | de optelling van snelheden | ook: de snelheidsoptelling | `velocity-addition` |
| work-energy theorem | de wet van arbeid en energie | ook: de wet van arbeid en kinetische energie | `work-energy-theorem` |
| special relativity | de speciale relativiteitstheorie |  | `special-relativity` |
| general relativity | de algemene relativiteitstheorie |  | `general-relativity` |
| light cone | de lichtkegel |  | `light-cone` |
| world line | de wereldlijn |  | `world-line` |
| twin paradox | de tweelingparadox |  | `twin-paradox` |
| Lorentz factor | de Lorentzfactor | ook: de gammafactor | `lorentz-factor` |
| muon | het muon |  | `muon` |
| perihelion | het perihelium |  | `perihelion` |
| Big Bang | de oerknal | besluit 17 (eigenaar) | `big-bang` |
| gauge freedom | de ijkvrijheid |  | `gauge-freedom` |
| proper length | de eigenlengte | ook: de rustlengte | `proper-length` |
| Michelson–Morley experiment | het experiment van Michelson en Morley | ook: het Michelson-Morley-experiment | `michelson-morley-experiment` |

### 18.06

| English | Nederlands | Note | id |
|---|---|---|---|
| unitary | unitair |  | `unitary` |
| basis | de basis |  | `basis` |
| spectrum | het spectrum |  | `spectrum` |
| antisymmetric | antisymmetrisch |  | `antisymmetric` |
| column space | de kolomruimte |  | `column-space` |
| orthonormal | orthonormaal |  | `orthonormal` |
| dimension | de dimensie |  | `dimension` |
| ellipse | de ellips |  | `ellipse` |
| ellipsoid | de ellipsoïde |  | `ellipsoid` |
| hyperbola | de hyperbool |  | `hyperbola` |
| invertible | inverteerbaar |  | `invertible` |
| non-singular | niet-singulier | ook: regulier | `non-singular` |
| singular | singulier |  | `singular` |
| nullspace | de nulruimte | ook: de kern | `nullspace` |
| pivot | het pivotelement | ? ook: de pivot, het spilelement | `pivot` |
| pivot column | de pivotkolom | ? | `pivot-column` |
| pivot variable | de pivotvariabele | ? ook: de basisvariabele, de gebonden variabele | `pivot-variable` |
| free variable | de vrije variabele |  | `free-variable` |
| free column | de vrije kolom |  | `free-column` |
| row space | de rijruimte |  | `row-space` |
| left nullspace | de linkernulruimte |  | `left-nullspace` |
| four fundamental subspaces | de vier fundamentele deelruimten |  | `four-fundamental-subspaces` |
| similar | gelijkvormig | besluit 19: "het kritieke punt"; in de analyse (f′ = 0) "het stationaire punt" | `similar` |
| augmented matrix | de aangevulde matrix | ? ook: de uitgebreide matrix | `augmented-matrix` |
| edge | de kant | ? ook: de tak (netwerken), de lijn, de boog | `edge` |
| elimination | de eliminatie | ook: het vegen (Gauss-eliminatie) | `elimination` |
| row exchange | de rijverwisseling |  | `row-exchange` |
| Ohm's law | de wet van Ohm |  | `ohms-law` |
| permutation | de permutatie |  | `permutation` |
| permutation matrix | de permutatiematrix |  | `permutation-matrix` |
| principal axis theorem | de hoofdassenstelling |  | `principal-axis-theorem` |
| spectral theorem | de spectraalstelling |  | `spectral-theorem` |
| projection | de projectie |  | `projection` |
| projection matrix | de projectiematrix |  | `projection-matrix` |
| rank | de rang |  | `rank` |
| full rank | van volle rang |  | `full-rank` |
| rank one | van rang één |  | `rank-one` |
| span | het opspansel | besluit 19: "het kritieke punt"; in de analyse (f′ = 0) "het stationaire punt" | `span` |
| special solution | de speciale oplossing | ? Strang-term, geen vaste Nederlandse term | `special-solution` |
| stability | de stabiliteit |  | `stability` |
| subspace | de deelruimte | ook: de lineaire deelruimte | `subspace` |
| union | de vereniging |  | `union` |
| intersection | de doorsnede | lijnen: het snijpunt | `intersection` |
| triangular matrix | de driehoeksmatrix |  | `triangular-matrix` |
| algebraic multiplicity | de algebraïsche multipliciteit |  | `algebraic-multiplicity` |
| geometric multiplicity | de meetkundige multipliciteit |  | `geometric-multiplicity` |
| associative law | de associatieve eigenschap | ook: de associativiteit | `associative-law` |
| change of basis | de basistransformatie | ook: de basisverandering | `change-of-basis` |
| coefficient matrix | de coëfficiëntenmatrix |  | `coefficient-matrix` |
| row picture | het rijbeeld | ? Strang-term, geen vaste Nederlandse term | `row-picture` |
| column picture | het kolombeeld | ? Strang-term, geen vaste Nederlandse term | `column-picture` |
| independence | de onafhankelijkheid |  | `independence` |
| linear independence | de lineaire onafhankelijkheid |  | `linear-independence` |
| diagonalise | diagonaliseren |  | `diagonalise` |
| diagonal | de diagonaal | ook: de hoofddiagonaal | `diagonal` |
| echelon form | de trapvorm | ook: de rijtrapvorm | `echelon-form` |
| elimination matrix | de eliminatiematrix |  | `elimination-matrix` |
| empty set | de lege verzameling |  | `empty-set` |
| Euler's formula | de formule van Euler |  | `eulers-formula` |
| factorization | de factorisatie | ook: de ontbinding (in factoren) | `factorization` |
| fast Fourier transform | de snelle Fouriertransformatie |  | `fast-fourier-transform` |
| FFT | FFT (snelle Fourier-transformatie) |  | `fft` |
| Fourier matrix | de Fouriermatrix |  | `fourier-matrix` |
| Fourier series | de reeks van Fourier | ook: de reeks van Fourier; Groene Boekje: Fourierreeks | `fourier-series` |
| Gauss–Jordan | de eliminatie van Gauss en Jordan | ook: de methode van Gauss-Jordan | `gauss-jordan` |
| grounded | geaard |  | `grounded` |
| Hadamard matrix | de Hadamardmatrix |  | `hadamard-matrix` |
| incidence matrix | de incidentiematrix |  | `incidence-matrix` |
| Jordan block | het Jordanblok |  | `jordan-block` |
| Jordan form | de Jordannormaalvorm | ook: de normaalvorm van Jordan | `jordan-form` |
| Kirchhoff's current law | de stroomwet van Kirchhoff | ook: de eerste wet van Kirchhoff, de knooppuntsregel | `kirchhoffs-current-law` |
| linear combination | de lineaire combinatie |  | `linear-combination` |
| linear regression | de lineaire regressie |  | `linear-regression` |
| least squares | de kleinstekwadratenmethode | ook: de methode van de kleinste kwadraten | `least-squares` |
| normal equations | de normaalvergelijkingen |  | `normal-equations` |
| loop | de lus | ook: de kring, de cykel | `loop` |
| tree | de boom |  | `tree` |
| sparse | ijl | ? ook: dunbezet; Engels "sparse" vaak gebruikt | `sparse` |
| lossless | verliesvrij |  | `lossless` |
| lossy | met verlies | ? ook: Engels "lossy" | `lossy` |
| Markov matrix | de Markovmatrix | ook: de stochastische matrix | `markov-matrix` |
| orthogonal matrix | de orthogonale matrix |  | `orthogonal-matrix` |
| Gram–Schmidt | de methode van Gram-Schmidt | ook: het orthogonalisatieproces van Gram-Schmidt | `gram-schmidt` |
| outlier | de uitschieter |  | `outlier` |
| positive definite | positief definiet |  | `positive-definite` |
| positive semidefinite | positief semidefiniet |  | `positive-semidefinite` |
| pseudoinverse | de pseudo-inverse |  | `pseudoinverse` |
| quadratic form | de kwadratische vorm |  | `quadratic-form` |
| recursion | de recursie |  | `recursion` |
| singular value decomposition | de singulierewaardenontbinding | ? spelling ook: singuliere-waardenontbinding; afkorting SVD wordt ook gebruikt | `singular-value-decomposition` |
| SVD | SVD (singulierewaardenontbinding) |  | `svd` |
| singular value | de singuliere waarde |  | `singular-value` |
| left / right singular vector | de linker / rechter singuliere vector | as linkernulruimte, linkerinverse (symbol review 18.06, 2026-12-05) | `singular-vector` |
| standard basis | de standaardbasis |  | `standard-basis` |
| thresholding | het afkappen | ? ook: het drempelen | `thresholding` |
| vector space | de vectorruimte |  | `vector-space` |
| wavelet | de wavelet | Huygens: het (elementaire) golfje; ? ook: het golfje | `wavelet` |
| zero vector | de nulvector |  | `zero-vector` |
| back substitution | de terugsubstitutie |  | `back-substitution` |
| LU | LU (LU-ontbinding) |  | `lu` |
| small world | het kleinewereldnetwerk | ? ook: Engels "small world" | `small-world` |
| real part | het reële deel |  | `real-part` |
| primitive | primitief | een primitieve eenheidswortel | `primitive` |
| group | de groep |  | `group` |
| major axis | de lange as | ? ook: de grote as, de hoofdas | `major-axis` |
| minor axis | de korte as | ? ook: de kleine as | `minor-axis` |

### 8.04

| English | Nederlands | Note | id |
|---|---|---|---|
| ground state | de grondtoestand |  | `ground-state` |
| excited state | de aangeslagen toestand |  | `excited-state` |
| Hermitian | hermitisch |  | `hermitian` |
| Hermitian conjugate | de hermitisch geconjugeerde | ? ook: de hermitisch toegevoegde | `hermitian-conjugate` |
| expectation value | de verwachtingswaarde |  | `expectation-value` |
| variance | de variantie |  | `variance` |
| standard deviation | de standaardafwijking | ook: de standaarddeviatie | `standard-deviation` |
| uncertainty | de onzekerheid | ? ook: de onbepaaldheid | `uncertainty` |
| spherical harmonics | de bolfuncties | ? ook: de sferische harmonischen | `spherical-harmonics` |
| Legendre polynomials | de Legendrepolynomen | ook: de polynomen van Legendre | `legendre-polynomials` |
| associated Legendre functions | de geassocieerde Legendrefuncties |  | `associated-legendre-functions` |
| Legendre's equation | de vergelijking van Legendre |  | `legendres-equation` |
| Hermite polynomials | de Hermitepolynomen | ook: de polynomen van Hermite | `hermite-polynomials` |
| central potential | de centrale potentiaal |  | `central-potential` |
| effective potential | de effectieve potentiaal |  | `effective-potential` |
| radial equation | de radiale vergelijking |  | `radial-equation` |
| reduced mass | de gereduceerde massa |  | `reduced-mass` |
| phase shift | de faseverschuiving |  | `phase-shift` |
| scattering amplitude | de verstrooiingsamplitude |  | `scattering-amplitude` |
| stationary phase | de stationaire fase |  | `stationary-phase` |
| stationary state | de stationaire toestand |  | `stationary-state` |
| time-independent Schrödinger equation | de tijdonafhankelijke vergelijking van Schrödinger | ? ook: tijdsonafhankelijke | `time-independent-schrodinger-equation` |
| probability density | de kansdichtheid | ook: de waarschijnlijkheidsdichtheid | `probability-density` |
| probability current | de kansstroom | ook: de waarschijnlijkheidsstroom(dichtheid) | `probability-current` |
| normalizable | normeerbaar |  | `normalizable` |
| conservation of probability | het behoud van waarschijnlijkheid | ook: het kansbehoud | `conservation-of-probability` |
| creation operator | de creatieoperator |  | `creation-operator` |
| number operator | de aantaloperator | ? ook: de getaloperator | `number-operator` |
| Pauli matrices | de Paulimatrices | ook: de spinmatrices van Pauli | `pauli-matrices` |
| momentum operator | de impulsoperator |  | `momentum-operator` |
| position operator | de plaatsoperator |  | `position-operator` |
| Hamiltonian | de hamiltoniaan | ? ook: de Hamilton-operator, de hamiltonfunctie (klassiek) | `hamiltonian` |
| eigenstate | de eigentoestand |  | `eigenstate` |
| eigenfunction | de eigenfunctie |  | `eigenfunction` |
| quantum number | het quantumgetal |  | `quantum-number` |
| principal quantum number | het hoofdquantumgetal |  | `principal-quantum-number` |
| Bohr radius | de Bohrstraal | ook: de straal van Bohr | `bohr-radius` |
| fine-structure constant | de fijnstructuurconstante |  | `fine-structure-constant` |
| Compton wavelength | de Comptongolflengte |  | `compton-wavelength` |
| classical electron radius | de klassieke elektronstraal |  | `classical-electron-radius` |
| Thomson scattering | de Thomsonverstrooiing |  | `thomson-scattering` |
| work function | de uittree-energie | ook: de uittreearbeid | `work-function` |
| threshold frequency | de grensfrequentie | ook: de drempelfrequentie | `threshold-frequency` |
| Planck's constant | de constante van Planck |  | `plancks-constant` |
| de Broglie relations | de betrekkingen van De Broglie | ook: de De Broglie-relaties | `de-broglie-relations` |
| de Broglie wavelength | de golflengte van De Broglie | besluit 30 | `de-broglie-wavelength` |
| matter wave | de materiegolf |  | `matter-wave` |
| entanglement | de verstrengeling |  | `entanglement` |
| collapse of the wavefunction | de ineenstorting van de golffunctie | ? ook: de collaps van de golffunctie | `collapse-of-the-wavefunction` |
| measurement postulate | het meetpostulaat |  | `measurement-postulate` |
| interaction-free measurement | de interactievrije meting |  | `interaction-free-measurement` |
| beam splitter | de bundelsplitser |  | `beam-splitter` |
| Mach–Zehnder interferometer | de interferometer van Mach en Zehnder |  | `mach-zehnder-interferometer` |
| Breit–Wigner distribution | de verdeling van Breit en Wigner |  | `breit-wigner-distribution` |
| Levinson's theorem | de stelling van Levinson |  | `levinsons-theorem` |
| resonant transmission | de resonante transmissie |  | `resonant-transmission` |
| width at half maximum | de halfwaardebreedte | ook: FWHM | `width-at-half-maximum` |
| bound state | de gebonden toestand |  | `bound-state` |
| scattering state | de verstrooiingstoestand |  | `scattering-state` |
| transmission coefficient | de transmissiecoëfficiënt |  | `transmission-coefficient` |
| reflection coefficient | de reflectiecoëfficiënt |  | `reflection-coefficient` |
| classically forbidden | klassiek verboden |  | `classically-forbidden` |
| classically allowed | klassiek toegestaan |  | `classically-allowed` |
| semiclassical approximation | de semiklassieke benadering |  | `semiclassical-approximation` |
| correspondence principle | het correspondentieprincipe |  | `correspondence-principle` |
| node theorem | de knopenstelling | ? geen vaste term; ook: de stelling over het aantal knopen | `node-theorem` |
| shooting method | de schietmethode |  | `shooting-method` |
| square well | de rechthoekige put | ? ook: de vierkante put, de rechthoekige potentiaalput | `square-well` |
| degeneracy | de ontaarding | ? ook: de degeneratie, de ontaardingsgraad | `degeneracy` |
| parity | de pariteit |  | `parity` |
| Casimir operator | de Casimiroperator |  | `casimir-operator` |
| Parseval's theorem | de stelling van Parseval |  | `parsevals-theorem` |
| momentum space | de impulsruimte |  | `momentum-space` |
| Gaussian | de Gaussische functie | ook: de Gaussfunctie | `gaussian` |
| Gaussian units | de Gausseenheden | ook: het Gauss-stelsel, het cgs-stelsel | `gaussian-units` |
| polarizer | het polarisatiefilter | ook: de polarisator | `polarizer` |
| photon | het foton |  | `photon` |
| regulator | de regulator | ? ook: de regularisatie | `regulator` |
| complete | volledig |  | `complete` |

### 8.044

| English | Nederlands | Note | id |
|---|---|---|---|
| entropy | de entropie |  | `entropy` |
| heat | de warmte |  | `heat` |
| boson | het boson |  | `boson` |
| fermion | het fermion |  | `fermion` |
| indistinguishable | ononderscheidbaar |  | `indistinguishable` |
| occupation number | het bezettingsgetal |  | `occupation-number` |
| equation of state | de toestandsvergelijking |  | `equation-of-state` |
| ensemble | het ensemble |  | `ensemble` |
| microcanonical ensemble | het microkanonieke ensemble |  | `microcanonical-ensemble` |
| canonical ensemble | het kanonieke ensemble |  | `canonical-ensemble` |
| grand canonical ensemble | het grootkanonieke ensemble |  | `grand-canonical-ensemble` |
| density of states | de toestandsdichtheid |  | `density-of-states` |
| density of modes | de modedichtheid | ? ook: de dichtheid van modi | `density-of-modes` |
| equilibrium | het evenwicht |  | `equilibrium` |
| extensive | extensief |  | `extensive` |
| intensive | intensief |  | `intensive` |
| Fermi energy | de Fermi-energie |  | `fermi-energy` |
| Fermi sea | de Fermizee |  | `fermi-sea` |
| Fermi surface | het Fermi-oppervlak |  | `fermi-surface` |
| Fermi wave vector | de Fermigolfvector |  | `fermi-wave-vector` |
| phonon | het fonon |  | `phonon` |
| correlation function | de correlatiefunctie |  | `correlation-function` |
| correlation coefficient | de correlatiecoëfficiënt |  | `correlation-coefficient` |
| correlation time | de correlatietijd |  | `correlation-time` |
| critical opalescence | de kritische opalescentie |  | `critical-opalescence` |
| Curie's law | de wet van Curie |  | `curies-law` |
| energy gap | de energiekloof | ? ook: de energiespleet, de bandafstand (bij vaste stoffen), Engels "gap" vaak gebruikt | `energy-gap` |
| partition function | de toestandssom | besluit 10 (Claude, eigenaar controleert) | `partition-function` |
| grand partition function | de grootkanonieke toestandssom | ? ook: de grootkanonieke partitiefunctie | `grand-partition-function` |
| Boltzmann factor | de Boltzmannfactor |  | `boltzmann-factor` |
| random variable | de stochastische variabele | ? ook: de stochast, de toevalsvariabele | `random-variable` |
| cumulative distribution | de cumulatieve verdeling | ook: de verdelingsfunctie | `cumulative-distribution` |
| conditional density | de voorwaardelijke kansdichtheid |  | `conditional-density` |
| Bayes' theorem | de stelling van Bayes | ook: de regel van Bayes | `bayes-theorem` |
| statistically independent | statistisch onafhankelijk |  | `statistically-independent` |
| convolution | de convolutie |  | `convolution` |
| central limit theorem | de centrale limietstelling |  | `central-limit-theorem` |
| Lorentzian | de Lorentzverdeling | as on the pages; ook: de Cauchyverdeling | `lorentzian` |
| Johnson noise | de Johnsonruis | ook: thermische ruis | `johnson-noise` |
| shot noise | de hagelruis | ? ook: "shot noise" (Engels, vaak gebruikt) | `shot-noise` |
| random process | het stochastische proces |  | `random-process` |
| state function | de toestandsfunctie |  | `state-function` |
| white dwarf | de witte dwerg |  | `white-dwarf` |
| neutron star | de neutronenster |  | `neutron-star` |
| degeneracy pressure | de ontaardingsdruk |  | `degeneracy-pressure` |
| Chandrasekhar limit | de limiet van Chandrasekhar | ? ook: de limiet van Chandrasekhar | `chandrasekhar-limit` |
| Sackur–Tetrode formula | de formule van Sackur en Tetrode | ? ook: de Sackur-Tetrode-vergelijking | `sackur-tetrode-formula` |
| thermal de Broglie wavelength | de thermische De Broglie-golflengte |  | `thermal-de-broglie-wavelength` |
| quasi-static | quasistatisch |  | `quasi-static` |
| isotherm | de isotherm |  | `isotherm` |
| adiabat | de adiabaat |  | `adiabat` |
| diathermic | diatherm | (warmtedoorlatend) | `diathermic` |
| zeroth law | de nulde hoofdwet |  | `zeroth-law-of-thermodynamics` |
| first law of thermodynamics | de eerste hoofdwet van de thermodynamica |  | `first-law-of-thermodynamics` |
| second law of thermodynamics | de tweede hoofdwet van de thermodynamica |  | `second-law-of-thermodynamics` |
| third law of thermodynamics | de derde hoofdwet van de thermodynamica |  | `third-law-of-thermodynamics` |
| internal energy | de inwendige energie | ook: interne energie | `internal-energy` |
| heat capacity | de warmtecapaciteit |  | `heat-capacity` |
| response function | de responsfunctie |  | `response-function` |
| heat engine | de warmtemachine | ? ook: de warmtekrachtmachine | `heat-engine` |
| Carnot cycle | de Carnotkringloop | ? ook: het Carnot-proces, de Carnot-cyclus | `carnot-cycle` |
| thermodynamic potential | de thermodynamische potentiaal |  | `thermodynamic-potential` |
| Helmholtz free energy | de vrije energie van Helmholtz | ook: de Helmholtz-vrije energie | `helmholtz-free-energy` |
| Gibbs free energy | de vrije enthalpie van Gibbs | ook: de vrije energie van Gibbs, de Gibbsfunctie | `gibbs-free-energy` |
| enthalpy | de enthalpie |  | `enthalpy` |
| natural variables | de natuurlijke variabelen |  | `natural-variables` |
| Maxwell relations | de relaties van Maxwell | ook: de Maxwell-relaties | `maxwell-relations` |
| chemical potential | de chemische potentiaal |  | `chemical-potential` |
| grand potential | de grootkanonieke potentiaal | ? ook: de grote potentiaal | `grand-potential` |
| Bose–Einstein condensation | de condensatie van Bose en Einstein | besluit 2 (2026-12-01, follows the additions) | `bose-einstein-condensation` |
| critical temperature | de kritische temperatuur | ook: de kritieke temperatuur | `critical-temperature` |
| superfluid | de supervloeistof | bijvoeglijk: superfluïde | `superfluid` |
| superconductivity | de supergeleiding |  | `superconductivity` |
| evaporative cooling | de verdampingskoeling |  | `evaporative-cooling` |
| Pauli principle | het uitsluitingsprincipe van Pauli | ook: het Pauli-principe | `pauli-principle` |
| Brillouin function | de Brillouinfunctie |  | `brillouin-function` |
| Pauli paramagnetism | het Pauliparamagnetisme |  | `pauli-paramagnetism` |
| rotational temperature | de rotatietemperatuur |  | `rotational-temperature` |
| black body | het zwarte lichaam |  | `black-body` |
| Kirchhoff's law | de stralingswet van Kirchhoff |  | `kirchhoffs-law` |
| absorptivity | het absorptievermogen | ook: de absorptiecoëfficiënt | `absorptivity` |
| emissive power | het emissievermogen |  | `emissive-power` |
| Stefan–Boltzmann law | de wet van Stefan en Boltzmann | ook: de wet van Stefan-Boltzmann | `stefan-boltzmann-law` |
| quasiparticle | het quasideeltje |  | `quasiparticle` |
| elementary excitation | de elementaire excitatie |  | `elementary-excitation` |
| collective mode | de collectieve mode | ? ook: de collectieve trillingswijze | `collective-mode` |
| semiconductor | de halfgeleider |  | `semiconductor` |
| macroscopic | macroscopisch |  | `macroscopic` |
| microscopic | microscopisch |  | `microscopic` |
| statistical mechanics | de statistische mechanica | ook: de statistische fysica | `statistical-mechanics` |
| thermodynamics | de thermodynamica |  | `thermodynamics` |
| heat bath | het warmtebad | ook: het warmtereservoir | `heat-bath` |
| postulate of equal a priori probabilities | het postulaat van gelijke a-priorikansen | ? ook: het postulaat van gelijke a-priori-waarschijnlijkheid | `postulate-of-equal-a-priori-probabilities` |

### 8.05

| English | Nederlands | Note | id |
|---|---|---|---|
| 21 cm line | de 21 cm-lijn |  | `twenty-one-cm-line` |
| anti-Hermitian | anti-hermitisch |  | `anti-hermitian` |
| anticommutator | de anticommutator |  | `anticommutator` |
| anticommute | anticommuteren |  | `anticommute` |
| Bell basis | de Bellbasis |  | `bell-basis` |
| Bell's inequality | de ongelijkheid van Bell |  | `bells-inequality` |
| block diagonal | blokdiagonaal |  | `block-diagonal` |
| Bogoliubov transformation | de Bogoliubovtransformatie | ? spelling ook: Bogoliubov-transformatie (Engelse transcriptie, vaak gebruikt) | `bogoliubov-transformation` |
| Bohr magneton | het magneton van Bohr | ook: het Bohr-magneton | `bohr-magneton` |
| bra | de bra | Engels woord, ook in het Nederlands gebruikt | `bra` |
| brachistochrone | de brachistochroon |  | `brachistochrone` |
| calculus of variations | de variatierekening |  | `calculus-of-variations` |
| Casimir energy | de Casimirenergie |  | `casimir-energy` |
| centrifugal barrier | de centrifugaalbarrière |  | `centrifugal-barrier` |
| characteristic polynomial | de karakteristieke veelterm | ook: het karakteristiek polynoom | `characteristic-polynomial` |
| Clebsch–Gordan coefficients | de coëfficiënten van Clebsch en Gordan |  | `clebsch-gordan-coefficients` |
| coherent state | de coherente toestand |  | `coherent-state` |
| completeness relation | de volledigheidsrelatie |  | `completeness-relation` |
| coupled basis | de gekoppelde basis |  | `coupled-basis` |
| Dirac notation | de Diracnotatie | ook: de bra-ketnotatie | `dirac-notation` |
| direct sum | de directe som |  | `direct-sum` |
| dual space | de duale ruimte |  | `dual-space` |
| eccentricity | de excentriciteit |  | `eccentricity` |
| eigenspace | de eigenruimte |  | `eigenspace` |
| energy eigenstate | de energie-eigentoestand |  | `energy-eigenstate` |
| fine structure | de fijnstructuur |  | `fine-structure` |
| finite-dimensional | eindigdimensionaal |  | `finite-dimensional` |
| functional | de functionaal |  | `functional` |
| g-factor | de g-factor |  | `g-factor` |
| Heisenberg operator | de Heisenbergoperator |  | `heisenberg-operator` |
| Heisenberg picture | het Heisenbergbeeld |  | `heisenberg-picture` |
| hidden symmetry | de verborgen symmetrie |  | `hidden-symmetry` |
| Hilbert space | de Hilbertruimte | ? ook: de Hilbert-ruimte (koppelteken) | `hilbert-space` |
| hyperfine structure | de hyperfijnstructuur |  | `hyperfine-structure` |
| identity operator | de identiteitsoperator | ook: de eenheidsoperator | `identity-operator` |
| if and only if | dan en slechts dan als |  | `if-and-only-if` |
| infinite spherical well | de oneindig diepe bolvormige put | ? ook: de oneindige sferische potentiaalput | `infinite-spherical-well` |
| infinite-dimensional | oneindigdimensionaal |  | `infinite-dimensional` |
| injective | injectief |  | `injective` |
| inner product | het inproduct | ook: het inwendig product | `inner-product` |
| invariant subspace | de invariante deelruimte |  | `invariant-subspace` |
| ket | de ket | Engels woord, ook in het Nederlands gebruikt | `ket` |
| Larmor frequency | de Larmorfrequentie |  | `larmor-frequency` |
| left inverse | de linkerinverse |  | `left-inverse` |
| linear functional | de lineaire functionaal |  | `linear-functional` |
| local realism | het lokaal realisme |  | `local-realism` |
| locality | de lokaliteit |  | `locality` |
| magnetic moment | het magnetisch moment |  | `magnetic-moment` |
| maser | de maser | afkorting blijft; voluit Engels (microwave amplification by stimulated emission of radiation) | `maser` |
| momentum representation | de impulsrepresentatie |  | `momentum-representation` |
| multiplet | het multiplet |  | `multiplet` |
| non-denumerable | overaftelbaar |  | `non-denumerable` |
| norm | de norm |  | `norm` |
| normal | normaal |  | `normal` |
| nuclear magnetic resonance | de kernspinresonantie | ook: NMR | `nuclear-magnetic-resonance` |
| observable | de observabele | ? ook: de waarneembare grootheid | `observable` |
| Poisson distribution | de Poissonverdeling |  | `poisson-distribution` |
| polarisation identity | de polarisatie-identiteit |  | `polarisation-identity` |
| position representation | de plaatsrepresentatie |  | `position-representation` |
| position state | de plaatstoestand | ? ook: de positie-eigentoestand | `position-state` |
| precession | de precessie |  | `precession` |
| projector | de projector | ook: de projectieoperator | `projector` |
| quantum teleportation | de quantumteleportatie | ? spelling ook: kwantumteleportatie (zie "quantum" vs "kwantum", geldt voor alle samenstellingen) | `quantum-teleportation` |
| qubit | de qubit | Engels woord, ook in het Nederlands gebruikt | `qubit` |
| realism | het realisme |  | `realism` |
| right inverse | de rechterinverse |  | `right-inverse` |
| Runge–Lenz vector | de Runge-Lenzvector | ? ook: de vector van Runge en Lenz | `runge-lenz-vector` |
| Schrödinger picture | het Schrödingerbeeld |  | `schrodinger-picture` |
| Schwarz inequality | de ongelijkheid van Cauchy-Schwarz | ? ook: de ongelijkheid van Schwarz (zoals in het Engels) | `schwarz-inequality` |
| singlet | het singlet | ook: de singlettoestand | `singlet` |
| spherical Bessel function | de sferische Besselfunctie |  | `spherical-bessel-function` |
| spin-½ | spin ½ | with a hyphen in compounds: spin-½-deeltje | `spin-half` |
| squeezed state | de geknepen toestand | ? ook: "squeezed state" (Engels, vaak gebruikt) | `squeezed-state` |
| Stern–Gerlach experiment | het experiment van Stern en Gerlach | ook: het Stern-Gerlach-experiment | `stern-gerlach-experiment` |
| surjective | surjectief |  | `surjective` |
| tensor product | het tensorproduct |  | `tensor-product` |
| Thomas precession | de Thomasprecessie |  | `thomas-precession` |
| time-ordered exponential | de tijdgeordende exponentiële functie | ? ook: de tijdgeordende exponent | `time-ordered-exponential` |
| trial wavefunction | de proefgolffunctie | ? ook: de testgolffunctie | `trial-wavefunction` |
| triangle inequality | de driehoeksongelijkheid |  | `triangle-inequality` |
| triplet | het triplet | ook: de triplettoestand | `triplet` |
| uncoupled basis | de ongekoppelde basis |  | `uncoupled-basis` |
| variational method | de variatiemethode |  | `variational-method` |
| variational principle | het variatieprincipe |  | `variational-principle` |
| zero operator | de nuloperator |  | `zero-operator` |
| zero-point energy | de nulpuntsenergie |  | `zero-point-energy` |

### 8.06

| English | Nederlands | Note | id |
|---|---|---|---|
| adiabatic approximation | de adiabatische benadering |  | `adiabatic-approximation` |
| adiabatic theorem | de adiabatische stelling | ? ook: het adiabatisch theorema | `adiabatic-theorem` |
| Airy function | de Airyfunctie |  | `airy-function` |
| anharmonic | anharmonisch |  | `anharmonic` |
| antisymmetrizer | de antisymmetrisator | ook: de antisymmetrisatieoperator | `antisymmetrizer` |
| anyon | het anyon | Engels woord, ook in het Nederlands gebruikt | `anyon` |
| asymptotic expansion | de asymptotische ontwikkeling | ook: de asymptotische reeks | `asymptotic-expansion` |
| Auger effect | het Augereffect |  | `auger-effect` |
| Berry connection | de Berryconnectie | ? ook: de connectie van Berry | `berry-connection` |
| Berry curvature | de Berrykromming |  | `berry-curvature` |
| Berry phase | de Berryfase |  | `berry-phase` |
| Born approximation | de benadering van Born | als de benadering van Born en Oppenheimer (besluit 2); in eerste / tweede orde: de benadering van Born in eerste / tweede orde | `born-approximation` |
| Born series | de reeks van Born |  | `born-series` |
| Born–Oppenheimer approximation | de benadering van Born en Oppenheimer | besluit 2 | `born-oppenheimer-approximation` |
| canonical momentum | de kanonieke impuls | ook: de gegeneraliseerde impuls | `canonical-momentum` |
| configuration space | de configuratieruimte |  | `configuration-space` |
| connection formula | de aansluitformule | ? ook: de verbindingsformule, de overgangsformule | `connection-formula` |
| continuum | het continuüm |  | `continuum` |
| Coulomb gauge | de Coulombijk |  | `coulomb-gauge` |
| cross section | de werkzame doorsnede | besluit 18 (Claude, eigenaar controleert) | `cross-section` |
| cyclotron frequency | de cyclotronfrequentie |  | `cyclotron-frequency` |
| Darwin term | de Darwinterm |  | `darwin-term` |
| decay channel | het vervalkanaal |  | `decay-channel` |
| degenerate perturbation theory | de ontaarde storingstheorie | besluit 15 (Claude, eigenaar controleert) | `degenerate-perturbation-theory` |
| differential cross section | de differentiële werkzame doorsnede |  | `differential-cross-section` |
| dipole | de dipool |  | `dipole` |
| Dirac equation | de vergelijking van Dirac | ook: de vergelijking van Dirac | `dirac-equation` |
| dynamical phase | de dynamische fase |  | `dynamical-phase` |
| effective Hamiltonian | de effectieve hamiltoniaan |  | `effective-hamiltonian` |
| equivalence class | de equivalentieklasse |  | `equivalence-class` |
| exchange degeneracy | de uitwisselingsontaarding |  | `exchange-degeneracy` |
| Fermi's golden rule | de gulden regel van Fermi | besluit 18 (Claude, eigenaar controleert) | `fermis-golden-rule` |
| Feynman diagram | het Feynmandiagram |  | `feynman-diagram` |
| flux quantum | het fluxquantum | ? ook: het fluxkwantum | `flux-quantum` |
| forbidden | verboden |  | `forbidden` |
| gauge covariant derivative | de ijkcovariante afgeleide |  | `gauge-covariant-derivative` |
| gauge transformation | de ijktransformatie |  | `gauge-transformation` |
| geometric phase | de geometrische fase |  | `geometric-phase` |
| good basis | de goede basis |  | `good-basis` |
| Green's function | de Greenfunctie | ook: de functie van Green | `greens-function` |
| Hamilton's equations | de vergelijkingen van Hamilton |  | `hamiltons-equations` |
| identical particles | de identieke deeltjes |  | `identical-particles` |
| impact parameter | de botsingsparameter | ook: de impactparameter | `impact-parameter` |
| incoherent | incoherent |  | `incoherent` |
| instantaneous eigenstate | de momentane eigentoestand |  | `instantaneous-eigenstate` |
| integral equation | de integraalvergelijking |  | `integral-equation` |
| interaction picture | het interactiebeeld | ook: het Dirac-beeld | `interaction-picture` |
| ionization | de ionisatie |  | `ionization` |
| isospin | de isospin |  | `isospin` |
| Lamb shift | de Lambverschuiving |  | `lamb-shift` |
| Landau gauge | de Landau-ijk |  | `landau-gauge` |
| Landau levels | de Landauniveaus |  | `landau-levels` |
| Landau–Zener transition | de Landau-Zenerovergang | ? spelling ook: Landau-Zener-overgang | `landau-zener-transition` |
| Landé g-factor | de Landé-g-factor |  | `lande-g-factor` |
| laser | de laser | afkorting blijft; voluit Engels (light amplification by stimulated emission of radiation) | `laser` |
| LCAO | LCAO (lineaire combinatie van atoomorbitalen) |  | `lcao` |
| magnetic length | de magnetische lengte |  | `magnetic-length` |
| matrix element | het matrixelement |  | `matrix-element` |
| mixed symmetry | de gemengde symmetrie |  | `mixed-symmetry` |
| non-degenerate perturbation theory | de niet-ontaarde storingstheorie |  | `non-degenerate-perturbation-theory` |
| non-relativistic | niet-relativistisch |  | `non-relativistic` |
| nucleon | het nucleon |  | `nucleon` |
| optical pumping | het optisch pompen |  | `optical-pumping` |
| optical theorem | het optisch theorema | ? ook: de optische stelling | `optical-theorem` |
| partial wave | de partiële golf |  | `partial-wave` |
| periodic boundary conditions | de periodieke randvoorwaarden |  | `periodic-boundary-conditions` |
| permutation operator | de permutatieoperator |  | `permutation-operator` |
| perturbation theory | de storingstheorie | ook: de storingsrekening | `perturbation-theory` |
| pion | het pion |  | `pion` |
| population inversion | de populatie-inversie |  | `population-inversion` |
| propagator | de propagator |  | `propagator` |
| quantum Hall effect | het quantum-Hall-effect | ? ook: het quantum-Halleffect, het kwantum-Halleffect | `quantum-hall-effect` |
| relativistic | relativistisch |  | `relativistic` |
| Rutherford formula | de formule van Rutherford | ook: de Rutherford-formule | `rutherford-formula` |
| rydberg | de rydberg | eenheid, kleine letter | `rydberg` |
| Rydberg formula | de formule van Rydberg |  | `rydberg-formula` |
| scalar potential | de scalaire potentiaal |  | `scalar-potential` |
| scattering | de verstrooiing |  | `scattering` |
| selection rule | de selectieregel |  | `selection-rule` |
| self-interacting dark matter | de zelfwisselwerkende donkere materie | ? ook: de zelfinteragerende donkere materie; Engelse afkorting SIDM blijft | `self-interacting-dark-matter` |
| spherical Neumann function | de sferische Neumannfunctie |  | `spherical-neumann-function` |
| spinor | de spinor |  | `spinor` |
| spin–orbit coupling | de spin-baankoppeling |  | `spin-orbit-coupling` |
| spin–statistics theorem | het spin-statistiektheorema | ? ook: de spin-statistiekstelling | `spin-statistics-theorem` |
| spontaneous emission | de spontane emissie |  | `spontaneous-emission` |
| stimulated emission | de gestimuleerde emissie |  | `stimulated-emission` |
| symmetric group | de symmetrische groep |  | `symmetric-group` |
| symmetrization postulate | het symmetrisatiepostulaat |  | `symmetrization-postulate` |
| symmetrizer | de symmetrisator | ook: de symmetrisatieoperator | `symmetrizer` |
| total cross section | de totale werkzame doorsnede |  | `total-cross-section` |
| transition rate | de overgangskans per tijdseenheid | een kans per tijdseenheid, geen snelheid (Account B, 2026-12-04) | `transition-rate` |
| transposition | de transpositie |  | `transposition` |
| two-level system | het tweeniveausysteem |  | `two-level-system` |
| van der Waals | vanderwaals- | ? als in "de vanderwaalskracht", "de vanderwaalswisselwerking"; ook: Van der Waals-kracht | `van-der-waals` |
| vector operator | de vectoroperator |  | `vector-operator` |
| vector potential | de vectorpotentiaal |  | `vector-potential` |
| Wilson loop | de Wilsonlus |  | `wilson-loop` |
| WKB approximation | de WKB-benadering | afkorting blijft (Wentzel, Kramers, Brillouin) | `wkb-approximation` |
| Young tableau | het Youngtableau |  | `young-tableau` |
| Yukawa potential | de Yukawapotentiaal |  | `yukawa-potential` |
| Zeeman effect | het Zeemaneffect |  | `zeeman-effect` |
| adiabatic invariant | de adiabatische invariant |  | `adiabatic-invariant` |

### 8.286

| English | Nederlands | Note | id |
|---|---|---|---|
| 3-sphere | de 3-sfeer | ook: de driedimensionale bol(oppervlak) | `3-sphere` |
| Abelian | abels | ook: abelse groep, commutatief | `abelian` |
| affine connection | de affiene connectie | besluit 14 (2026-12-01, follows the additions) | `affine-connection` |
| antineutrino | het antineutrino |  | `antineutrino` |
| apparent brightness | de schijnbare helderheid |  | `apparent-brightness` |
| Big Bang | de oerknal | besluit 17 (eigenaar) | `big-bang` |
| Big Crunch | de Big Crunch | besluit 17 (eigenaar) | `big-crunch` |
| black-body radiation | de zwartelichaamsstraling |  | `black-body-radiation` |
| causal contact | het causaal contact |  | `causal-contact` |
| Christoffel symbol | het Christoffelsymbool |  | `christoffel-symbol` |
| circumferential radius | de omtrekstraal | ? geen vaste term; ook: de straal volgens de omtrek | `circumferential-radius` |
| classical | klassiek |  | `classical` |
| closed universe | het gesloten heelal |  | `closed-universe` |
| CMB | CMB (kosmische achtergrondstraling) | ook: de kosmische microgolfachtergrond(straling) | `cmb` |
| CMB anisotropies | de anisotropieën van de CMB | ook: de anisotropieën in de kosmische achtergrondstraling | `cmb-anisotropies` |
| COBE | COBE | naam blijft (Cosmic Background Explorer) | `cobe` |
| coherence region | het coherentiegebied |  | `coherence-region` |
| cold load | de koude referentiebron | ? ook: "cold load" (Engels vakjargon), de koude belasting | `cold-load` |
| conditionally convergent | voorwaardelijk convergent |  | `conditionally-convergent` |
| confinement | de opsluiting | ook: de confinement (Engels, vaak gebruikt), de quarkopsluiting | `confinement` |
| coordinate distance | de coördinaatafstand |  | `coordinate-distance` |
| Copernican principle | het copernicaans principe | ook: het principe van Copernicus | `copernican-principle` |
| correlation length | de correlatielengte |  | `correlation-length` |
| cosmic microwave background | de kosmische achtergrondstraling | ook: de kosmische microgolfachtergrond(straling) | `cosmic-microwave-background` |
| cosmic string | de kosmische snaar |  | `cosmic-strings` |
| cosmic time | de kosmische tijd |  | `cosmic-time` |
| cosmological constant | de kosmologische constante |  | `cosmological-constant` |
| cosmological no-hair theorem | het kosmologische no-hairvermoeden | the word on the 8.286 page (it is a conjecture, not a proven theorem) | `cosmological-no-hair` |
| de Sitter space | de De Sitter-ruimte | ? spelling ook: de-Sitterruimte, de ruimte van De Sitter | `de-sitter-space` |
| development angle | de ontwikkelingshoek | ? Guths eigen term; geen Nederlandse traditie; ook: de parameterhoek | `development-angle` |
| Dirac mass | de Diracmassa |  | `dirac-mass` |
| Dirac sea | de Diraczee |  | `dirac-sea` |
| distance modulus | de afstandsmodulus |  | `distance-modulus` |
| domain wall | de domeinwand |  | `domain-walls` |
| dust | het stof | in de kosmologie: drukloze materie | `dust` |
| dynamical | dynamisch |  | `dynamical` |
| Einstein's summation convention | de sommatieconventie van Einstein | ook: de Einstein-sommatieconventie | `einsteins-summation-convention` |
| electroweak | elektrozwak |  | `electroweak` |
| equivalence principle | het equivalentieprincipe |  | `equivalence-principle` |
| eternal inflation | de eeuwige inflatie |  | `eternal-inflation` |
| ether | de ether |  | `ether` |
| Euclidean | euclidisch |  | `euclidean` |
| event horizon | de waarnemingshorizon | besluit 11 (Claude, eigenaar controleert) | `event-horizon` |
| exponential expansion | de exponentiële uitdijing |  | `exponential-expansion` |
| fine tuning | de fijnafstemming | ? ook: de fine-tuning (Engels, veel gebruikt) | `fine-tuning` |
| firewall | de firewall | ? ook: de vuurmuur; Engels woord gebruikelijk | `firewall` |
| flat | vlak; als begrip: de vlakheid | glossary word "vlakheid" (forms vlakke, vlakker): bare "vlak" also matches "vlak na" and "het vlak" | `flat` |
| flat universe | het vlakke heelal |  | `flat-universe` |
| flatness problem | het vlakheidsprobleem |  | `flatness-problem` |
| flavour | de smaak | ook: de flavour (Engels, veel gebruikt) | `flavour` |
| four-vector | de viervector |  | `four-vector` |
| free fall | de vrije val |  | `free-fall` |
| frozen out | uitgevroren |  | `frozen-out` |
| gauge boson | het ijkboson |  | `gauge-boson` |
| gauge invariant | ijkinvariant |  | `gauge-invariant` |
| gauge theory | de ijktheorie |  | `gauge-theory` |
| generation | de generatie |  | `generation` |
| geodesic | de geodeet | ook: de geodetische lijn | `geodesic` |
| geodesic equation | de geodetische vergelijking | ook: de geodetenvergelijking | `geodesic-equation` |
| gluon | het gluon |  | `gluon` |
| graceful exit problem | het "graceful exit"-probleem | ? ook: het probleem van de soepele uitgang | `graceful-exit-problem` |
| grand unified theory | de grote geünificeerde theorie | ? ook: de grote eenwordingstheorie; afkorting GUT blijft | `grand-unified-theory` |
| gravitational potential energy | de gravitatie-energie | ook: de zwaartekrachtsenergie | `gravitational-potential-energy` |
| GUT | GUT (grote geünificeerde theorie) | ? zie grand-unified-theory | `gut` |
| GUT scale | de GUT-schaal |  | `gut-scale` |
| harmonic oscillator | de harmonische oscillator |  | `harmonic-oscillator` |
| helicity | de heliciteit |  | `helicity` |
| Higgs boson | het higgsboson | ? ook: het Higgs-boson | `higgs-boson` |
| Higgs field | het higgsveld | ? ook: het Higgs-veld | `higgs-field` |
| High-Z Supernova Search Team | High-Z Supernova Search Team | naam blijft | `high-z-supernova-search-team` |
| homogeneous expansion | de homogene uitdijing |  | `homogeneous-expansion` |
| horizon | de horizon |  | `horizon` |
| horizon distance | de horizonafstand |  | `horizon-distance` |
| horizon problem | het horizonprobleem |  | `horizon-problem` |
| host galaxy | het moederstelsel | ? ook: de gastheermelkweg, het gaststelsel | `host-galaxy` |
| Hubble constant | de constante van Hubble | besluit 16 (Claude, eigenaar controleert) | `hubble-constant` |
| Hubble rate | de Hubbleparameter | besluit 16 (Claude, eigenaar controleert) | `hubble-rate` |
| Hubble flow | de Hubblestroming |  | `hubble-flow` |
| Hubble length | de Hubblelengte |  | `hubble-length` |
| Hubble tension | de Hubblespanning |  | `hubble-tension` |
| Hubble time | de Hubbletijd |  | `hubble-time` |
| Hubble's law | de wet van Hubble | ook: de wet van Hubble en Lemaître | `hubbles-law` |
| hyperbolic | hyperbolisch |  | `hyperbolic` |
| ideal clock | de ideale klok |  | `ideal-clock` |
| inflationary universe | het inflatoire heelal | ook: de inflatietheorie | `inflationary-universe` |
| inflaton | het inflaton |  | `inflaton` |
| Jeans's paradox | de paradox van Jeans |  | `jeans-paradox` |
| Kruskal coordinates | de Kruskalcoördinaten |  | `kruskal-coordinates` |
| landscape | het landschap | ook: het snaartheorielandschap | `landscape` |
| left-handed | linkshandig |  | `left-handed` |
| lepton | het lepton |  | `lepton` |
| lepton number | het leptongetal |  | `lepton-number` |
| light elements | de lichte elementen |  | `light-elements` |
| lightlike | lichtachtig | ? ook: lichtgelijk, nul- | `lightlike` |
| locally Euclidean | lokaal euclidisch |  | `locally-euclidean` |
| Lorentz invariant | lorentzinvariant | ? ook: Lorentz-invariant | `lorentz-invariant` |
| lower bound | de ondergrens |  | `lower-bound` |
| luminosity distance | de lichtkrachtafstand | besluit 13 (Claude, eigenaar controleert) | `luminosity-distance` |
| magnetic charge | de magnetische lading |  | `magnetic-charge` |
| magnetic monopole | de magnetische monopool |  | `magnetic-monopole` |
| magnetic monopole problem | het monopoolprobleem | ook: het probleem van de magnetische monopolen | `magnetic-monopole-problem` |
| Majorana mass | de Majoranamassa |  | `majorana-mass` |
| matter | de materie |  | `matter` |
| matter-dominated | materiegedomineerd |  | `matter-dominated` |
| megaparsec | de megaparsec |  | `megaparsec` |
| metastable | metastabiel |  | `metastable` |
| Minkowski metric | de Minkowskimetriek | ook: de metriek van Minkowski | `minkowski-metric` |
| MLCS | MLCS | afkorting blijft (multicolour light-curve shape: vorm van de lichtkromme in meerdere kleuren) | `mlcs` |
| multiverse | het multiversum |  | `multiverse` |
| negative pressure | de negatieve druk |  | `negative-pressure` |
| neutrino | het neutrino |  | `neutrino` |
| new inflation | de nieuwe inflatie |  | `new-inflation` |
| non-Abelian | niet-abels |  | `non-abelian` |
| non-Euclidean | niet-euclidisch |  | `non-euclidean` |
| notch | de notch | besluit 5 (eigenaar): "notch" blijft, met uitleg bij het eerste gebruik op een pagina: Guths eigen eenheid van meebewegende afstand | `notch` |
| nucleosynthesis | de nucleosynthese |  | `nucleosynthesis` |
| open universe | het open heelal |  | `open-universe` |
| original inflation | de oorspronkelijke inflatie |  | `original-inflation` |
| parallel postulate | het parallellenpostulaat |  | `parallel-postulate` |
| parametric solution | de parametrische oplossing | ook: de oplossing in parametervorm | `parametric-solution` |
| parsec | de parsec |  | `parsec` |
| particle horizon | de deeltjeshorizon |  | `particle-horizon` |
| phenomenology | de fenomenologie |  | `phenomenology` |
| photino | het fotino |  | `photino` |
| physical distance | de fysische afstand | ook: de eigenlijke afstand (proper distance) | `physical-distance` |
| Planck length | de Plancklengte |  | `planck-length` |
| pocket universe | het zakuniversum | ? ook: het zakheelal, het bubbelheelal | `pocket-universe` |
| Poisson's equation | de vergelijking van Poisson |  | `poissons-equation` |
| proper time | de eigentijd |  | `proper-time` |
| pseudo-Riemannian | pseudo-riemanns | ? ook: pseudo-Riemann- | `pseudo-riemannian` |
| quantum fluctuation | de quantumfluctuatie | ? ook: de kwantumfluctuatie | `quantum-fluctuations` |
| quintessence | de kwintessens | ook: quintessence (Engels) | `quintessence` |
| radiation | de straling |  | `radiation` |
| radius of curvature | de kromtestraal |  | `radius-of-curvature` |
| recombination | de recombinatie |  | `recombination` |
| redshift | de roodverschuiving |  | `redshift` |
| reheating | *reheating* (het opnieuw verhitten van het heelal) | besluit 21 (2026-12-01, follows the additions) | `reheating` |
| relativistic mass | de relativistische massa |  | `relativistic-mass` |
| relativity of simultaneity | de relativiteit van gelijktijdigheid |  | `relativity-of-simultaneity` |
| repulsive gravity | de afstotende zwaartekracht |  | `gravitational-repulsion` |
| rest mass | de rustmassa |  | `rest-mass` |
| Riemannian | riemanns | ? ook: Riemann- | `riemannian` |
| Robertson–Walker metric | de metriek van Robertson en Walker | ook: de Robertson-Walker-metriek | `robertson-walker-metric` |
| Schwarzschild radius | de Schwarzschildstraal |  | `schwarzschild-radius` |
| selection effect | het selectie-effect |  | `selection-effect` |
| selectron | het selektron | ? ook: het selectron | `selectron` |
| spacetime | de ruimtetijd |  | `spacetime` |
| spontaneous symmetry breaking | de spontane symmetriebreking |  | `spontaneous-symmetry-breaking` |
| standard candle | de standaardkaars |  | `standard-candle` |
| string theory | de snaartheorie |  | `string-theory` |
| strong force | de sterke kernkracht | ook: de sterke wisselwerking | `strong-force` |
| SU(2) | SU(2) |  | `su2` |
| SU(3) | SU(3) |  | `su3` |
| SU(5) | SU(5) |  | `su5` |
| Supernova Cosmology Project | Supernova Cosmology Project | naam blijft | `supernova-cosmology-project` |
| supersymmetry | de supersymmetrie |  | `supersymmetry` |
| thermal equilibrium | het thermisch evenwicht |  | `thermal-equilibrium` |
| tidal effects | het getijdeneffect |  | `tidal-effects` |
| time dilation | de tijddilatatie |  | `time-dilation` |
| topological defect | het topologisch defect |  | `topological-defects` |
| trigonometric substitution | de goniometrische substitutie |  | `trigonometric-substitution` |
| tunnel | tunnelen |  | `tunnel` |
| type Ia supernova | de type Ia-supernova | ? spelling ook: de supernova van type Ia | `type-ia-supernova` |
| U(1) | U(1) |  | `u1` |
| vacuum energy | de vacuümenergie |  | `vacuum-energy` |
| vacuum-dominated | vacuümgedomineerd |  | `vacuum-dominated` |
| W and Z bosons | de W- en Z-bosonen |  | `w-and-z-bosons` |
| weak interactions | de zwakke wisselwerking | ook: de zwakke kernkracht | `weak-interactions` |
| WMAP | WMAP | naam blijft (Wilkinson Microwave Anisotropy Probe) | `wmap` |
| ΛCDM | ΛCDM (Lambda-CDM-model, het standaardmodel van de kosmologie) | CDM = koude donkere materie | `lambda-cdm` |

### 8.07

| English | Nederlands | Note | id |
|---|---|---|---|
| azimuthal symmetry | de azimutale symmetrie | ook: de rotatiesymmetrie om een as | `azimuthal-symmetry` |
| traceless | spoorloos |  | `traceless` |
| traceless symmetric tensor | de spoorloze symmetrische tensor |  | `traceless-symmetric-tensor` |
| traceless symmetric part | het spoorloze symmetrische deel |  | `traceless-symmetric-part` |
| active rotation | de actieve rotatie | ook: de actieve draaiing | `active-rotation` |
| scatter | verstrooien |  | `scatter` |
| Abraham–Lorentz force | de Abraham-Lorentzkracht | ? spelling ook: Abraham-Lorentz-kracht | `abraham-lorentz-force` |
| Levi-Civita symbol | het Levi-Civitasymbool |  | `levi-civita-symbol` |
| Kronecker delta | de Kroneckerdelta |  | `kronecker-delta` |
| Lorenz gauge | de Lorenzijk |  | `lorenz-gauge` |
| multipole expansion | de multipoolontwikkeling |  | `multipole-expansion` |
| monopole | de monopool |  | `monopole` |
| quadrupole | de quadrupool |  | `quadrupole` |
| octupole | de octupool |  | `octupole` |
| runaway solution | de wegloopoplossing | ? ook: "runaway"-oplossing (Engels woord vaak gebruikt) | `runaway-solution` |
| tensor | de tensor |  | `tensor` |
| vector area | de oppervlaktevector |  | `vector-area` |
| virtual work | de virtuele arbeid |  | `virtual-work` |
| advanced potentials | de geavanceerde potentialen | ? ook: de avancerende potentialen | `advanced-potentials` |
| advanced time | de geavanceerde tijd | ? ook: de avancerende tijd | `advanced-time` |
| retarded potentials | de vertraagde potentialen | ook: de geretardeerde potentialen | `retarded-potentials` |
| anticommutative | anticommutatief |  | `anticommutative` |
| distributive | distributief |  | `distributive` |
| auxiliary field | het hulpveld | het H-veld heet ook: de magnetische veldsterkte | `auxiliary-field` |
| bound current | de gebonden stroom |  | `bound-current` |
| capacitance matrix | de capaciteitsmatrix |  | `capacitance-matrix` |
| elastance matrix | de elastantiematrix | ? weinig gebruikt; ook: de inverse capaciteitsmatrix | `elastance-matrix` |
| Cherenkov radiation | de Cherenkovstraling | ? ook: Cherenkov-straling, Čerenkovstraling | `cherenkov-radiation` |
| cyclic permutation | de cyclische permutatie |  | `cyclic-permutation` |
| d'Alembertian | de d'alembertiaan | ? ook: de d'Alembert-operator | `dalembertian` |
| damping | de demping |  | `damping` |
| double factorial | de dubbelfaculteit |  | `double-factorial` |
| elliptic | elliptisch |  | `elliptic` |
| hyperbolic | hyperbolisch |  | `hyperbolic` |
| Fourier's theorem | de stelling van Fourier |  | `fouriers-theorem` |
| ideal dipole | de ideale dipool | ook: de puntdipool | `ideal-dipole` |
| ideal dipole approximation | de ideale-dipoolbenadering | ? ook: de dipoolbenadering | `ideal-dipole-approximation` |
| image charge | de spiegellading | ook: de beeldlading | `image-charge` |
| method of images | de spiegelladingsmethode | ook: de methode van de spiegelladingen | `method-of-images` |
| index of refraction | de brekingsindex |  | `index-of-refraction` |
| Larmor formula | de formule van Larmor |  | `larmor-formula` |
| Liénard–Wiechert potentials | de Liénard-Wiechertpotentialen | ? spelling ook: Liénard-Wiechert-potentialen | `lienard-wiechert-potentials` |
| linear material | het lineaire materiaal | ook: het lineaire medium | `linear-material` |
| Maxwell's equations | de vergelijkingen van Maxwell | ook: de Maxwell-vergelijkingen | `maxwells-equations` |
| arrow of time | de pijl van de tijd | ook: de tijdpijl | `arrow-of-time` |
| radiation zone | de stralingszone | ook: de verre zone | `radiation-zone` |
| radiation reaction | de stralingsreactie |  | `radiation-reaction` |
| renormalization | de renormalisatie |  | `renormalization` |
| Rodrigues' formula | de formule van Rodrigues |  | `rodrigues-formula` |
| rotational invariance | de rotatie-invariantie |  | `rotational-invariance` |
| self-energy | de zelfenergie |  | `self-energy` |
| sinusoidal | sinusvormig | ook: sinusoïdaal | `sinusoidal` |
| Thomson cross-section | de Thomsondoorsnede | ook: de werkzame doorsnede van Thomson | `thomson-cross-section` |
| uniqueness theorem | de eenduidigheidsstelling | ? ook: de uniciteitsstelling | `uniqueness-theorem` |

### 8.08

| English | Nederlands | Note | id |
|---|---|---|---|
| order parameter | de ordeparameter |  | `order-parameter` |
| Saha equation | de vergelijking van Saha | ook: de vergelijking van Saha | `saha-equation` |
| collisionless | botsingsloos |  | `collisionless` |
| fluctuation | de fluctuatie |  | `fluctuation` |
| fugacity | de fugaciteit |  | `fugacity` |
| power spectrum | het vermogensspectrum |  | `power-spectrum` |
| Boltzmann equation | de vergelijking van Boltzmann | ook: de transportvergelijking van Boltzmann | `boltzmann-equation` |
| collisionless Boltzmann equation | de botsingsloze vergelijking van Boltzmann | ook: de Vlasov-vergelijking | `collisionless-boltzmann-equation` |
| Fermi temperature | de Fermitemperatuur |  | `fermi-temperature` |
| Ginzburg–Landau theory | de Ginzburg-Landautheorie | ? spelling ook: Ginzburg-Landau-theorie | `ginzburg-landau-theory` |
| latent heat | de latente warmte | ook: de omzettingswarmte | `latent-heat` |
| law of mass action | de massawerkingswet |  | `law-of-mass-action` |
| particle reservoir | het deeltjesreservoir |  | `particle-reservoir` |
| quantum phase transition | de quantumfaseovergang | ? ook: kwantumfaseovergang | `quantum-phase-transition` |
| random walk | de toevalsbeweging | ? ook: de random walk (Engels, veel gebruikt), de dronkemanswandeling | `random-walk` |
| statistics | de statistiek |  | `statistics` |
| symmetry breaking | de symmetriebreking |  | `symmetry-breaking` |
| universality | de universaliteit |  | `universality` |
| vacuum | het vacuüm |  | `vacuum` |
| virial expansion | de viriaalontwikkeling |  | `virial-expansion` |
| second virial coefficient | de tweede viriaalcoëfficiënt |  | `second-virial-coefficient` |
| additive | additief |  | `additive` |
| antiferromagnet | de antiferromagneet |  | `antiferromagnet` |
| band | de band | as on the 8.08 pages; ook: de energieband | `energy-band` |
| Brillouin zone | de Brillouinzone |  | `brillouin-zone` |
| conduction band | de geleidingsband |  | `conduction-band` |
| valence band | de valentieband |  | `valence-band` |
| diode | de diode |  | `diode` |
| p–n junction | de pn-overgang |  | `p-n-junction` |
| n-type | n-type |  | `n-type` |
| p-type | p-type |  | `p-type` |
| rectifier | de gelijkrichter |  | `rectifier` |
| potential barrier | de potentiaalbarrière | ook: de potentiaalwal | `potential-barrier` |
| binomial distribution | de binomiale verdeling |  | `binomial-distribution` |
| joint probability | de gezamenlijke kans | ook: de simultane kans | `joint-probability` |
| independent random variables | de onafhankelijke stochastische variabelen | ? ook: onafhankelijke stochasten | `independent-random-variables` |
| correlation | de correlatie |  | `correlation` |
| moment | het moment |  | `moment-statistics` |
| Boltzmann distribution | de Boltzmannverdeling |  | `boltzmann-distribution` |
| Bose distribution | de Boseverdeling | ook: de verdeling van Bose en Einstein (besluit 2) | `bose-distribution` |
| Fermi–Dirac distribution | de verdeling van Fermi en Dirac | besluit 2 (2026-12-01, follows the additions) | `fermi-dirac-distribution` |
| Maxwell distribution | de Maxwellverdeling | ook: de snelheidsverdeling van Maxwell | `maxwell-distribution` |
| Boyle temperature | de Boyletemperatuur |  | `boyle-temperature` |
| charge density wave | de ladingsdichtheidsgolf |  | `charge-density-wave` |
| Clapeyron equation | de vergelijking van Clapeyron |  | `clapeyron-equation` |
| classical field theory | de klassieke veldentheorie | ook: de klassieke veldtheorie | `classical-field-theory` |
| collective excitation | de collectieve excitatie |  | `collective-excitation` |
| compact star | de compacte ster |  | `compact-star` |
| compressibility | de samendrukbaarheid | ook: de compressibiliteit | `compressibility` |
| coordination number | het coördinatiegetal |  | `coordination-number` |
| critical exponent | de kritische exponent |  | `critical-exponent` |
| critical velocity | de kritische snelheid |  | `critical-velocity` |
| cut-off | de afsnijding | ? ook: de cutoff (Engels, veel gebruikt), de afsnijwaarde | `cut-off` |
| Debye model | het Debyemodel |  | `debye-model` |
| Debye temperature | de Debyetemperatuur |  | `debye-temperature` |
| Einstein model | het Einsteinmodel |  | `einstein-model` |
| diffusion constant | de diffusieconstante | ook: de diffusiecoëfficiënt | `diffusion-constant` |
| drift | de drift |  | `drift` |
| Drude model | het Drudemodel |  | `drude-model` |
| edge dislocation | de randdislocatie |  | `edge-dislocation` |
| effective field | het effectieve veld |  | `effective-field` |
| effusion | de effusie |  | `effusion` |
| Einstein relation | de relatie van Einstein |  | `einstein-relation` |
| equipartition | de equipartitie |  | `equipartition` |
| ergodic | ergodisch |  | `ergodic` |
| Euler's equation | de vergelijking van Euler | ook: de Euler-vergelijking | `eulers-equation-fluid` |
| excluded volume | het uitgesloten volume |  | `excluded-volume` |
| Fermi gas | het Fermigas |  | `fermi-gas` |
| fluctuation–dissipation theorem | het fluctuatie-dissipatietheorema | ? ook: de fluctuatie-dissipatiestelling | `fluctuation-dissipation-theorem` |
| Fourier's law | de wet van Fourier |  | `fouriers-law` |
| fractional statistics | de fractionele statistiek |  | `fractional-statistics` |
| free energy | de vrije energie |  | `free-energy` |
| gapless | zonder energiekloof | ? ook: "gapless" (Engels, vaak gebruikt), kloofloos | `gapless` |
| Gross–Pitaevskii equation | de vergelijking van Gross en Pitaevskii | as on the 8.08 pages (decision 2 style) | `gross-pitaevskii-equation` |
| Hall effect | het Halleffect |  | `hall-effect` |
| Hall resistivity | de soortelijke Hallweerstand | Hall resistance V_H/I: de Hallweerstand (A, 2026-12-04) | `hall-resistivity` |
| heat conduction | de warmtegeleiding |  | `heat-conduction` |
| heat conductivity | het warmtegeleidingsvermogen | ook: de warmtegeleidingscoëfficiënt | `heat-conductivity` |
| helium-4 | helium-4 |  | `helium-4` |
| hydrodynamic | hydrodynamisch |  | `hydrodynamic` |
| Ising model | het Isingmodel |  | `ising-model` |
| lambda point | het lambdapunt |  | `lambda-point` |
| Landauer's principle | het principe van Landauer |  | `landauers-principle` |
| Langevin equation | de vergelijking van Langevin |  | `langevin-equation` |
| mean-field theory | de gemiddeldeveldtheorie | ? ook: de mean-field-theorie (Engels, veel gebruikt), de molecuulveldbenadering | `mean-field-theory` |
| mean free path | de gemiddelde vrije weglengte |  | `mean-free-path` |
| mobility | de beweeglijkheid | ook: de mobiliteit | `mobility` |
| Nambu–Goldstone mode | de bosonen van Nambu en Goldstone | besluit 2 | `nambu-goldstone-mode` |
| noise | de ruis |  | `noise` |
| normal ordering | de normaalordening |  | `normal-ordering` |
| Pauli susceptibility | de Paulisusceptibiliteit |  | `pauli-susceptibility` |
| phase transition | de faseovergang |  | `phase-transition` |
| pressure tensor | de druktensor |  | `pressure-tensor` |
| relaxation-time approximation | de relaxatietijdbenadering |  | `relaxation-time-approximation` |
| reversible | reversibel | ook: omkeerbaar | `reversible` |
| second quantization | de tweede quantisatie | ? ook: tweede kwantisatie | `second-quantization` |
| spectral density | de spectrale dichtheid |  | `spectral-density` |
| thermopower | de thermokracht | ? ook: de Seebeck-coëfficiënt | `thermopower` |
| time-of-flight | de vliegtijd |  | `time-of-flight` |
| transport | het transport |  | `transport` |
| van der Waals equation | de vanderwaalsvergelijking | ? ook: de toestandsvergelijking van Van der Waals | `van-der-waals-equation` |
| white noise | de witte ruis |  | `white-noise` |
| vortex | de vortex | ook: de wervel(ing) | `vortex` |
| Brownian motion | de brownse beweging |  | `brownian-motion` |
| effective mass | de effectieve massa |  | `effective-mass` |
| winding number | het windingsgetal | ? ook: het omloopgetal | `winding-number` |
| roton | het roton |  | `roton` |
| Bose gas | het Bosegas |  | `bose-gas` |
| conjugate pair | het geconjugeerde paar |  | `conjugate-pair` |

### 8.09

| English | Nederlands | Note | id |
|---|---|---|---|
| Hamilton's principle | het principe van Hamilton |  | `hamiltons-principle` |
| action | de werking | besluit 9 (Claude, eigenaar controleert) | `action` |
| Lagrangian | de lagrangiaan | ook: de Lagrange-functie | `lagrangian` |
| Lagrangian density | de lagrangiaandichtheid | ? ook: de Lagrange-dichtheid | `lagrangian-density` |
| Euler–Lagrange equation | de vergelijking van Euler en Lagrange | besluit 2 (A, 2026-12-04; 30 uses on Dutch pages) | `euler-lagrange-equation` |
| generalized coordinates | de gegeneraliseerde coördinaten |  | `generalized-coordinates` |
| generalized force | de gegeneraliseerde kracht |  | `generalized-force` |
| point transformation | de punttransformatie |  | `point-transformation` |
| holonomic | holonoom |  | `holonomic` |
| non-holonomic | niet-holonoom |  | `non-holonomic` |
| semi-holonomic | semiholonoom | ? weinig gebruikte term; ook: half-holonoom | `semi-holonomic` |
| D'Alembert's principle | het principe van d'Alembert |  | `dalemberts-principle` |
| dissipation function | de dissipatiefunctie | ook: de dissipatiefunctie van Rayleigh | `dissipation-function` |
| velocity-dependent potential | de snelheidsafhankelijke potentiaal |  | `velocity-dependent-potential` |
| Noether's theorem | de stelling van Noether | ook: het theorema van Noether | `noethers-theorem` |
| canonical momentum | de kanonieke impuls | ook: de gegeneraliseerde impuls | `canonical-momentum` |
| Hamiltonian | de hamiltoniaan | ook: de Hamilton-functie; in de quantummechanica ook: de hamiltonoperator | `hamiltonian` |
| Legendre transformation | de Legendretransformatie |  | `legendre-transformation` |
| Hamilton's equations | de vergelijkingen van Hamilton | ook: de kanonieke vergelijkingen | `hamiltons-equations` |
| phase space | de faseruimte |  | `phase-space` |
| configuration space | de configuratieruimte |  | `configuration-space` |
| degree of freedom | de vrijheidsgraad |  | `degree-of-freedom` |
| Poisson bracket | het Poissonhaakje | ? ook: de Poisson-haak | `poisson-bracket` |
| symplectic | symplectisch |  | `symplectic` |
| canonical transformation | de kanonieke transformatie |  | `canonical-transformation` |
| generating function | de genererende functie | ook: de voortbrengende functie | `generating-function` |
| Liouville's theorem | de stelling van Liouville |  | `liouvilles-theorem` |
| Poisson's theorem | de stelling van Poisson |  | `poissons-theorem` |
| Hamilton–Jacobi equation | de vergelijking van Hamilton en Jacobi | besluit 2 (A, 2026-12-04); de theorie van Hamilton en Jacobi | `hamilton-jacobi-equation` |
| Hamilton's principal function | de hoofdfunctie van Hamilton | ? ook: de principale functie van Hamilton | `hamiltons-principal-function` |
| Hamilton's characteristic function | de karakteristieke functie van Hamilton |  | `hamiltons-characteristic-function` |
| action-angle variables | de werking-hoekvariabelen | ? ook: de actie-hoekvariabelen | `action-angle-variables` |
| action variable | de werkingsvariabele | besluit 9 (Claude, eigenaar controleert) | `action-variable` |
| angle variable | de hoekvariabele |  | `angle-variable` |
| libration | de libratie |  | `libration` |
| separatrix | de separatrix |  | `separatrix` |
| multiply periodic | meervoudig periodiek |  | `multiply-periodic` |
| orbital elements | de baanelementen |  | `orbital-elements` |
| inclination | de inclinatie | ook: de baanhelling | `inclination` |
| longitude of the ascending node | de lengte van de klimmende knoop |  | `longitude-of-the-ascending-node` |
| argument of the pericentre | het argument van het pericentrum |  | `argument-of-the-pericentre` |
| semi-major axis | de halve lange as |  | `semi-major-axis` |
| eccentricity | de excentriciteit |  | `eccentricity` |
| perturbation theory | de storingstheorie | ook: de storingsrekening | `perturbation-theory` |
| secular | seculier |  | `secular` |
| Kepler problem | het Keplerprobleem |  | `kepler-problem` |
| effective potential | de effectieve potentiaal |  | `effective-potential` |
| perihelion precession | de periheliumprecessie |  | `perihelion-precession` |
| Euler's theorem | de stelling van Euler | ook: de rotatiestelling van Euler | `eulers-theorem` |
| Euler angles | de hoeken van Euler | ook: de Euler-hoeken | `euler-angles` |
| line of nodes | de knopenlijn |  | `line-of-nodes` |
| body frame | het lichaamsvaste assenstelsel | ? ook: het meebewegende assenstelsel | `body-frame` |
| moment of inertia tensor | de traagheidstensor |  | `moment-of-inertia-tensor` |
| principal axes | de hoofdassen | ook: de traagheidshoofdassen | `principal-axes` |
| principal moments of inertia | de hoofdtraagheidsmomenten |  | `principal-moments-of-inertia` |
| products of inertia | de deviatiemomenten | ? ook: de traagheidsproducten | `products-of-inertia` |
| parallel axis theorem | de verschuivingsstelling van Steiner | ook: de stelling van Steiner | `parallel-axis-theorem` |
| special orthogonal group | de speciale orthogonale groep |  | `special-orthogonal-group` |
| Euler's equations | de vergelijkingen van Euler | bedoeld zijn de bewegingsvergelijkingen van een star lichaam | `eulers-equations` |
| Euler equation | de vergelijking van Euler | voor een vloeistof; ook: de vergelijking van Euler | `euler-equation` |
| symmetric top | de symmetrische tol |  | `symmetric-top` |
| precession | de precessie |  | `precession` |
| nutation | de nutatie |  | `nutation` |
| body cone | de lichaamskegel | ? ook: de poolkegel (polhodiekegel) | `body-cone` |
| space cone | de ruimtekegel | ? ook: de herpolhodiekegel | `space-cone` |
| rotating frame | het roterende assenstelsel | ook: het meedraaiende stelsel | `rotating-frame` |
| Coriolis force | de corioliskracht |  | `coriolis-force` |
| centrifugal force | de centrifugaalkracht |  | `centrifugal-force` |
| Foucault pendulum | de slinger van Foucault |  | `foucault-pendulum` |
| normal mode | de eigentrilling | ook: de normaalmode | `normal-mode` |
| normal coordinates | de normaalcoördinaten |  | `normal-coordinates` |
| fixed point | het vaste punt | ook: het evenwichtspunt, het dekpunt | `fixed-point` |
| linearization | de linearisering | ook: de linearisatie | `linearization` |
| Lyapunov stable | Lyapunov-stabiel | ? spelling ook: Lyapunov-stabiel, stabiel in de zin van Ljapoenov | `lyapunov-stable` |
| stable manifold | de stabiele variëteit |  | `stable-manifold` |
| unstable manifold | de instabiele variëteit |  | `unstable-manifold` |
| stable spiral | de stabiele spiraal | ook: het stabiele focuspunt | `stable-spiral` |
| unstable spiral | de instabiele spiraal | ook: het instabiele focuspunt | `unstable-spiral` |
| bifurcation | de bifurcatie |  | `bifurcation` |
| bifurcation diagram | het bifurcatiediagram |  | `bifurcation-diagram` |
| saddle-node bifurcation | de zadel-knoopbifurcatie |  | `saddle-node-bifurcation` |
| transcritical bifurcation | de transkritische bifurcatie |  | `transcritical-bifurcation` |
| pitchfork bifurcation | de hooivorkbifurcatie | ? ook: de pitchforkbifurcatie | `pitchfork-bifurcation` |
| supercritical bifurcation | de superkritische bifurcatie |  | `supercritical-bifurcation` |
| subcritical bifurcation | de subkritische bifurcatie |  | `subcritical-bifurcation` |
| Hopf bifurcation | de Hopfbifurcatie |  | `hopf-bifurcation` |
| homoclinic bifurcation | de homokliene bifurcatie |  | `homoclinic-bifurcation` |
| infinite-period bifurcation | de bifurcatie met oneindige periode | ? geen vaste Nederlandse term | `infinite-period-bifurcation` |
| Poincaré–Bendixson theorem | de stelling van Poincaré en Bendixson | ook: de stelling van Poincaré-Bendixson | `poincare-bendixson-theorem` |
| van der Pol oscillator | de vanderpoloscillator | ? ook: de oscillator van Van der Pol, Van der Pol-oscillator | `van-der-pol-oscillator` |
| chaos | de chaos |  | `chaos` |
| deterministic | deterministisch |  | `deterministic` |
| sensitive dependence on initial conditions | de gevoelige afhankelijkheid van de beginvoorwaarden |  | `sensitive-dependence-on-initial-conditions` |
| aperiodic | aperiodiek |  | `aperiodic` |
| topological mixing | de topologische menging |  | `topological-mixing` |
| attractor | de attractor |  | `attractor` |
| basin of attraction | het attractiebekken | ? ook: het aantrekkingsgebied | `basin-of-attraction` |
| strange attractor | de vreemde attractor |  | `strange-attractor` |
| dissipative | dissipatief |  | `dissipative` |
| Poincaré section | de Poincarédoorsnede |  | `poincare-section` |
| Lyapunov exponent | de Lyapunovexponent | ? spelling ook: Lyapunov-exponent | `lyapunov-exponent` |
| logistic map | de logistische afbeelding |  | `logistic-map` |
| period doubling | de periodeverdubbeling |  | `period-doubling` |
| Feigenbaum's number | het getal van Feigenbaum | ook: de Feigenbaum-constante | `feigenbaum-number` |
| self-similar | zelfgelijkend |  | `self-similar` |
| fractal | de fractal | bijvoeglijk: fractaal | `fractal` |
| fractal dimension | de fractale dimensie |  | `fractal-dimension` |
| Cantor set | de Cantorverzameling | ook: de verzameling van Cantor | `cantor-set` |
| Koch curve | de Kochkromme | ook: de sneeuwvlok van Koch | `koch-curve` |
| Lorenz equations | de vergelijkingen van Lorenz | ook: de vergelijkingen van Lorenz | `lorenz-equations` |
| Kaplan–Yorke relation | de relatie van Kaplan en Yorke | ook: het vermoeden van Kaplan-Yorke | `kaplan-yorke-relation` |
| turbulence | de turbulentie |  | `turbulence` |
| Kolmogorov's law | de wet van Kolmogorov |  | `kolmogorovs-law` |
| inertial range | het inertiaalgebied | ? ook: het traagheidsgebied | `inertial-range` |
| eddy | de wervel |  | `eddy` |
| fluid element | het vloeistofelement |  | `fluid-element` |
| classical field | het klassieke veld |  | `classical-field` |
| Eulerian | euleriaans | ? ook: in de beschrijving van Euler | `eulerian` |
| partial derivative | de partiële afgeleide |  | `partial-derivative` |
| total derivative | de totale afgeleide | ook: de materiële afgeleide | `total-derivative` |
| advective | advectief |  | `advective` |
| continuity equation | de continuïteitsvergelijking |  | `continuity-equation` |
| mass flux density | de massastroomdichtheid |  | `mass-flux-density` |
| momentum flux density | de impulsstroomdichtheid |  | `momentum-flux-density` |
| momentum density | de impulsdichtheid |  | `momentum-density` |
| force density | de krachtdichtheid |  | `force-density` |
| irrotational | rotatievrij |  | `irrotational` |
| ideal fluid | de ideale vloeistof |  | `ideal-fluid` |
| stress tensor | de spanningstensor |  | `stress-tensor` |
| viscous stress tensor | de viskeuze spanningstensor |  | `viscous-stress-tensor` |
| shear stress | de schuifspanning |  | `shear-stress` |
| Bernoulli's equation | de vergelijking van Bernoulli | ook: de wet van Bernoulli | `bernoullis-equation` |
| streamline | de stroomlijn |  | `streamline` |
| steady flow | de stationaire stroming |  | `steady-flow` |
| stagnation point | het stuwpunt |  | `stagnation-point` |
| Pitot tube | de pitotbuis |  | `pitot-tube` |
| Archimedes' principle | de wet van Archimedes |  | `archimedes-principle` |
| scale height | de schaalhoogte |  | `scale-height` |
| isothermal | isotherm |  | `isothermal` |
| convection | de convectie |  | `convection` |
| potential flow | de potentiaalstroming |  | `potential-flow` |
| Laplace's equation | de vergelijking van Laplace | ook: de Laplace-vergelijking | `laplaces-equation` |
| point source | de puntbron |  | `point-source` |
| uniform flow | de uniforme stroming |  | `uniform-flow` |
| potential vortex | de potentiaalwervel |  | `potential-vortex` |
| boundary layer | de grenslaag |  | `boundary-layer` |
| wake | het zog |  | `wake` |
| bulk modulus | de compressiemodulus |  | `bulk-modulus` |
| speed of sound | de geluidssnelheid |  | `speed-of-sound` |
| Mach number | het getal van Mach | ook: het machgetal | `mach-number` |
| supersonic | supersonisch |  | `supersonic` |
| subsonic | subsonisch |  | `subsonic` |
| shock wave | de schokgolf |  | `shock-wave` |
| sonic boom | de supersonische knal | ? ook: de geluidsknal, de overgeluidsknal | `sonic-boom` |
| Navier–Stokes equation | de vergelijking van Navier en Stokes | besluit 2 (A, 2026-12-04) | `navier-stokes-equation` |
| shear viscosity | de afschuifviscositeit | ook: de dynamische viscositeit | `shear-viscosity` |
| bulk viscosity | de volumeviscositeit |  | `bulk-viscosity` |
| kinematic viscosity | de kinematische viscositeit |  | `kinematic-viscosity` |
| no-slip condition | de no-slipvoorwaarde | ? ook: de randvoorwaarde zonder slip, de hechtvoorwaarde | `no-slip-condition` |
| Poiseuille flow | de Poiseuillestroming | ook: de stroming van Poiseuille | `poiseuille-flow` |
| discharge rate | het debiet |  | `discharge-rate` |
| Reynolds number | het getal van Reynolds | ook: het reynoldsgetal | `reynolds-number` |
| laminar | laminair |  | `laminar` |
| Stokes flow | de Stokesstroming | ook: de kruipstroming | `stokes-flow` |
| Stokes' equation | de vergelijking van Stokes |  | `stokes-equation` |
| Stokes' theorem | de stelling van Stokes |  | `stokes-theorem` |
| Young's modulus | de elasticiteitsmodulus | ook: de modulus van Young | `youngs-modulus` |
| dimensional analysis | de dimensieanalyse |  | `dimensional-analysis` |
| canonical variables | de kanonieke variabelen | with a k, as on all Dutch pages (A, 2026-12-04) | `canonical-variables` |
| rolling friction | de rolweerstand |  | `rolling-friction` |
| lift | de lift | ook: de draagkracht, de liftkracht | `lift` |
| bottleneck | de flessenhals | ? Engels "bottleneck" ook gebruikt | `bottleneck` |
| universal | universeel |  | `universal` |
| map | de afbeelding |  | `map` |
| isothermal sphere | de isotherme bol |  | `isothermal-sphere` |

### 8.902

| English | Nederlands | Note | id |
|---|---|---|---|
| cosmological principle | het kosmologisch principe |  | `cosmological-principle` |
| comoving | meebewegend | ook: comovend | `comoving` |
| Birkhoff's theorem | de stelling van Birkhoff |  | `birkhoffs-theorem` |
| curvature | de kromming |  | `curvature` |
| Einstein–de Sitter universe | het heelal van Einstein en De Sitter | ? spelling ook: het Einstein-De Sitterheelal | `einstein-de-sitter` |
| empty universe | het lege heelal | ook: het Milne-heelal | `empty-universe` |
| Einstein tensor | de Einsteintensor |  | `einstein-tensor` |
| stress–energy tensor | de energie-impulstensor |  | `stress-energy-tensor` |
| perfect fluid | de perfecte vloeistof | ook: de ideale vloeistof | `perfect-fluid` |
| density parameter | de dichtheidsparameter |  | `density-parameter` |
| matter–radiation equality | de gelijkheid van materie en straling | ? ook: het moment van gelijke dichtheid van materie en straling | `matter-radiation-equality` |
| matter–Λ equality | de gelijkheid van materie en Λ | ? ook: het moment van gelijke dichtheid van materie en donkere energie | `matter-lambda-equality` |
| radiation era | het stralingstijdperk |  | `radiation-era` |
| Hubble drag | de Hubblewrijving | ? ook: de Hubble-demping | `hubble-drag` |
| slow roll | de slow roll | ? ook: het langzaam rollen; Engelse term gebruikelijk | `slow-roll` |
| slow-roll parameters | de slow-rollparameters | ? ook: de parameters van het langzaam rollen | `slow-roll-parameters` |
| accelerated expansion | de versnelde uitdijing |  | `accelerated-expansion` |
| seeds of structure | de kiemen van structuur | ook: de structuurkiemen | `seeds-of-structure` |
| angular diameter distance | de hoekdiameterafstand | besluit 13 (Claude, eigenaar controleert) | `angular-diameter-distance` |
| comoving distance | de meebewegende afstand |  | `comoving-distance` |
| comoving volume | het meebewegende volume |  | `comoving-volume` |
| absolute magnitude | de absolute magnitude | ook: de absolute helderheid (in magnituden) | `absolute-magnitude` |
| apparent magnitude | de schijnbare magnitude | ook: de schijnbare helderheid (in magnituden) | `apparent-magnitude` |
| Vega system | het Vegasysteem |  | `vega-system` |
| AB system | het AB-systeem |  | `ab-system` |
| band magnitude | de bandmagnitude | ? ook: de magnitude in een filterband | `band-magnitude` |
| monochromatic magnitude | de monochromatische magnitude |  | `monochromatic-magnitude` |
| colour | de kleur | kleurlading van quarks | `colour` |
| surface brightness | de oppervlaktehelderheid |  | `surface-brightness` |
| specific intensity | de specifieke intensiteit |  | `specific-intensity` |
| Sérsic profile | het Sérsicprofiel |  | `sersic-profile` |
| de Vaucouleurs profile | het De Vaucouleurs-profiel | ? ook: het profiel van De Vaucouleurs | `de-vaucouleurs-profile` |
| spiral galaxy | het spiraalstelsel |  | `spiral-galaxy` |
| elliptical galaxy | het elliptische stelsel | ook: het elliptische sterrenstelsel | `elliptical-galaxy` |
| lenticular galaxy | het lensvormige stelsel |  | `lenticular-galaxy` |
| Schechter function | de Schechterfunctie |  | `schechter-function` |
| luminosity function | de lichtkrachtfunctie |  | `luminosity-function` |
| spectral energy distribution | de spectrale energieverdeling | ook: SED | `spectral-energy-distribution` |
| stellar population synthesis | de sterpopulatiesynthese | ? ook: de synthese van sterpopulaties | `stellar-population-synthesis` |
| stellar population | de sterpopulatie |  | `stellar-population` |
| coeval | even oud; een even oude (ster)populatie | glossary term "even oude populatie" | `coeval` |
| star formation rate | de stervormingssnelheid | ook: het stervormingstempo | `star-formation-rate` |
| initial mass function | de initiële massafunctie | ook: IMF | `initial-mass-function` |
| Salpeter IMF | de Salpeter-IMF |  | `salpeter-imf` |
| metallicity | de metalliciteit |  | `metallicity` |
| abundance | de abundantie | ook: de hoeveelheid, de voorkomendheid | `abundance` |
| chemical evolution | de chemische evolutie |  | `chemical-evolution` |
| closed box | het gesloten-doosmodel | ? ook: het closed-box-model (Engels) | `closed-box-model` |
| instantaneous recycling | het directe hergebruik | ? ook: de instantane recycling | `instantaneous-recycling` |
| G dwarf | de G-dwerg |  | `g-dwarf` |
| G-dwarf problem | het G-dwergprobleem |  | `g-dwarf-problem` |
| far-infrared | het verre infrarood |  | `far-infrared` |
| Hα | Hα (H-alfa) |  | `h-alpha` |
| ultraviolet | het ultraviolet |  | `ultraviolet` |
| virial | het viriaal |  | `virial` |
| virial theorem | de viriaalstelling | ook: het viriaaltheorema | `virial-theorem` |
| virial equilibrium | het viriaalevenwicht |  | `virial-equilibrium` |
| power law | de machtswet |  | `power-law` |
| relaxation time | de relaxatietijd |  | `relaxation-time` |
| relaxed | gerelaxeerd |  | `relaxed` |
| coarse-grained | grofkorrelig | ? ook: grof gemiddeld, "coarse-grained" | `coarse-grained` |
| phase mixing | de fasemenging |  | `phase-mixing` |
| violent relaxation | de heftige relaxatie | ? ook: "violent relaxation" (Engels, vaak gebruikt) | `violent-relaxation` |
| Coulomb logarithm | de Coulomblogaritme |  | `coulomb-logarithm` |
| strong encounter | de sterke ontmoeting | ? ook: de nauwe ontmoeting | `strong-encounter` |
| globular cluster | de bolhoop |  | `globular-cluster` |
| axisymmetric | axiaal symmetrisch | ook: rotatiesymmetrisch | `axisymmetric` |
| spherically symmetric | bolsymmetrisch |  | `spherically-symmetric` |
| guiding centre | het gidscentrum | ? ook: het geleidingscentrum | `guiding-centre` |
| epicycle | de epicykel |  | `epicycle` |
| vertical frequency | de verticale frequentie |  | `vertical-frequency` |
| circular orbit | de cirkelbaan |  | `circular-orbit` |
| Oort constants | de constanten van Oort |  | `oort-constants` |
| galactic coordinates | de galactische coördinaten |  | `galactic-coordinates` |
| Tully–Fisher relation | de Tully-Fisherrelatie | ? spelling ook: Tully-Fisher-relatie | `tully-fisher-relation` |
| Faber–Jackson relation | de Faber-Jacksonrelatie | ? spelling ook: Faber-Jackson-relatie | `faber-jackson-relation` |
| potential–density pair | het potentiaal-dichtheidspaar |  | `potential-density-pair` |
| Mestel disc | de Mestelschijf |  | `mestel-disc` |
| surface density | de oppervlaktedichtheid |  | `surface-density` |
| Gauss's theorem | de stelling van Gauss | ook: de divergentiestelling | `gauss-theorem` |
| NFW profile | het NFW-profiel | afkorting blijft (Navarro, Frenk, White) | `nfw-profile` |
| concentration | de concentratie |  | `concentration` |
| core | de kern |  | `core` |
| core–cusp problem | het kern-piekprobleem | ? ook: het core-cuspprobleem (Engels, veel gebruikt) | `core-cusp-problem` |
| missing satellites problem | het probleem van de ontbrekende satellieten |  | `missing-satellites-problem` |
| too big to fail | het "too big to fail"-probleem | ? Engelse term gebruikelijk; ook: te groot om te falen | `too-big-to-fail` |
| diversity of shapes | de diversiteit van vormen | ook: het diversiteitsprobleem | `diversity-problem` |
| cold dark matter | de koude donkere materie |  | `cold-dark-matter` |
| hot dark matter | de hete donkere materie |  | `hot-dark-matter` |
| warm dark matter | de warme donkere materie |  | `warm-dark-matter` |
| self-interacting dark matter | de zelfwisselwerkende donkere materie | ? ook: de zelfinteragerende donkere materie | `self-interacting-dark-matter` |
| free-streaming | *free-streaming* | besluit 21; cursief, bij het eerste gebruik uitgelegd ("het vrij wegstromen van snelle deeltjes") | `free-streaming` |
| top-down | top-down | ook: van groot naar klein | `top-down` |
| bottom-up | bottom-up | ook: van klein naar groot | `bottom-up` |
| hierarchical | hiërarchisch |  | `hierarchical` |
| freeze out | uitvriezen |  | `freeze-out` |
| relic abundance | de relictabundantie | ook: de relictdichtheid | `relic-abundance` |
| relic | het relict | ook: het overblijfsel | `relic` |
| WIMP | WIMP (zwak wisselwerkend zwaar deeltje) |  | `wimp` |
| WIMP miracle | het WIMP-wonder |  | `wimp-miracle` |
| electroweak scale | de elektrozwakke schaal |  | `electroweak-scale` |
| Standard Model | het Standaardmodel | ook: het standaardmodel (kleine letter) | `standard-model` |
| quark | het quark | Engels woord blijft; ook: de quark | `quark` |
| hadron | het hadron |  | `hadron` |
| baryon | het baryon |  | `baryon` |
| meson | het meson |  | `meson` |
| positron | het positron |  | `positron` |
| halo | de halo |  | `halo` |
| turnaround | het keerpunt | ? ook: de turnaround (Engels) | `turnaround` |
| spherical collapse model | het model van bolsymmetrische ineenstorting | ook: het sferische-instortingsmodel | `spherical-collapse-model` |
| density contrast | het dichtheidscontrast |  | `density-contrast` |
| linear perturbation theory | de lineaire storingstheorie |  | `linear-perturbation-theory` |
| growing mode | de groeiende mode |  | `growing-mode` |
| growth factor | de groeifactor |  | `growth-factor` |
| Jeans instability | de Jeansinstabiliteit |  | `jeans-instability` |
| Jeans length | de Jeanslengte |  | `jeans-length` |
| Jeans mass | de Jeansmassa |  | `jeans-mass` |
| Jeans swindle | de Jeanszwendel | ? ook: "Jeans swindle" (Engels, vaak onvertaald) | `jeans-swindle` |
| Jeans equations | de vergelijkingen van Jeans |  | `jeans-equations` |
| phase-space distribution function | de faseruimteverdelingsfunctie | ook: de verdelingsfunctie in de faseruimte | `phase-space-distribution-function` |
| anisotropy parameter | de anisotropieparameter |  | `anisotropy-parameter` |
| mass–anisotropy degeneracy | de massa-anisotropieontaarding | ? ook: de massa-anisotropiedegeneratie | `mass-anisotropy-degeneracy` |
| speed of sound | de geluidssnelheid |  | `speed-of-sound` |
| Toomre criterion | het criterium van Toomre |  | `toomre-criterion` |
| Press–Schechter | Press-Schechter | als in "de Press-Schechtermethode" | `press-schechter` |
| extended Press–Schechter | het uitgebreide Press-Schechterformalisme | ook: extended Press-Schechter (Engels) | `extended-press-schechter` |
| cloud-in-cloud problem | het wolk-in-wolkprobleem |  | `cloud-in-cloud-problem` |
| halo mass function | de halomassafunctie |  | `halo-mass-function` |
| Gaussian random field | het Gaussische stochastische veld | ook: het Gaussische toevalsveld | `gaussian-random-field` |
| two-point correlation function | de tweepuntscorrelatiefunctie |  | `two-point-correlation-function` |
| bias | de *bias* | besluit 21; cursief, bij het eerste gebruik uitgelegd (vertekening) | `galaxy-bias` |
| Harrison–Zel'dovich spectrum | het spectrum van Harrison en Zel'dovich | besluit 2 | `harrison-zeldovich-spectrum` |
| primordial | primordiaal | ook: oorspronkelijk, oer- | `primordial` |
| angular power spectrum | het hoekvermogensspectrum |  | `angular-power-spectrum` |
| anisotropy | de anisotropie |  | `anisotropy` |
| primary anisotropies | de primaire anisotropieën |  | `primary-anisotropies` |
| secondary anisotropies | de secundaire anisotropieën |  | `secondary-anisotropies` |
| Sachs–Wolfe effect | het effect van Sachs en Wolfe |  | `sachs-wolfe-effect` |
| Sachs–Wolfe plateau | het plateau van Sachs en Wolfe |  | `sachs-wolfe-plateau` |
| integrated Sachs–Wolfe effect | het geïntegreerde effect van Sachs en Wolfe |  | `integrated-sachs-wolfe-effect` |
| Sunyaev–Zel'dovich effect | het effect van Sunyaev en Zel'dovich | ? spelling ook: Sunyaev-Zel'dovich-effect | `sunyaev-zeldovich-effect` |
| Silk damping | de Silkdemping |  | `silk-damping` |
| Mészáros effect | het Mészároseffect |  | `meszaros-effect` |
| baryon acoustic oscillations | de baryonische akoestische oscillaties | ook: BAO | `baryon-acoustic-oscillations` |
| acoustic peak | de akoestische piek |  | `acoustic-peak` |
| sound horizon | de geluidshorizon |  | `sound-horizon` |
| baryon loading | de baryonbelasting | ook: "baryon loading" (Engels) | `baryon-loading` |
| radiation pressure | de stralingsdruk |  | `radiation-pressure` |
| potential well | de potentiaalput |  | `potential-well` |
| gravitational redshift | de gravitationele roodverschuiving |  | `gravitational-redshift` |
| gravitational time delay | de gravitationele tijdvertraging |  | `gravitational-time-delay` |
| gravitational lensing | de zwaartekrachtlenswerking | ook: het gravitatielenseffect | `gravitational-lensing` |
| intergalactic medium | het intergalactisch medium |  | `intergalactic-medium` |
| Lyman-α | Lyman-α |  | `lyman-alpha` |
| Lyman-α forest | het Lyman-α-woud |  | `lyman-alpha-forest` |
| Lyman-limit system | het Lymanlimietsysteem |  | `lyman-limit-system` |
| column density | de kolomdichtheid |  | `column-density` |
| optical depth | de optische diepte |  | `optical-depth` |
| oscillator strength | de oscillatorsterkte |  | `oscillator-strength` |
| neutral hydrogen | het neutrale waterstof |  | `neutral-hydrogen` |
| neutral fraction | de neutrale fractie |  | `neutral-fraction` |
| photoionization | de foto-ionisatie |  | `photoionization` |
| ultraviolet background | de ultraviolette achtergrond | ook: de uv-achtergrond | `ultraviolet-background` |
| reionization | de reïonisatie |  | `reionization` |
| Gunn–Peterson trough | de trog van Gunn en Peterson | besluit 2 | `gunn-peterson-trough` |
| quasar | de quasar |  | `quasar` |
| active galactic nucleus | de actieve galactische kern | ook: AGN, de actieve sterrenstelselkern | `active-galactic-nucleus` |
| supermassive black hole | het superzware zwarte gat |  | `supermassive-black-hole` |
| accretion | de accretie |  | `accretion` |
| accretion disc | de accretieschijf |  | `accretion-disc` |
| innermost stable circular orbit | de binnenste stabiele cirkelbaan | ook: ISCO | `innermost-stable-circular-orbit` |
| Eddington luminosity | de Eddingtonlichtkracht |  | `eddington-luminosity` |
| Eddington accretion rate | de Eddingtonaccretiesnelheid |  | `eddington-accretion-rate` |
| unified model | het geünificeerde model |  | `unified-model` |
| dusty torus | de stoftorus |  | `dusty-torus` |
| broad-line region | het brede-lijnengebied | ? ook: "broad-line region" (Engels) | `broad-line-region` |
| jet | de jet |  | `jet` |
| radio galaxy | het radiostelsel |  | `radio-galaxy` |
| Seyfert galaxy | het Seyfertstelsel | besluit 1 | `seyfert-galaxy` |
| BL Lac object | het BL Lac-object | ? spelling ook: BL Lacertae-object | `bl-lac-object` |
| synchrotron radiation | de synchrotronstraling |  | `synchrotron-radiation` |
| baryon-to-photon ratio | de baryon-fotonverhouding |  | `baryon-to-photon-ratio` |
| deuterium | het deuterium |  | `deuterium` |
| deuterium bottleneck | de deuteriumflessenhals |  | `deuterium-bottleneck` |
| helium mass fraction | de heliummassafractie |  | `helium-mass-fraction` |
| mean lifetime | de gemiddelde levensduur |  | `mean-lifetime` |
| high-energy tail | de hoogenergetische staart |  | `high-energy-tail` |
| galaxy | het sterrenstelsel | besluit 12 (Claude, eigenaar controleert) | `galaxy` |
| supernova | de supernova |  | `supernova` |
| modified Newtonian dynamics | de gewijzigde newtoniaanse dynamica | afkorting MOND blijft | `mond` |
| short-ward | aan de kortegolfkant | ook: aan de blauwe kant | `short-ward` |

### Ferreras

| English | Nederlands | Note | id |
|---|---|---|---|
| galaxy cluster | de cluster van sterrenstelsels | besluit 12 (Claude, eigenaar controleert) | `galaxy-cluster` |
| intracluster medium | het intraclustermedium |  | `intracluster-medium` |
| bremsstrahlung | de remstraling | ook: bremsstrahlung (Duits) | `bremsstrahlung` |
| X-ray | de röntgenstraling | ook: de röntgenstraal | `x-ray` |
| Bullet Cluster | de Bullet Cluster | ? naam blijft; ook: de Kogelcluster | `bullet-cluster` |
| bow shock | de boegschok |  | `bow-shock` |
| velocity dispersion | de snelheidsdispersie | ook: de snelheidsspreiding | `velocity-dispersion` |
| pressure-supported | drukgedragen | ? ook: door druk ondersteund | `pressure-supported` |
| rotationally supported | rotatiegedragen | ? ook: door rotatie ondersteund | `rotationally-supported` |
| Keplerian | kepleriaans | ? ook: volgens Kepler | `keplerian` |
| isothermal sphere | de isotherme bol |  | `isothermal-sphere` |
| pseudo-isothermal sphere | de pseudo-isotherme bol |  | `pseudo-isothermal-sphere` |
| Burkert profile | het Burkertprofiel |  | `burkert-profile` |
| Einasto profile | het Einastoprofiel |  | `einasto-profile` |
| Hernquist profile | het Hernquistprofiel |  | `hernquist-profile` |
| logarithmic slope | de logaritmische helling |  | `logarithmic-slope` |
| scale radius | de schaalstraal |  | `scale-radius` |
| effective radius | de effectieve straal |  | `effective-radius` |
| splashback radius | de *splashback*-straal | besluit 21; cursief | `splashback-radius` |
| backsplash galaxy | het *backsplash*-stelsel | besluit 21; cursief (meervoud: de *backsplash*-stelsels) | `backsplash-galaxy` |
| triaxial | triaxiaal |  | `triaxial` |
| spin parameter | de spinparameter |  | `spin-parameter` |
| cosmic web | het kosmische web |  | `cosmic-web` |
| assembly bias | de *assembly bias* | besluit 21; cursief, bij het eerste gebruik uitgelegd ("een vertekening door de opbouwgeschiedenis") | `assembly-bias` |
| subhalo | de subhalo |  | `subhalo` |
| substructure | de substructuur |  | `substructure` |
| satellite galaxy | het satellietstelsel |  | `satellite-galaxy` |
| central galaxy | het centrale stelsel |  | `central-galaxy` |
| dwarf galaxy | het dwergstelsel |  | `dwarf-galaxy` |
| low surface brightness galaxy | het stelsel met lage oppervlaktehelderheid | ook: LSB-stelsel | `low-surface-brightness-galaxy` |
| mass-to-light ratio | de massa-lichtverhouding |  | `mass-to-light-ratio` |
| maximal disc | de maximale schijf |  | `maximal-disc` |
| dex | dex | afkorting blijft (decimale exponent) | `dex` |
| age–metallicity degeneracy | de leeftijd-metalliciteitontaarding | ? ook: de leeftijd-metalliciteitdegeneratie | `age-metallicity-degeneracy` |
| top-heavy | topzwaar |  | `top-heavy` |
| colour–magnitude diagram | het kleur-magnitudediagram | ook: het kleur-helderheidsdiagram | `colour-magnitude-diagram` |
| blue cloud | de blauwe wolk |  | `blue-cloud` |
| red sequence | de rode reeks | ? ook: "red sequence" (Engels) | `red-sequence` |
| downsizing | de downsizing | ? Engelse term gebruikelijk; ook: de omgekeerde massavolgorde | `downsizing` |
| feedback | de terugkoppeling | ook: de feedback (Engels, veel gebruikt) | `feedback` |
| overcooling problem | het overkoelingsprobleem |  | `overcooling-problem` |
| hot-mode accretion | de accretie in de hete modus | ? ook: hete accretie, "hot-mode"-accretie | `hot-mode-accretion` |
| smooth accretion | de gelijkmatige accretie | ook: de gladde accretie | `smooth-accretion` |
| Bondi accretion | de Bondi-accretie |  | `bondi-accretion` |
| radius of influence | de invloedsstraal |  | `radius-of-influence` |
| coevolution | de co-evolutie |  | `coevolution` |
| subgrid physics | de subgridfysica |  | `subgrid-physics` |
| hydrodynamic | hydrodynamisch |  | `hydrodynamic` |
| N-body simulation | de N-deeltjessimulatie | ? ook: de N-lichamensimulatie | `n-body-simulation` |
| softening length | de verzachtingslengte |  | `softening-length` |
| Plummer sphere | de Plummerbol |  | `plummer-sphere` |
| tree code | de boomcode | ? ook: de tree-code (Engels) | `tree-code` |
| periodic boundaries | de periodieke randvoorwaarden |  | `periodic-boundaries` |
| zoom-in simulation | de zoomsimulatie | ? ook: de inzoomsimulatie | `zoom-in-simulation` |
| semi-analytic model | het semianalytische model |  | `semi-analytic-model` |
| merger tree | de samensmeltingsboom | ? ook: de "merger tree" (Engels) | `merger-tree` |
| galaxy stellar mass function | de stellaire massafunctie van sterrenstelsels |  | `galaxy-stellar-mass-function` |
| abundance matching | de abundantiekoppeling | ? ook: "abundance matching" (Engels, gebruikelijk) | `abundance-matching` |
| halo occupation distribution | de halobezettingsverdeling | ook: HOD | `halo-occupation-distribution` |
| 1-halo term | de 1-haloterm |  | `one-halo-term` |
| fossil group | de fossiele groep |  | `fossil-group` |
| strong lensing | de sterke lenswerking |  | `strong-lensing` |
| weak lensing | de zwakke lenswerking |  | `weak-lensing` |
| microlensing | de microlenswerking |  | `microlensing` |
| Einstein ring | de Einsteinring |  | `einstein-ring` |
| Einstein radius | de Einsteinstraal |  | `einstein-radius` |
| lens equation | de lensvergelijking |  | `lens-equation` |
| lensing potential | de lenspotentiaal |  | `lensing-potential` |
| convergence | de convergentie |  | `convergence-lensing` |
| shear | de afschuiving | ook: de shear (Engels, veel gebruikt) | `shear` |
| magnification | de vergroting |  | `magnification` |
| caustic | de caustica | meervoud: de caustica's; ook: de brandlijn | `caustic` |
| achromatic | achromatisch |  | `achromatic` |
| MACHO | MACHO (zwaar compact halo-object) |  | `macho` |
| primordial black hole | het primordiale zwarte gat | ook: het oer-zwarte gat | `primordial-black-hole` |
| planetary nebula | de planetaire nevel |  | `planetary-nebula` |
| red giant | de rode reus |  | `red-giant` |
| long-slit spectroscopy | de langespleetspectroscopie | ? ook: de spectroscopie met lange spleet | `long-slit-spectroscopy` |
| integral field unit | de integraalveldspectrograaf | ? ook: "integral field unit" (Engels), IFU | `integral-field-unit` |
| in quadrature | kwadratisch opgeteld |  | `in-quadrature` |
| baryonic Tully–Fisher relation | de baryonische Tully-Fisherrelatie | ? spelling ook: Tully-Fisher-relatie | `baryonic-tully-fisher-relation` |
| radial acceleration relation | de radiale-versnellingsrelatie |  | `radial-acceleration-relation` |
| interpolating function | de interpolatiefunctie |  | `interpolating-function` |
| AQUAL | AQUAL | afkorting blijft (A QUAdratic Lagrangian) | `aqual` |
| TeVeS | TeVeS (tensor-vector-scalartheorie) |  | `teves` |
| emergent gravity | de emergente zwaartekracht |  | `emergent-gravity` |
| sterile neutrino | het steriele neutrino |  | `sterile-neutrino` |
| cosmic neutrino background | de kosmische neutrinoachtergrond |  | `cosmic-neutrino-background` |
| baryogenesis | de baryogenese |  | `baryogenesis` |
| CP symmetry | de CP-symmetrie |  | `cp-symmetry` |
| axion | het axion |  | `axion` |
| Nambu–Goldstone mode | de bosonen van Nambu en Goldstone | besluit 2 | `nambu-goldstone-mode` |
| neutralino | het neutralino |  | `neutralino` |
| lightest supersymmetric particle | het lichtste supersymmetrische deeltje | ook: LSP | `lightest-supersymmetric-particle` |
| R-parity | de R-pariteit |  | `r-parity` |
| superpartner | de superpartner |  | `superpartner` |
| WIMPless miracle | het WIMP-loze wonder |  | `wimpless-miracle` |
| haloscope | de haloscoop |  | `haloscope` |
| direct detection | de directe detectie |  | `direct-detection` |
| spin-independent | spinonafhankelijk |  | `spin-independent` |
| annual modulation | de jaarlijkse modulatie |  | `annual-modulation` |
| scintillation | de scintillatie |  | `scintillation` |
| neutrino floor | de neutrinovloer | ? ook: "neutrino floor" (Engels) | `neutrino-floor` |
| Cherenkov telescope | de Cherenkovtelescoop | ? ook: Cherenkov-telescoop | `cherenkov-telescope` |
| missing energy | de ontbrekende energie |  | `missing-energy` |
| luminosity | de lichtkracht |  | `luminosity` |
| polytrope | de polytroop |  | `polytrope` |
| Lane–Emden equation | de vergelijking van Lane en Emden | besluit 2 | `lane-emden-equation` |
| fuzzy dark matter | *fuzzy dark matter* | besluit 21; cursief, bij het eerste gebruik uitgelegd ("wazige donkere materie") | `fuzzy-dark-matter` |
| dark galaxy | het donkere stelsel |  | `dark-galaxy` |
| galaxy formation | de vorming van sterrenstelsels | ook: de stelselvorming | `galaxy-formation` |
| matter power spectrum | het materievermogensspectrum |  | `matter-power-spectrum` |
| dynamical equilibrium | het dynamisch evenwicht |  | `dynamical-equilibrium` |
| particle–particle method | de deeltje-deeltjemethode | ? ook: PP-methode | `particle-particle-method` |
| particle–mesh method | de deeltje-roostermethode | ? ook: PM-methode | `particle-mesh-method` |
| helioscope | de helioscoop |  | `helioscope` |
| axion-like particle | het axionachtige deeltje | ook: ALP | `axion-like-particle` |

### 8.962

| English | Nederlands | Note | id |
|---|---|---|---|
| tensor | de tensor |  | `tensor` |
| one-form | de één-vorm | besluit 14 (eigenaar, 2026-12-04) | `one-form` |
| gradient one-form | de gradiënt-één-vorm | besluit 14 | `gradient-one-form` |
| manifold | de variëteit |  | `manifold` |
| four-velocity | de viersnelheid |  | `four-velocity` |
| four-momentum | de vierimpuls |  | `four-momentum` |
| four-acceleration | de vierversnelling |  | `four-acceleration` |
| coordinate basis | de coördinaatbasis |  | `coordinate-basis` |
| orthonormal basis | de orthonormale basis |  | `orthonormal-basis` |
| inverse metric | de inverse metriek |  | `inverse-metric` |
| raising and lowering indices | het verhogen en verlagen van indices |  | `raising-and-lowering-indices` |
| free index | de vrije index |  | `free-index` |
| dummy index | de dummy-index | ? ook: de sommatie-index, de stomme index | `dummy-index` |
| contraction | de contractie |  | `contraction` |
| symmetrisation | de symmetrisatie |  | `symmetrisation` |
| antisymmetrisation | de antisymmetrisatie |  | `antisymmetrisation` |
| centre-of-momentum frame | het impulsmiddelpuntstelsel | ? ook: het zwaartepuntstelsel, het CM-stelsel | `centre-of-momentum-frame` |
| stress–energy tensor | de energie-impulstensor |  | `stress-energy-tensor` |
| perfect fluid | de perfecte vloeistof | ook: de ideale vloeistof | `perfect-fluid` |
| equation of state | de toestandsvergelijking |  | `equation-of-state` |
| local Lorentz frame | het lokale Lorentzstelsel |  | `local-lorentz-frame` |
| freely falling frame | het vrij vallende stelsel |  | `freely-falling-frame` |
| Einstein equivalence principle | het equivalentieprincipe van Einstein |  | `einstein-equivalence-principle` |
| minimal coupling principle | het principe van minimale koppeling |  | `minimal-coupling-principle` |
| covariant derivative | de covariante afgeleide |  | `covariant-derivative` |
| connection | de connectie | besluit 14 (Claude, eigenaar controleert) | `connection` |
| metric compatible | metriekcompatibel | ook: verenigbaar met de metriek | `metric-compatible` |
| tensor density | de tensordichtheid |  | `tensor-density` |
| Levi-Civita symbol | het Levi-Civitasymbool |  | `levi-civita-symbol` |
| Levi-Civita tensor | de Levi-Civitatensor |  | `levi-civita-tensor` |
| parallel transport | het parallel transport | ook: de parallelverplaatsing | `parallel-transport` |
| affine parameter | de affiene parameter |  | `affine-parameter` |
| Lie derivative | de Lie-afgeleide |  | `lie-derivative` |
| Killing vector | de Killingvector |  | `killing-vector` |
| Killing's equation | de vergelijking van Killing |  | `killings-equation` |
| Killing tensor | de Killingtensor |  | `killing-tensor` |
| Riemann tensor | de Riemanntensor | ook: de krommingstensor | `riemann-tensor` |
| holonomy | de holonomie |  | `holonomy` |
| Ricci tensor | de Riccitensor |  | `ricci-tensor` |
| Ricci scalar | de Ricciscalar | ook: de scalaire kromming | `ricci-scalar` |
| Einstein tensor | de Einsteintensor |  | `einstein-tensor` |
| Weyl tensor | de Weyltensor |  | `weyl-tensor` |
| Bianchi identity | de Bianchi-identiteit |  | `bianchi-identity` |
| geodesic deviation | de geodetische deviatie | ook: de geodetische afwijking | `geodesic-deviation` |
| trace-reversed | met omgekeerd spoor | nooit "spoor-omgekeerd"; werkwoord: het spoor omkeren | `trace-reversed` |
| Riemann normal coordinates | de Riemann-normaalcoördinaten |  | `riemann-normal-coordinates` |
| Fermi normal coordinates | de Ferminormaalcoördinaten |  | `fermi-normal-coordinates` |
| Einstein–Hilbert action | de werking van Einstein en Hilbert | besluit 2, 9 | `einstein-hilbert-action` |
| Palatini variation | de Palatinivariatie |  | `palatini-variation` |
| scalar-tensor theory | de scalair-tensortheorie |  | `scalar-tensor-theory` |
| Klein–Gordon equation | de Klein-Gordonvergelijking | ? spelling ook: Klein-Gordon-vergelijking | `klein-gordon-equation` |
| asymptotically flat | asymptotisch vlak |  | `asymptotically-flat` |
| Schwarzschild metric | de Schwarzschildmetriek | ook: de metriek van Schwarzschild | `schwarzschild-metric` |
| Schwarzschild coordinates | de Schwarzschildcoördinaten |  | `schwarzschild-coordinates` |
| isotropic coordinates | de isotrope coördinaten |  | `isotropic-coordinates` |
| areal radius | de oppervlaktestraal | ? geen vaste term | `areal-radius` |
| Birkhoff's theorem | de stelling van Birkhoff |  | `birkhoffs-theorem` |
| Tolman–Oppenheimer–Volkoff equations | de Tolman-Oppenheimer-Volkoffvergelijkingen | ? ook: de TOV-vergelijkingen | `tov-equations` |
| mass function | de massafunctie |  | `mass-function` |
| polytrope | de polytroop |  | `polytrope` |
| Buchdahl's theorem | de stelling van Buchdahl |  | `buchdahls-theorem` |
| Kretschmann scalar | de Kretschmannscalar |  | `kretschmann-scalar` |
| coordinate singularity | de coördinaatsingulariteit |  | `coordinate-singularity` |
| black hole | het zwarte gat |  | `black-hole` |
| event horizon | de waarnemingshorizon | besluit 11 (Claude, eigenaar controleert) | `event-horizon` |
| neutron star | de neutronenster |  | `neutron-star` |
| tortoise coordinate | de schildpadcoördinaat | ? ook: "tortoise coordinate" (Engels) | `tortoise-coordinate` |
| Eddington–Finkelstein coordinates | de Eddington-Finkelsteincoördinaten | ? spelling ook: Eddington-Finkelstein-coördinaten | `eddington-finkelstein-coordinates` |
| Penrose diagram | het Penrosediagram |  | `penrose-diagram` |
| Kerr metric | de Kerrmetriek |  | `kerr-metric` |
| Kerr–Newman metric | de Kerr-Newmanmetriek | ? spelling ook: Kerr-Newman-metriek | `kerr-newman-metric` |
| Reissner–Nordström metric | de Reissner-Nordströmmetriek | ? spelling ook: Reissner-Nordström-metriek | `reissner-nordstrom-metric` |
| naked singularity | de naakte singulariteit |  | `naked-singularity` |
| no-hair theorem | het no-hairtheorema | ? ook: de "geen haar"-stelling | `no-hair-theorem` |
| Price's theorem | de stelling van Price |  | `prices-theorem` |
| frame dragging | het meesleuren van inertiaalstelsels | ? ook: frame dragging (Engels), het Lense-Thirring-effect | `frame-dragging` |
| gravitomagnetism | het gravitomagnetisme |  | `gravitomagnetism` |
| gravitoelectric | gravito-elektrisch |  | `gravitoelectric` |
| photon orbit | de fotonbaan | ook: de fotonsfeer | `photon-orbit` |
| innermost stable circular orbit | de binnenste stabiele cirkelbaan | ook: ISCO | `innermost-stable-circular-orbit` |
| Event Horizon Telescope | Event Horizon Telescope | naam blijft | `event-horizon-telescope` |
| linearized gravity | de gelineariseerde zwaartekracht |  | `linearized-gravity` |
| Newtonian limit | de newtoniaanse limiet |  | `newtonian-limit` |
| transverse-traceless gauge | de transversaal-spoorloze ijk | ? ook: de TT-ijk | `transverse-traceless-gauge` |
| quadrupole moment | het quadrupoolmoment |  | `quadrupole-moment` |
| quadrupole formula | de quadrupoolformule |  | `quadrupole-formula` |
| projection tensor | de projectietensor |  | `projection-tensor` |
| tensor virial theorem | de tensorviriaalstelling |  | `tensor-virial-theorem` |
| Isaacson tensor | de Isaacsontensor |  | `isaacson-tensor` |
| chirp | de chirp | ? Engels woord gebruikelijk; ook: het tsjilpsignaal | `chirp` |
| standard siren | de standaardsirene |  | `standard-siren` |
| test body | het testdeeltje | ook: het proefdeeltje | `test-body` |
| maximally symmetric space | de maximaal symmetrische ruimte |  | `maximally-symmetric-space` |
| FRW | FRW (Friedmann-Robertson-Walker) | als in "het FRW-heelal", "de FRW-metriek" | `frw` |
| dipole | de dipool |  | `dipole` |
| curvature density | de krommingsdichtheid |  | `curvature-density` |
| standard ruler | de standaardmaatlat | ook: de standaardliniaal | `standard-ruler` |
| angular diameter distance | de hoekdiameterafstand | besluit 13 (Claude, eigenaar controleert) | `angular-diameter-distance` |
| proper-motion distance | de eigenbewegingsafstand |  | `proper-motion-distance` |
| Einstein synchronisation | de Einsteinsynchronisatie |  | `einstein-synchronisation` |
| weight | de zwaartekracht | besluit 24 (Claude, eigenaar controleert): "het gewicht" alleen voor de kracht op een ondersteuning of wat een weegschaal aangeeft | `weight` |
| radiation-dominated | stralingsgedomineerd |  | `radiation-dominated` |
| causal structure | de causale structuur |  | `causal-structure` |
| tensor product | het tensorproduct |  | `tensor-product` |
| quadrupole | de quadrupool |  | `quadrupole` |

### academic

| English | Nederlands | Note | id |
|---|---|---|---|
| isotropic | isotroop |  | `isotropic` |
| homogeneous | homogeen | lineaire vergelijking: homogeen | `homogeneous` |
| a priori | a priori |  | `a-priori` |
| abbreviation | de afkorting |  | `abbreviation` |
| abstract | abstract |  | `abstract` |
| abuse of notation | het notatiemisbruik | ? ook: de slordige notatie | `abuse-of-notation` |
| accounts for | verklaren | ook: voor zijn rekening nemen, goed zijn voor, rekening houden met | `accounts-for` |
| accuracy | de nauwkeurigheid | ? metrologie: de juistheid (tegenover precisie) | `accuracy` |
| ad hoc | ad hoc |  | `ad-hoc` |
| aesthetic | esthetisch |  | `aesthetic` |
| ambiguous | dubbelzinnig | ook: ambigu | `ambiguous` |
| analogue | het analogon | ook: de tegenhanger | `analogue` |
| analogy | de analogie |  | `analogy` |
| anomaly | de anomalie |  | `anomaly` |
| ansatz | de ansatz | Duits woord, ook in het Nederlands gebruikt; ook: de proefoplossing | `ansatz` |
| appreciable | merkbaar | ook: aanzienlijk | `appreciable` |
| approximation | de benadering |  | `approximation` |
| arbitrary | willekeurig |  | `arbitrary` |
| arcane | duister | ook: esoterisch | `arcane` |
| arguably | misschien wel | ook: je kunt stellen dat | `arguably` |
| argument | de redenering | ook: het argument | `argument` |
| arXiv | arXiv | naam blijft | `arxiv` |
| assumption | de aanname |  | `assumption` |
| at face value | zonder meer | ook: letterlijk, voor waar aannemen | `at-face-value` |
| auxiliary | hulp- | als in hulpvariabele, hulpfunctie | `auxiliary` |
| averages out | uitmiddelen |  | `averages-out` |
| axiom | het axioma |  | `axiom` |
| benchmark | de maatstaf | ook: het referentiepunt | `benchmark` |
| blow up | onbegrensd groeien | ook: naar oneindig gaan, exploderen | `blow-up` |
| bookkeeping | de boekhouding |  | `bookkeeping` |
| borderline | het grensgeval | bijvoeglijk: grens- | `borderline` |
| brute force | de brute kracht | ook: met brute rekenkracht | `brute-force` |
| by a factor of | met een factor |  | `by-a-factor-of` |
| by assumption | per aanname | ook: volgens de aanname | `by-assumption` |
| by construction | per constructie |  | `by-construction` |
| by definition | per definitie |  | `by-definition` |
| by eye | op het oog |  | `by-eye` |
| by hand | met de hand | ook: uit de hand | `by-hand` |
| calibrate | kalibreren | ook: ijken | `calibrate` |
| carries over | ook gelden | ook: overgaan op, doorwerken | `carries-over` |
| cartoon | de schets | ook: het vereenvoudigde plaatje | `cartoon` |
| caveat | het voorbehoud | ook: de kanttekening | `caveat` |
| citation | de bronvermelding | ook: de verwijzing | `citation` |
| clear-cut | eenduidig | ook: duidelijk afgebakend | `clear-cut` |
| coincidence | het toeval | ook: de toevallige overeenkomst | `coincidence` |
| comes down to | neerkomen op |  | `comes-down-to` |
| comparable | vergelijkbaar |  | `comparable` |
| compelling | overtuigend |  | `compelling` |
| conceivable | denkbaar |  | `conceivable` |
| conceptual | conceptueel |  | `conceptual` |
| conclusive | doorslaggevend | ook: sluitend | `conclusive` |
| conjecture | het vermoeden |  | `conjecture` |
| consistent | consistent | ook: in overeenstemming met | `consistent` |
| conspire | samenspannen |  | `conspire` |
| contrived | gekunsteld | ook: gezocht | `contrived` |
| controversial | omstreden | ook: controversieel | `controversial` |
| convention | de conventie | ook: de afspraak | `convention` |
| conventional | gebruikelijk | ook: conventioneel | `conventional` |
| converse | de omkering | ook: het omgekeerde | `converse` |
| conversely | omgekeerd |  | `conversely` |
| corollary | het gevolg | ook: het corollarium | `corollary` |
| counter-intuitive | contra-intuïtief |  | `counter-intuitive` |
| counterexample | het tegenvoorbeeld |  | `counterexample` |
| counterpart | de tegenhanger |  | `counterpart` |
| criterion | het criterium |  | `criterion` |
| crude | grof | ook: ruw | `crude` |
| debate | het debat | ook: de discussie | `debate` |
| deceptively | bedrieglijk |  | `deceptively` |
| deduce | afleiden | ook: concluderen | `deduce` |
| delicate | delicaat | ook: subtiel, precair | `delicate` |
| denote | aanduiden | ook: voorstellen | `denote` |
| derive | afleiden |  | `derive` |
| dies out | uitdoven | ook: wegsterven | `dies-out` |
| discrepancy | de discrepantie | ook: het verschil | `discrepancy` |
| dominate | domineren |  | `dominate` |
| drops out | wegvallen |  | `drops-out` |
| e.g. | bijvoorbeeld | volgens STIJL altijd uitgeschreven, nooit "bijv." | `e-g` |
| educated guess | de onderbouwde schatting | ook: de weloverwogen gok | `educated-guess` |
| effectively | in feite | ook: feitelijk, effectief | `effectively` |
| elegant | elegant |  | `elegant` |
| elephant in the room | de olifant in de kamer |  | `elephant-in-the-room` |
| emergent | emergent |  | `emergent` |
| empirical | empirisch |  | `empirical` |
| Eq. | vgl. | ? "vgl." betekent ook "vergelijk"; STIJL: liever "vergelijking" voluit | `eq-abbreviation` |
| error | de fout | ook: de meetfout, de afwijking | `error` |
| et al. | et al. | blijft | `et-al` |
| etc. | enzovoort | volgens STIJL uitgeschreven, niet "enz." | `etc` |
| exhaustive | uitputtend | ook: volledig | `exhaustive` |
| exotic | exotisch |  | `exotic` |
| explicit | expliciet |  | `explicit` |
| extrapolate | extrapoleren |  | `extrapolate` |
| extrinsic | extrinsiek |  | `extrinsic` |
| falls off | afnemen |  | `falls-off` |
| falsify | falsifiëren | ook: weerleggen | `falsify` |
| far-fetched | vergezocht |  | `far-fetched` |
| fiducial | referentie- | ? ook: fiduciair; als in referentiemodel, referentiewaarde | `fiducial` |
| Fig. | fig. | ? ook: figuur voluit (STIJL: afkortingen vermijden) | `fig-abbreviation` |
| first principles | de grondbeginselen | ook: "uit eerste principes" | `first-principles` |
| footing | de basis | "op gelijke voet" | `footing` |
| for all practical purposes | in de praktijk | ook: voor alle praktische doeleinden | `for-all-practical-purposes` |
| formalism | het formalisme |  | `formalism` |
| formally | formeel |  | `formally` |
| framework | het raamwerk | ook: het kader | `framework` |
| fruitful | vruchtbaar |  | `fruitful` |
| fudge factor | de correctiefactor | ? ook: de smokkelfactor, de fudgefactor | `fudge-factor` |
| generality | de algemeenheid |  | `generality` |
| generic | generiek | ook: algemeen | `generic` |
| glib | oppervlakkig | ook: te gemakkelijk | `glib` |
| hand-waving | het handwapperen | ? ook: de losse redenering, "met de handen wapperen" | `hand-waving` |
| hedging | het indekken | ook: voorzichtig formuleren | `hedging` |
| hence | dus | ook: daarom, vandaar | `hence` |
| heuristic | heuristisch | zelfstandig naamwoord: de heuristiek | `heuristic` |
| hindsight | de wijsheid achteraf |  | `hindsight` |
| hypothesis | de hypothese |  | `hypothesis` |
| hypothetical | hypothetisch |  | `hypothetical` |
| i.e. | dat wil zeggen | volgens STIJL uitgeschreven, nooit "d.w.z." | `i-e` |
| idealised | geïdealiseerd |  | `idealised` |
| identically | identiek |  | `identically` |
| ill-defined | slecht gedefinieerd | ook: niet goed gedefinieerd | `ill-defined` |
| illuminating | verhelderend |  | `illuminating` |
| implicit | impliciet |  | `implicit` |
| imprint | de afdruk | ook: de stempel | `imprint` |
| in a nutshell | in een notendop |  | `in-a-nutshell` |
| in a sense | in zekere zin |  | `in-a-sense` |
| in disguise | in vermomming | ook: verkapt | `in-disguise` |
| in effect | in feite | ook: in wezen | `in-effect` |
| in passing | terloops |  | `in-passing` |
| in practice | in de praktijk |  | `in-practice` |
| in principle | in principe |  | `in-principle` |
| in the spirit of | in de geest van |  | `in-the-spirit-of` |
| in turn | op zijn beurt | ook: achtereenvolgens | `in-turn` |
| infer | afleiden | ook: concluderen | `infer` |
| ingredient | het ingrediënt | ook: de bouwsteen | `ingredient` |
| insight | het inzicht |  | `insight` |
| instructive | leerzaam |  | `instructive` |
| interpolate | interpoleren |  | `interpolate` |
| intrinsic | intrinsiek |  | `intrinsic` |
| intuition | de intuïtie |  | `intuition` |
| intuitive | intuïtief |  | `intuitive` |
| iterate | itereren | ook: herhalen | `iterate` |
| kills | nul maken | ? jargon; ook: wegwerken | `kills` |
| laborious | bewerkelijk | ook: moeizaam | `laborious` |
| latter | de laatste | ook: laatstgenoemd | `latter` |
| leading order | de laagste orde | ? ook: de leidende orde, "in eerste benadering" | `leading-order` |
| legitimate | legitiem | ook: toegestaan | `legitimate` |
| lemma | het lemma | ook: de hulpstelling | `lemma` |
| levels off | afvlakken |  | `levels-off` |
| likewise | evenzo | ook: eveneens | `likewise` |
| limiting case | het grensgeval | ook: het limietgeval | `limiting-case` |
| literature | de literatuur | ook: de vakliteratuur | `literature` |
| machinery | het wiskundig apparaat | ook: het instrumentarium | `machinery` |
| manifestly | duidelijk | ook: zichtbaar; "manifest covariant" | `manifestly` |
| massage | omwerken | ? ook: herschrijven; jargon: masseren | `massage` |
| mechanism | het mechanisme |  | `mechanism` |
| messy | rommelig | ook: bewerkelijk | `messy` |
| midterm | de tussentoets | ook: het deeltentamen | `midterm` |
| miracle | het wonder |  | `miracle` |
| misbehave | zich slecht gedragen | ook: ontsporen | `misbehave` |
| misprint | de drukfout |  | `misprint` |
| MIT | MIT (Massachusetts Institute of Technology) | naam blijft | `mit` |
| model | het model |  | `model` |
| moral | de moraal | ook: de les | `moral` |
| moreover | bovendien |  | `moreover` |
| motivate | motiveren | ook: onderbouwen | `motivate` |
| naive | naïef |  | `naive` |
| namely | namelijk |  | `namely` |
| neglect | verwaarlozen |  | `neglect` |
| negligible | verwaarloosbaar |  | `negligible` |
| no accident | geen toeval |  | `no-accident` |
| non-trivial | niet-triviaal |  | `non-trivial` |
| notation | de notatie |  | `notation` |
| notion | het begrip | ook: de notie | `notion` |
| numerically | numeriek |  | `numerically` |
| objection | het bezwaar | ook: de tegenwerping | `objection` |
| OCW | OpenCourseWare | besluit 23 (Claude, eigenaar controleert) | `ocw` |
| of order | van de orde van |  | `of-order` |
| on paper | op papier |  | `on-paper` |
| on the nose | precies | ook: exact goed | `on-the-nose` |
| onset | het begin | ook: het intreden | `onset` |
| open question | de open vraag |  | `open-question` |
| order of magnitude | de orde van grootte |  | `order-of-magnitude` |
| p. | p. | ? ook: blz.; pp. wordt ook gebruikt | `page-abbreviation` |
| paradigm | het paradigma |  | `paradigm` |
| paradox | de paradox |  | `paradox` |
| pathological | pathologisch |  | `pathological` |
| payoff | de opbrengst | ook: de beloning | `payoff` |
| pedant | de muggenzifter | ook: de pedant | `pedant` |
| phenomenological | fenomenologisch |  | `phenomenological` |
| phenomenon | het verschijnsel | ook: het fenomeen | `phenomenon` |
| pin down | vastleggen |  | `pin-down` |
| pitfall | de valkuil |  | `pitfall` |
| placeholder | de plaatshouder |  | `placeholder` |
| plausible | aannemelijk | ook: plausibel | `plausible` |
| plug in | invullen | ook: substitueren | `plug-in` |
| postulate | het postulaat |  | `postulate` |
| precision | de precisie |  | `precision` |
| preliminary | voorlopig | ook: inleidend | `preliminary` |
| preprint | de preprint |  | `preprint` |
| prerequisite | de voorkennis | ? ook: de vereiste, de voorwaarde | `prerequisite` |
| presumably | vermoedelijk |  | `presumably` |
| privileged | bevoorrecht | ook: voorkeurs- | `privileged` |
| problem set | de opgavenset | volgens STIJL | `problem-set` |
| proponent | de voorstander |  | `proponent` |
| provisional | voorlopig |  | `provisional` |
| punch line | de clou | ook: de pointe | `punch-line` |
| qualitative | kwalitatief |  | `qualitative` |
| quantify | kwantificeren |  | `quantify` |
| quantitative | kwantitatief |  | `quantitative` |
| read off | aflezen |  | `read-off` |
| rebuttal | de weerlegging | ook: het weerwoord | `rebuttal` |
| recap | de samenvatting | ook: de herhaling | `recap` |
| recipe | het recept |  | `recipe` |
| recitation | het werkcollege |  | `recitation` |
| redundant | overbodig | ook: redundant | `redundant` |
| refute | weerleggen |  | `refute` |
| regime | het regime | ook: het gebied | `regime` |
| reminiscent | doen denken aan |  | `reminiscent` |
| respectively | respectievelijk |  | `respectively` |
| retraction | de intrekking |  | `retraction` |
| rigorous | rigoureus | ook: streng (bewijs) | `rigorous` |
| robust | robuust |  | `robust` |
| rough estimate | de ruwe schatting |  | `rough-estimate` |
| rule of thumb | de vuistregel |  | `rule-of-thumb` |
| rule out | uitsluiten |  | `rule-out` |
| sanity check | de plausibiliteitscontrole | ? ook: de controle, de check | `sanity-check` |
| satisfy | voldoen aan |  | `satisfy` |
| scenario | het scenario |  | `scenario` |
| sceptic | de scepticus |  | `sceptic` |
| schematic | schematisch |  | `schematic` |
| self-consistent | zelfconsistent |  | `self-consistent` |
| self-evident | vanzelfsprekend |  | `self-evident` |
| shorthand | de verkorte schrijfwijze | ook: de afkorting | `shorthand` |
| significant | significant | ook: aanzienlijk | `significant` |
| singles out | eruit lichten | ook: onderscheiden | `singles-out` |
| sledgehammer | de voorhamer | uitdrukking: met een kanon op een mug schieten | `sledgehammer` |
| small print | de kleine lettertjes |  | `small-print` |
| smoking gun | het doorslaggevende bewijs | ? ook: het onomstotelijke bewijs, "het rokende pistool" | `smoking-gun` |
| special case | het speciale geval | ook: het bijzondere geval | `special-case` |
| speculative | speculatief |  | `speculative` |
| spell out | uitschrijven |  | `spell-out` |
| stand-in | de vervanger | ook: de plaatsvervanger | `stand-in` |
| stringent | streng |  | `stringent` |
| substantial | aanzienlijk | ook: substantieel | `substantial` |
| subtle | subtiel |  | `subtle` |
| suggestive | suggestief |  | `suggestive` |
| synopsis | het overzicht | ook: de synopsis | `synopsis` |
| systematic | systematisch |  | `systematic` |
| systematics | de systematische fouten | ook: de systematische onzekerheden | `systematics` |
| take-home message | de kernboodschap |  | `take-home-message` |
| tautology | de tautologie |  | `tautology` |
| tedious | omslachtig | ook: saai, langdradig | `tedious` |
| tentative | voorzichtig | ook: voorlopig | `tentative` |
| terminology | de terminologie |  | `terminology` |
| testable | toetsbaar |  | `testable` |
| theory | de theorie |  | `theory` |
| thesis | het proefschrift | ? masterniveau: de scriptie | `thesis` |
| thought experiment | het gedachte-experiment |  | `thought-experiment` |
| thus | dus | ook: zo | `thus` |
| to first order | in eerste orde |  | `to-first-order` |
| to within | tot op | als in "tot op 1 procent"; ook: op ... na | `to-within` |
| toolkit | de gereedschapskist |  | `toolkit` |
| toy model | het speelgoedmodel | ook: Engels "toy model", het vereenvoudigde model | `toy-model` |
| trade-off | de afweging | ook: het compromis | `trade-off` |
| transcript | het transcript | ook: de uitgeschreven tekst | `transcript` |
| treatise | de verhandeling |  | `treatise` |
| trivial | triviaal |  | `trivial` |
| typo | de tikfout | ook: de typefout | `typo` |
| unambiguous | eenduidig |  | `unambiguous` |
| underpin | onderbouwen | ook: ten grondslag liggen aan | `underpin` |
| unphysical | onfysisch | ? ook: niet-fysisch | `unphysical` |
| unproven | onbewezen |  | `unproven` |
| untenable | onhoudbaar |  | `untenable` |
| up to a constant | op een constante na |  | `up-to` |
| valid | geldig |  | `valid` |
| vanish | verdwijnen | ook: nul worden | `vanish` |
| verdict | het oordeel | ook: het eindoordeel | `verdict` |
| versus | versus | ook: tegenover, vergeleken met | `versus` |
| via | via |  | `via` |
| vice versa | omgekeerd | ook: vice versa | `vice-versa` |
| vindicated | in het gelijk gesteld |  | `vindicated` |
| well-behaved | netjes | ? ook: goedaardig, "een nette functie" | `well-behaved` |
| well-defined | welgedefinieerd | ook: goed gedefinieerd | `well-defined` |
| whereas | terwijl | ook: daarentegen | `whereas` |
| without loss of generality | zonder verlies van algemeenheid |  | `without-loss-of-generality` |
| workhorse | het werkpaard |  | `workhorse` |
| yield | opleveren | chemische evolutie: de opbrengst | `yield` |

## Account A additions

| English | Nederlands | Note | Page |
|---|---|---|---|
| recession velocity | de terugwijksnelheid | | horizon-distance |
| figure of merit | de maatstaf | | horizon-distance |
| coordinate velocity of light | de coördinatensnelheid van het licht | | horizon-distance |
| Hubble expansion rate | de Hubbleparameter | decision 16; not "uitdijingstempo van Hubble" | anthropic-multiverse |
| spectral tilt | de kanteling (tilt) | not "helling" (= slope) | inflation-overview |
| dashed / dotted (curve in a caption) | gestreept / gestippeld | | eternal-inflation |
| top quark | de topquark | | anthropic-multiverse |
| quantum gravity | de quantumzwaartekracht | decision 3 | eternal-inflation |
| prequel | de voorgeschiedenis | | inflation-overview |
| inflating, to inflate | inflerend, infleren | | eternal-inflation |
| Doppler shift | de Dopplerverschuiving | decision 1; also "Dopplerroodverschuiving" | doppler-effect |
| explanation of last resort | de verklaring als laatste redmiddel | | anthropic-multiverse |
| half-life | de halveringstijd | | eternal-inflation |
| doubling time | de verdubbelingstijd | | eternal-inflation |
| frame (of reference) | het stelsel (frame) | | doppler-effect |
| peculiar motion / velocity | de pekuliaire beweging / snelheid | not "eigenbeweging" (= proper motion) | cosmological-redshift |
| steady-state theory | de steady-statetheorie | not "stationaire toestand" (a state) | homogeneous-expansion |
| extra-credit problem | de bonusopgave | | cosmological-redshift |
| curvature constant | de krommingsconstante | | friedmann-equation |
| stellar evolution | de sterevolutie | | age-of-the-universe |
| expansion speed (ȧ) | de uitdijingssnelheid | a speed; H is "het uitdijingstempo" (decision 26) | friedmann-equation |
| critical universe | het kritieke heelal | | open-closed-flat |
| dividing density | de grensdichtheid | | open-closed-flat |
| Riemannian / pseudo-Riemannian space | de riemannse / pseudo-riemannse ruimte | as a noun; the adjective cannot stand alone | non-euclidean-geometry |
| embedding space | de omringende ruimte | | sphere-metrics |
| inner / outer properties | de inwendige / uitwendige eigenschappen | Guth's "inner"; intrinsic stays "intrinsiek" | non-euclidean-geometry |
| great circle | de grootcirkel | | sphere-metrics |
| circle of latitude | de breedtecirkel | | sphere-metrics |
| branch, principal value (of the inverse sine) | de tak, de hoofdwaarde | | age-closed-universe |
| dot product | het inproduct | | sphere-metrics |
| gravitational field | het gravitatieveld | the main list's first form, used in all 8.286 pages (not "zwaartekrachtveld") | robertson-walker-spacetime |
| proper radius | de eigenstraal | | open-universe-geometry |
| free-falling observer | de vrij vallende waarnemer | | robertson-walker-spacetime |
| inertial observer | de inertiaalwaarnemer | | doppler-effect |
| separation (of events) | de scheiding | | spacetime-interval |
| primed coordinates | de geaccentueerde coördinaten | | robertson-walker-spacetime |
| Newtonian | newtoniaans | lower case | |
| affine connection | de affiene connectie | decision 14; the main list's "affiene samenhang" (?) should follow | christoffel-symbols |
| number density | de deeltjesdichtheid | not "getalsdichtheid" | mass-energy-and-radiation |
| Schwarzschild time | de Schwarzschildtijd | | falling-into-a-black-hole |
| upper / lower indices | de bovenindices / onderindices | | geodesic-equation |
| Planck team, Planck value, Planck measurements | het Planckteam, de Planckwaarde, de Planckmetingen | decision 1: no hyphen | cosmological-constant |
| tension (negative pressure) | de trekspanning | not "spankracht" (a force) | cosmological-constant |
| error bar | de foutbalk | | cmb-spectrum |
| in the first place (= to begin with) | überhaupt, oorspronkelijk | never "in de eerste plaats" (= first and foremost) | cosmological-constant |
| supernova (plural) | de supernovae | not "supernova's" | supernova-evidence |
| galaxy survey | het overzicht van sterrenstelsels | | supernova-evidence |
| fit, to fit, fitter | de fit, fitten, het fitprogramma | | supernova-evidence |
| sample (statistics) | de steekproef | | supernova-evidence |
| astronomical object | het object | not "voorwerp" (a physical object stays "voorwerp") | horizon-problem |
| strong force | de sterke kracht | accepted next to the main list's "sterke kernkracht" in particle physics | grand-unified-theories |
| hypercharge | de hyperlading | | higgs-field |
| double cover | de dubbele overdekking | | higgs-field |
| seed crystal | het kiemkristal | | magnetic-monopoles |
| relic monopoles | de overgebleven monopolen | | magnetic-monopoles |
| partial lifetime | de partiële levensduur | | grand-unified-theories |
| Higgs field, Higgs boson, Higgs doublet | het higgsveld, het higgsboson, het higgsdoublet | small letters as the main list ("?"); owner to confirm against decision 1 | higgs-field |
| graceful exit problem | het "graceful exit"-probleem (het probleem van een soepele afloop van inflatie) | the gloss at first use on a page | false-vacuum |
| reheating | *reheating* (het opnieuw verhitten van het heelal) | decision 21; the main list's "herverhitting" should follow | false-vacuum |
| cosmological no-hair conjecture | het kosmologische no-hairvermoeden | next to the main list's "no-hairtheorema" | exponential-expansion |
| patch (of space) | het gebiedje | | exponential-expansion |
| to coast (expansion) | zonder aandrijving uitdijen | | inflation-solutions |
| surface of last scattering | het oppervlak van de laatste verstrooiing | | inflation-solutions |
| spatial coherence | de ruimtelijke coherentie | | false-vacuum |
| How to answer (problem sets) | Zo geef je antwoord | the button is "Controleren" (B, nl.ts); typing examples with a decimal comma (the boxes accept both) | 8-286-problem-set-1 |
| line of sight | de gezichtslijn | | 8-286-problem-set-1 |
| closest approach | de dichtste nadering | the closest point: het dichtstbijzijnde punt | 8-286-problem-set-1 |
| transverse Doppler shift | de transversale Dopplerverschuiving | | 8-286-problem-set-1 |
| blueshift | de blauwverschuiving | | 8-286-problem-set-1 |
| crest (of a wave) | de golftop | | doppler-effect |
| angular size | de hoekgrootte | | 8-286-problem-set-2 |
| second of arc | de boogseconde | | 8-286-problem-set-2 |
| gravitational repulsion, repulsive gravity | de afstotende zwaartekracht | the main row is under "repulsive gravity"; not "gravitationele afstoting" | radiation-dominated-universe |
| Bose–Einstein / Fermi–Dirac (distribution, occupation numbers) | van Bose en Einstein / van Fermi en Dirac | decision 2; the main list's hyphenated forms should follow | neutrinos-and-particle-counting |

## Additions of 2026-12-01 (single account)

Terms settled in the 2026-12-01 runs (review files in `reviews-nl/8.01/`, `reviews-nl/8.286/`, `reviews-nl/year-0/hs-8/`, `reviews-nl/18.01/`).

| English | Nederlands | Note | Page |
|---|---|---|---|
| tip (of an arrow) | de kop | | vectors |
| rate of change | de veranderingssnelheid | | position-and-velocity-1d |
| position coordinate | de plaatscoördinaat | | position-and-velocity-1d |
| uniform circular motion | de eenparige cirkelbeweging | never shortened | uniform-circular-motion |
| banked curve | de verkante bocht | | 8-01-problem-set-3 |
| Newton's shell theorem | de schilstelling van Newton | decision 26 | expanding-sphere |
| capstan | de kaapstander | | 8-01-problem-set-4 |
| rope friction | de touwwrijving | | massive-rope |
| impulse–momentum theorem | het impulsprincipe | | elastic-collisions |
| coordinate time | de coördinatentijd | "-en-" compounds | falling-into-a-black-hole |
| reddening (dust) | de verroding | | supernova-evidence |
| ä (spoken) | a twee punt | | dark-energy |
| a bare ratio | 1 : 6 | spaces around the colon | 8-286-problem-set-* |
| fit (of data) | de fit | | inflation-solutions |
| momentum, impulse (pronoun) | de impuls, de stoot: hij/zijn | decided 2026-12-01 | what-is-momentum |
| right-hand side (of an equation) | het rechterlid | never "de limiet rechts" for the limit there | lhopital-rule |
| right-hand limit (one-sided) | de rechterlimiet | | lhopital-rule |
| l'Hôpital's rule | de regel van l'Hôpital | capital L only at the start of a sentence | lhopital-rule |
| ray | de halfrechte | | polar-coordinates |
| polar equation | de poolvergelijking | | polar-coordinates |
| wedge (polar area) | de (smalle) sector | | polar-coordinates |
| moving exponent | de veranderlijke exponent | | lhopital-rule |
| rate of growth / rate of decay | de groeisnelheid / de afnamesnelheid | | improper-integrals |
| tail (of an integral or series) | de staart | | infinite-series |
| iff | precies dan als | | improper-integrals |
| borderline case, crossover | het grensgeval | never "het omslagpunt" | infinite-series |
| comparison test | het vergelijkingskenmerk | Dutch university usage (Leiden "Continue wiskunde 2"; TU Delft also "het majorantenkenmerk"); never "gewone vergelijking" | improper-integrals |
| limit comparison (test) | het limietkenmerk | TU Delft *Wiskundige structuren* VI.2; never "limietvergelijkingstest" | improper-integrals |
| integral comparison, integral test | het integraalkenmerk | Leiden, TU Delft (Koekoek); "integraaltest" is a translation of the English | infinite-series |
| to overhang (block stack) | uitsteken | never "overhellen" (= tilt) | taylor-series |
| harmonic sum | de harmonische som | | infinite-series |
| binomial series | de binomiaalreeks | | taylor-series |
| spherical cap / spherical section | de bolkap / de bolzone | | 18-01-problem-set-2 |
| rate of outflow (litres per minute) | de uitstroom | never "uitstroomsnelheid" (= exhaust speed in 8.01) | 18-01-problem-set-1 |
| extra credit | de bonusopgave (extra credit) | | 18-01-problem-set-2 |
| interval of uncertainty | het onzekerheidsinterval | | 18-01-problem-set-3 |
| to sweep out (a curve / an area) | beschrijven / bestrijken | | 18-01-problem-set-3 |
| concave down (where English avoids the term) | buigt naar beneden, naar beneden gekromd | | 18-01-problem-set-1 |
| ratio test / root test | het quotiëntenkenmerk / het wortelkenmerk | TU Delft *Wiskundige structuren* VI.2 | |
| to gain (speed, height, momentum) | de snelheid neemt toe, de snelheidstoename; stijgen; erbij krijgen | never "snelheid winnen" or "hoogte winnen" (STIJL §5a); "X wint" for "X dominates" is fine | rocket-equation, rockets |
| root-mean-square voltage | de effectieve spanning (root-mean-square voltage, afgekort rms) | rms in small letters inside the English bracket, as $V_{\text{rms}}$ | 18-01-problem-set-6 |
| peak voltage | de topspanning | | 18-01-problem-set-6 |
| unit square | het eenheidsvierkant | | 18-01-problem-set-6 |
| step size (numerical methods) | de stapgrootte | | 18-01-problem-set-6 |
| half-angle formula | de halvehoekformule | | trig-integrals |
| before (a time) | vóór tijdstip $T$ | accent wherever "voor" could read as "for" | 18-01-problem-set-6 |
| to take a factor out | buiten haakjes halen | | 18-01-problem-set-6 |
| "is in volt" | heeft de eenheid volt | | 18-01-problem-set-6 |
| ratio (of a geometric series) | de reden (ratio) | | 18-01-problem-set-4 |
| lower / upper (Riemann) sum | de ondersom / de bovensom (van Riemann) | | 18-01-problem-set-5 |
| end point of an interval | het linkereindpunt / het rechtereindpunt | never "linkeruiteinde" | 18-01-problem-set-5 |
| cooling degree days | de koelgraaddagen | | 18-01-problem-set-5 |
| to shade (an area) | arceren | | 18-01-problem-set-5 |
| intercepts | de snijpunten met de assen | | 18-01-problem-set-4 |
| to factor | ontbinden (in factoren) | | 18-01-problem-set-4 |
| pure number | een zuiver getal | | 18-01-problem-set-4 |
| do not expand | werk de haakjes niet uit | | 18-01-problem-set-4 |
| take a square root | worteltrekken, trek de wortel | never "neem de wortel" | 18-01-problem-set-4 |
| tangent at a point | de raaklijn in $x = 0$ | "raaklijn aan" a curve | 18-01-problem-set-4 |
| "ours" (added by this site) | die wij hebben toegevoegd | never "die van ons zijn" | 18-01-problem-set-4 |

## Additions of 2026-12-02

Terms settled in the 2026-12-02 run (review files in `reviews-nl/18.01/18-01-problem-set-8.md`, `reviews-nl/18.02/`, `reviews-nl/8.02/`). For the owner to look over.

| English | Nederlands | Note | Page |
|---|---|---|---|
| catenary | de kettinglijn | | 18-01-problem-set-8 |
| catenoid | de catenoïde | | 18-01-problem-set-8 |
| hyperbolic cosine / sine | de cosinus hyperbolicus / de sinus hyperbolicus | | 18-01-problem-set-8 |
| soap film | het zeepvlies | | 18-01-problem-set-8 |
| method of disks | de schijvenmethode | | 18-01-problem-set-8 |
| Gaussian integral | de integraal van Gauss | | 18-01-problem-set-8 |
| the lesson's rule for ∫dx/xᵖ | de regel voor machten | never "machtsregel" (that is the differentiation rule) | 18-01-problem-set-8 |
| k-th root | de $k$-demachtswortel | Woordenlijst form | 18-01-problem-set-8 |
| parabola opening downwards | met de opening naar beneden | never "die naar beneden opent" | 18-01-problem-set-8 |
| get r alone / isolate | maak $r$ vrij | never "zet apart" (= set aside) | 18-01-problem-set-8 |
| comparison (convergence test) | vergelijken (met een andere functie) | not "vergelijking", which reads as "equation" | 18-01-problem-set-8 |
| minimisation problem | het minimumprobleem | | 18-01-problem-set-8 |
| de driehoek, de cirkel, de dipool, de staaf, de ring, de bol | hij/zijn | masculine; "de bel": avoid the pronoun (Van Dale: feminine) | 18-01-problem-set-8, 8.02 |
| cross product | het uitproduct | main term in 18.02; 8.01 pages mostly write "vectorproduct" in their body: owner to decide whether to bring them in line | determinants-and-cross-product |
| triple product | het gemengd product | drop the "?" in the main list | determinants-and-cross-product |
| entry (of a matrix) | het element | | matrices |
| row / column | de rij / de kolom | | matrices |
| minor / minors | de minor / de minoren | no English bracket | determinants-and-cross-product |
| cofactor method | de cofactormethode | | determinants-and-cross-product |
| expansion along the first row | de ontwikkeling naar de eerste rij | | determinants-and-cross-product |
| linear change of coordinates | de lineaire coördinatentransformatie | | matrices |
| linear system | het stelsel lineaire vergelijkingen | | matrices |
| box | de rechthoek (2D), het blok (3D) | | determinants-and-cross-product |
| checkerboard of signs | het schaakbord van tekens | | determinants-and-cross-product |
| complementary angle | de complementaire hoek | | dot-product |
| right-hand rule wording | buig de vingers van je rechterhand …; de duim van je rechterhand wijst … | never "de rechterhand buigt/geeft" | 18.02 |
| charging by induction (electrostatic) | de influentie, opladen door influentie | as hs-6; "de inductie" is the magnetic one | electric-dipoles |
| net charge | de nettolading | | electric-dipoles |
| sources and sinks | bronnen en putten | | fields-gravitational-and-electric |
| curl-free / divergence-free | rotatievrij / divergentievrij | | fields-gravitational-and-electric |
| perpendicular bisector | de middelloodlijn | | continuous-charge-distributions |
| volume / surface / linear charge density | de volumeladingsdichtheid / de oppervlakteladingsdichtheid / de lineaire ladingsdichtheid | | continuous-charge-distributions |
| uniformly charged (rod) | gelijkmatig geladen | "homogeen" only for a field | continuous-charge-distributions |
| Taylor expansion | de Taylorontwikkeling | decision 1 form | continuous-charge-distributions |
| Coulomb field | het Coulombveld | | fields-gravitational-and-electric |
| a field line is tangent to the field | het veld raakt aan de veldlijn | never "de veldlijn raakt aan het veld" | fields-gravitational-and-electric |
| sheet of charge | de (geladen) laag | | continuous-charge-distributions |
| session (8.02T), slides | de sessie, de dia's | | 8.02 |
| course notes | de collegeaantekeningen | no English bracket on 8.02 pages (8.01 brackets it) | 8.02 |
| inverse-square law | de omgekeerde-kwadratenwet | drop the "?" in the main list | fields-gravitational-and-electric |
| uniformly charged ball | de gelijkmatig geladen bol | "homogeen" only for a field or a ball of matter | electric-potential |
| external agent | iemand of iets van buitenaf | | electric-potential |
| like charges | gelijknamige ladingen | | electric-potential |
| Coulomb force | de Coulombkracht | | electric-potential |
| equipotential surfaces / lines | de equipotentiaalvlakken / de equipotentiaallijnen | | electric-potential |
| contour lines | de hoogtelijnen | | electric-potential |
| Gaussian sphere / surface | de Gaussbol / het Gaussoppervlak | | gauss-law |
| spherical shell | de bolschil | | gauss-law |
| pillbox | het pillendoosje | | gauss-law |
| end caps / side of a cylinder | de eindvlakken / de mantel | | gauss-law |
| spherical / cylindrical / planar symmetry | bolsymmetrie / cilindersymmetrie / vlakke symmetrie | | gauss-law |
| unit normal vector | de eenheidsnormaalvector | | gauss-law |
| steradians | steradialen | | gauss-law |
| solid ball | de massieve bol | | gauss-law |
| slab | de plaat | | gauss-law |
| fringe field | het randveld | | capacitors-and-dielectrics |
| parallel-plate / spherical capacitor | de plaatcondensator / de bolcondensator | | conductors-and-capacitors |
| cavity | de holte | | conductors-and-capacitors |
| lightning rod | de bliksemafleider | | conductors-and-capacitors |
| shielding | de afscherming | | conductors-and-capacitors |
| Faraday ice pail | de ijsemmer van Faraday | | conductors-and-capacitors |
| terminals (of a battery) | de polen | | conductors-and-capacitors |
| equivalent capacitance | de vervangingscapaciteit | | capacitors-and-dielectrics |
| nonpolar | apolair | | capacitors-and-dielectrics |
| thermal motion | de warmtebeweging | | capacitors-and-dielectrics |
| electric susceptibility | de elektrische susceptibiliteit | | capacitors-and-dielectrics |
| carries a charge | draagt een lading | never "bevat" | 8.02 |
| increases/decreases by a factor κ | wordt κ keer zo groot/klein | | capacitors-and-dielectrics |
| induced (charge, dipole) | geïnduceerd | "de influentie" only for the charging process | capacitors-and-dielectrics |
| parametric equation | de parametervergelijking | | parametric-equations |
| Taylor approximation | de Taylorbenadering | | parametric-equations |
| line of intersection (two planes) / point of intersection | de snijlijn / het snijpunt | drop "ook: de snijlijn" from the secant row | planes-and-linear-systems |
| left-hand / right-hand side | het linkerlid / het rechterlid | | planes-and-linear-systems |
| vertical tangent | de verticale raaklijn | | parametric-equations |
| corner (of a curve) | de knik | | parametric-equations |
| turn / half turn / quarter turn | de slag / de halve slag / de kwartslag | | parametric-equations |
| hub (of a wheel) | de naaf | | parametric-equations |
| on either side | aan weerszijden | | planes-and-linear-systems |
| contradiction | de tegenspraak | | planes-and-linear-systems |
| chord | de koorde (chord) | as the secant row | velocity-and-keplers-second-law |
| one (number) | één | wherever "een" could be read as the article | 18.02 |
| contour plot | de hoogtelijnenkaart | | partial-derivatives |
| critical point (18.02) | het stationaire punt | zero gradient, the f′ = 0 case of decision 19 | critical-points-and-least-squares |
| fit (to fit) | de fit, fitten | never "aanpassen/aanpassing" | critical-points-and-least-squares |
| least-squares line | de kleinstekwadratenlijn | | critical-points-and-least-squares |
| total square deviation | de totale kwadratische afwijking | | critical-points-and-least-squares |
| mixed partial derivatives | de gemengde (partiële) afgeleiden | | second-derivative-test |
| inconclusive | geeft geen conclusie / geen uitsluitsel | | second-derivative-test |
| necessary but not sufficient | nodig, maar niet voldoende | | second-derivative-test |
| classify (a critical point) | indelen | | second-derivative-test |
| hold (variables) fixed | constant houden; with a derivative as subject "… blijven constant" | never "vasthouden" with a derivative as subject | differentials-and-chain-rule |
| cancel (fractions) | wegstrepen | | differentials-and-chain-rule |
| rate of increase | de toenamesnelheid | never "snelheid van toename" | gradient |
| level surface | het niveauoppervlak | | gradient |
| at unit speed | met baansnelheid één | decision 8 | gradient |
| fluid equations | de stromingsvergelijkingen | | gradient |
| terminal voltage | de klemspanning | as hs-6 | dc-circuits |
| equivalent resistance | de vervangingsweerstand | | dc-circuits |
| short circuit | de kortsluiting, kortsluiten | | dc-circuits |
| voltage drop | de spanningsval | | dc-circuits |
| branch (of a circuit) | de tak | | dc-circuits |
| charge carriers | de ladingsdragers | | dc-circuits |
| mean free time | de gemiddelde vrije tijd | | dc-circuits |
| Kirchhoff's rules | de regels van Kirchhoff | main form in 8.02, as hs-6 | dc-circuits |
| full scale (meter) | de volle uitslag | | rc-circuits |
| final charge / initial current | de eindlading / de beginstroom | | rc-circuits |
| (a component) goes in series / parallel | wordt in serie / parallel geschakeld | never "komt parallel" | rc-circuits |
| like / unlike poles | gelijknamige / ongelijknamige polen | hs-6 writes "gelijke polen": owner to choose one | magnetic-fields |
| charge-to-mass ratio | de specifieke lading | | magnetic-fields |
| current-carrying wire | de stroomdraad | as hs-6 | magnetic-fields |
| current loop | de stroomlus | | biot-savart-law |
| field tension / pressure | de trekspanning / de druk (van het veld) | "spanning" alone reads as voltage | magnetic-fields |
| dilutes away | verdunt tot vrijwel niets | | magnetic-fields |
| MIT as a place | aan het MIT | never "op het MIT" | magnetic-fields |
| the page's own remark | een opmerking van deze pagina, niet van MIT | | biot-savart-law |
| area vector | de oppervlaktevector | | magnetic-dipoles |
| sense (of a vector) | de richting | never "de zin" | magnetic-dipoles |
| stable / unstable (equilibrium) | stabiel / labiel | | magnetic-dipoles |
| diamagnet | de diamagnetische stof | | ampere-law |
| steady currents | de stationaire stromen | | ampere-law |
| current sheet | de stroomlaag | | ampere-law |
| applied field | het aangelegde veld | | magnetic-dipoles |
| Amperian loop | de Ampèrelus | drop the "?" in the main list | ampere-law |
| induced current / induced emf | de inductiestroom / de inductiespanning (or de geïnduceerde emk) | as hs-6 | faradays-law |
| braking force / eddy-current brake | de remkracht / de wervelstroomrem | | faradays-law |
| Joule heat | de joulewarmte | | faradays-law |
| ground-fault interrupter | de aardlekschakelaar | | faradays-law |
| guitar pickup | het element (pickup) | | faradays-law |
| primary / secondary (coil) | de primaire spoel / de secundaire spoel | as hs-6 | transformers-and-magnetic-materials |
| mutual inductance | de wederzijdse inductie | | transformers-and-magnetic-materials |
| relative permeability | de relatieve permeabiliteit | | transformers-and-magnetic-materials |
| paramagnet / ferromagnet | de paramagnetische / ferromagnetische stof | as "de diamagnetische stof" | transformers-and-magnetic-materials |
| Jacob's ladder | de Jacobsladder | owner to check against the Woordenlijst ("jakobsladder"?) | transformers-and-magnetic-materials |
| spoel, lus, solenoïde | ze/haar | pronoun gender, decided 2026-12-02 | transformers-and-magnetic-materials, inductance-and-lr-circuits |
| Experiment N (MIT lab) | Experiment N, with a capital | decided 2026-12-02; earlier lowercase uses corrected | lc-and-rlc-circuits |
| inductor | de spoel (inductor) | "coil" is also de spoel; bracket each English word once | inductance-and-lr-circuits |
| steady state | de stationaire toestand | | inductance-and-lr-circuits |
| potential drop | de spanningsval | | inductance-and-lr-circuits |
| underdamped / critically damped / overdamped | ondergedempt (onderkritische demping) / kritisch gedempt / overgedempt | | lc-and-rlc-circuits |
| damping rate (R/2L) | de dempingsconstante | as hs-5 | lc-and-rlc-circuits |
| envelope | de omhullende | | lc-and-rlc-circuits |
| driven oscillation / oscillator | de gedwongen trilling / de gedwongen oscillator | as hs-5 | driven-rlc-circuits |
| natural frequency / driving frequency | de eigenfrequentie / de aandrijffrequentie | | driven-rlc-circuits |
| AC source | de wisselspanningsbron | | driven-rlc-circuits |
| power factor / quality factor | de arbeidsfactor / de kwaliteitsfactor | | driven-rlc-circuits |
| set (of equations) | het stelsel | never "de set" | maxwell-equations-and-em-waves |
| displacement current | de verschuivingsstroom (hij) | | maxwell-equations-and-em-waves |
| Gauss's law for magnetism | de wet van Gauss voor magnetisme | | maxwell-equations-and-em-waves |
| travelling wave / point source | de lopende golf / de puntbron | | maxwell-equations-and-em-waves |
| constraint (calculus, optimisation) | de nevenvoorwaarde | "de dwangvoorwaarde" only in mechanics; main-list row 125 | lagrange-multipliers |
| multiplier | de multiplicator | | lagrange-multipliers |
| level set | de niveauverzameling | next to niveaulijn / niveauoppervlak | lagrange-multipliers |
| incenter | het middelpunt van de ingeschreven cirkel | | lagrange-multipliers |
| held (fixed) variable | de vastgehouden variabele | the verb stays "constant houden" | non-independent-variables |
| region / bounds | het gebied / de grenzen | | double-integrals |
| order of integration | de integratievolgorde | | double-integrals |
| Riemann sums | de sommen van Riemann | | double-integrals |
| curves that meet | krommen die elkaar snijden | never "ontmoeten" | double-integrals |
| rays that meet a region | die het gebied snijden / erdoor gaan | never "raken" (= tangent) | polar-double-integrals |
| area element | het oppervlakte-element | | polar-double-integrals |
| slab (a volume) | het blok | not "de plaat" next to a flat plate | polar-double-integrals |
| centroid | het zwaartepunt (centroid) | | polar-double-integrals |
| weighted average | het gewogen gemiddelde | | polar-double-integrals |
| quarter disc / disc | de kwartschijf / de schijf (ze) | | polar-double-integrals |
| linear map | de lineaire afbeelding ("beeldt … af op") | | change-of-variables |
| tilted square | het gedraaide vierkant | | change-of-variables |
| unit disc / semi-axes | de eenheidsschijf / de halve assen | | change-of-variables |
| path (line integrals) | de weg | as 8.01 | vector-fields-and-line-integrals |
| parametrisation | de parametrisering | | vector-fields-and-line-integrals |
| uniform rotation / test particle | de eenparige rotatie / het testdeeltje | | vector-fields-and-line-integrals |


## Additions of 2026-12-03

Terms settled in the 2026-12-03 run (review files in `reviews-nl/8.02/` and `reviews-nl/18.02/` of that date). For the owner to look over.

| English | Nederlands | Note | Page |
|---|---|---|---|
| curl / rotation (the motion) | de rotatie (curl) / de draaiing | on pages where curl occurs, the motion is "de draaiing" and the field ⟨−y, x⟩ "het draaiende veld" (never "rotatieveld"); earlier pages say "eenparige rotatie" for the motion | gradient-fields-and-curl, path-independence |
| test for gradient fields | de test | never "de toets" | greens-theorem, gradient-fields-and-curl |
| path independent / path independence | padonafhankelijk / de padonafhankelijkheid | as 8.01 | path-independence |
| fundamental theorem (for line integrals) | de hoofdstelling van de integraalrekening (voor lijnintegralen) | as 18.01 | path-independence |
| level (of a function) | het niveau | | path-independence |
| integration constant / variables of integration | de integratieconstante / de integratievariabelen | | gradient-fields-and-curl |
| test object | het testvoorwerp | next to "het testdeeltje" | gradient-fields-and-curl |
| uniform translation | de eenparige translatie | | gradient-fields-and-curl, flux |
| horizontally simple | horizontaal eenvoudig | next to "verticaal eenvoudig" (no longer in doubt) | greens-theorem |
| boundary (of a region) / orientation | de rand / de oriëntatie | | greens-theorem |
| graph paper / dial | het millimeterpapier / de wijzerplaat | | greens-theorem |
| normal component / normal and tangential form | de normaalcomponent / de normaalvorm en de tangentiële vorm | | flux |
| source rate | de bronsterkte | | flux |
| inflow / outflow | de instroom / de uitstroom | never "instroming/uitstroming" | flux |
| at the rate X | "verandert per seconde met X", "de veranderingssnelheid" | never "in het tempo"; avoid a bare "snelheid" that reads as speed | standing-waves, generating-em-waves |
| microwave oven / turntable | de magnetron / het draaiplateau | | standing-waves |
| nodal / antinodal planes | de knoopvlakken / de buikvlakken | | standing-waves |
| spark gap / spark-gap transmitter | de vonkenbrug / de vonkzender | | generating-em-waves |
| lumped (oscillator) | geconcentreerd | | generating-em-waves |
| break down (a gap) | doorslaan | | generating-em-waves |
| broadside | loodrecht op de antenne | | generating-em-waves |
| kink / feet of field lines | de knik / de voetpunten | | generating-em-waves |
| sheet (of charge) | de laag (hij) | | generating-em-waves |
| half-wavelength antenna / receiving antenna | de halvegolfantenne / de ontvangstantenne | | generating-em-waves |
| black-body law / thermal radiation | de wet van de zwartelichaamsstraling / de thermische straling | | generating-em-waves |
| the agent pulling it | wie of wat (de laag) trekt | | generating-em-waves |
| slit / single and double slits | de spleet / enkelspleten en dubbelspleten | | interference-and-diffraction |
| fringes / interference fringes | de strepen (lichte/donkere strepen) / de interferentiestrepen | | interference-and-diffraction |
| path difference / phase shift | het weglengteverschil / de faseverschuiving | as hs-5 | interference-and-diffraction |
| optically denser medium | het optisch dichtere medium | as hs-5; never a bare "dichter" | interference-and-diffraction |
| non-reflective coating / near-normal incidence | de antireflectielaag / bij bijna loodrechte inval | | interference-and-diffraction |
| central bright band / straight-through beam | de centrale lichte band / de rechtdoorgaande bundel | | interference-and-diffraction |
| bend round obstacles | buigen af | "diffractie" stays the noun | interference-and-diffraction |
| connected / simply connected | samenhangend / enkelvoudig samenhangend | | simply-connected-regions |
| annulus / domain / polar angle | de ring / het domein / de poolhoek (hij) | | simply-connected-regions |
| multi-valued potential | de meerwaardige potentiaal | | simply-connected-regions |
| boundary curves / outer and inner boundary | de randkrommen / de buitenrand en de binnenrand | | simply-connected-regions |
| mismatch | de tegenstrijdigheid | "contradiction" stays "de tegenspraak" | simply-connected-regions |
| exam review (a lecture) | de herhaling van de stof voor het tentamen | | simply-connected-regions |
| fluid (gas or liquid) | het fluïdum (fluid) | as 8.01; "de vloeistof" only for an incompressible liquid such as water | divergence-theorem, diffusion-equation |
| smoke (pronoun) | de rook: hij/hem | | diffusion-equation |
| sphere (surface) / ball (solid) | het boloppervlak / de bol | a unit sphere as a surface is "het boloppervlak met straal één" (a digit 1 fails the parity check); "de eenheidsbol" only for the solid | triple-integrals, spherical-coordinates, flux-through-surfaces, divergence-theorem |
| hemisphere | de halve bol (hemisphere) | | flux-through-surfaces, divergence-theorem, stokes-theorem |
| cap (of a ball) | de bolkap (cap) | | triple-integrals, spherical-coordinates |
| edge (of a box) | de ribbe | never "de zijde" | spherical-coordinates |
| flux as an amount per unit time | de hoeveelheid (vloeistof) die per tijdseenheid door $S$ stroomt | never "de stroming per tijdseenheid" | flux-through-surfaces |
| Newton's theorem | de stelling van Newton | next to "de schilstelling van Newton" | spherical-coordinates |
| solid region / volume element / shadow | het ruimtelijk gebied / het volume-element / de schaduw | | triple-integrals |
| half-plane / half-space | het halfvlak / de halfruimte | | triple-integrals |
| latitude / longitude / grid of a globe / half-angle of a cone | de breedtegraad / de lengtegraad / het gradennet / de halve tophoek | | spherical-coordinates |
| outward normal / radial field | de naar buiten gerichte normaal / het radiale veld | | flux-through-surfaces |
| parametric surface / implicit surface | het geparametriseerde oppervlak / het impliciete oppervlak | | divergence-theorem |
| unit cube / face of a cube | de eenheidskubus / het zijvlak | | divergence-theorem |
| del (∇) | "nabla" (del); de nabla-operator, de nablanotatie | | diffusion-equation, div-curl-and-maxwell |
| heat equation / conservation law / structure formation | de warmtevergelijking / de behoudswet / de structuurvorming | | diffusion-equation |
| axis of rotation / expansion / shear / rigid body | de draaiingsas / de uitzetting / de afschuiving / het starre lichaam | | line-integrals-in-space, div-curl-and-maxwell |
| Stokes' theorem / compatible orientations / half twist | de stelling van Stokes / bij elkaar passen(d) / de halve slag | | stokes-theorem |
| vector potential / flux element / shear flow / tidal effects | de vectorpotentiaal / het fluxelement / de afschuifstroming / de getijdeneffecten | | stokes-and-path-independence, div-curl-and-maxwell |
| Gauss–Coulomb law | de wet van Gauss en Coulomb (Gauss–Coulomb law) | decision 2 | div-curl-and-maxwell |
| volt metres | volt maal meter | never "voltmeter" (the instrument) | div-curl-and-maxwell |
| (MIT's) in-class Problem Solving N | de klassikale opgavensessie Problem Solving N | one form in every 8.02 set | 8-02-problem-set-1 to 3 |
| Conceptual Question(s) / Additional Problem(s) | de begripsvraag (begripsvragen) / de aanvullende opgave(n) | never "conceptuele vragen" | 8.02 problem sets |
| line density / line of charge / endless line | de lijndichtheid / de geladen lijn / de oneindig lange lijn | | 8-02-problem-set-2 |
| tube / solid cylinder / rod / wire | de buis / de massieve cilinder / de staaf / de draad | | 8-02-problem-set-2 |
| Gaussian cylinder / cylindrical shell / mid-plane / cavity | de Gausscilinder / de cilinderschil / het middenvlak / de holte | | 8-02-problem-set-3 |
| p-n junction / semiconductor / n-layer, p-layer | de pn-overgang / de halfgeleider / de n-laag, de p-laag | | 8-02-problem-set-3 |
| equipotential surface (problem sets) | het equipotentiaalvlak | never "oppervlak met één potentiaal" | 8-02-problem-set-4 |
| inner / outer conductor (coax cable) | de binnengeleider / de buitengeleider | "de mantel" is the plastic jacket | 8-02-problem-set-4 |
| displacement vector D / bound charge / electrostatic stress | de diëlektrische verschuiving (ze/haar) / de gebonden lading / de elektrostatische trekspanning | | 8-02-problem-set-4 |
| Gaussian box / equivalent capacitor / standard atmosphere / breakdown | het Gaussdoosje / de vervangingscondensator / de standaardatmosfeer / de doorslag (doorslaan) | | 8-02-problem-set-4 |
| ratio "2 to 1" | 2 : 1 | | 8-02-problem-set-4 |
| ignition switch / starter motor / car battery / die (wire drawing) | het contactslot / de startmotor / de accu (car only) / het trekijzer | | 8-02-problem-set-5 |
| conduction electrons / leakage current / branch current / boundary | de geleidingselektronen / de lekstroom / de takstroom / het grensvlak | | 8-02-problem-set-5 |
| series / parallel connection / charge conservation / first-order equation | de serieschakeling / de parallelschakeling / het ladingsbehoud / de vergelijking van de eerste orde | | 8-02-problem-set-5 |
| "Choose in the box" | Maak je keuze in het vak | | 8-02-problem-set-5 |
| hinge / pivots / flap / line of symmetry | het scharnier / de draaipunten / de klep / de symmetrieas | | 8-02-problem-set-6 |
| semicircle / half disc / current element / length vector | de halve cirkel / de halve schijf / het stroomelement / de lengtevector | | 8-02-problem-set-6 |
| Joule heating (a rate) | het vermogen dat door joule-opwarming in warmte wordt omgezet; de warmteontwikkeling | never "de ontwikkelde joulewarmte" for a rate | 8-02-problem-set-6 |
| de stroom (pronoun) | hij/hem | | 8-02-problem-set-6 |
| hollow cylindrical conductor / hollow centre / hole | de holle cilindrische geleider / het holle midden / het gat | | 8-02-problem-set-7 |
| Amperian circle / net current / strip / copper bar | de Ampèrecirkel / de nettostroom / de strook / de koperen strip | | 8-02-problem-set-7 |
| point dipole / aligned dipoles / non-uniform field / permanent magnet | de puntdipool / gelijkgerichte dipolen / het inhomogene veld / de permanente magneet | | 8-02-problem-set-7 |
| revolutions per minute / sense of circulation | omwentelingen per minuut, het toerental / de omloopzin | | 8-02-problem-set-7 |
| spatial rate of change | de afgeleide naar z (naar de plaats) | never "veranderingssnelheid" for a derivative in space | 8-02-problem-set-7 |
| with its sign | met het juiste teken | | 8-02-problem-set-7 |
| motional emf / sign convention / mains adapter / iron core | de emk door beweging / de tekenafspraak / de netadapter / de ijzerkern | | 8-02-problem-set-8 |
| surface current / molar mass / Avogadro's number / ramp (of a graph) | de oppervlaktestroom / de molaire massa / het getal van Avogadro / een rechtlijnig stuk (ramp) | | 8-02-problem-set-8 |
| (Mark yourself.) | (Kijk dit zelf na.) | | 8-02-problem-set-8 |
| ignition coil / circuit element / black box (ze) / free oscillations | de bobine / het schakelelement / de zwarte doos / de vrije trillingen | | 8-02-problem-set-9 |
| in tune / in-tune frequency / ground | afgestemd / de afstemfrequentie / naar aarde | | 8-02-problem-set-9 |
| conduction current / edge effects / line element / source term | de geleidingsstroom / de randeffecten / het lijnelement / de bronterm | | 8-02-problem-set-10 |
| leaky capacitor / tear-sheet / perfect mirror / incident, reflected | de lekkende condensator / het inleverblad / de ideale spiegel / invallend, weerkaatst | | 8-02-problem-set-10 |
| circuit element | het schakelelement | on every 8.02 page | 8-02-problem-set-9, 10 |
| in front of (the face) | vóór (het gezicht) | the accent avoids "for" | 8-02-problem-set-10 |
| Answer `unit` words | translated (graden, windingen, H of F); unit symbols stay | display only | 8.02 problem sets |
| in step / out of step (waves) | in fase / uit de pas | never "in de pas" | 8-02-problem-set-11 |
| path length (meaning Δr) / trough / side peaks / steel frame | het weglengteverschil (path length) / het golfdal / de zijpieken / het staalskelet | | 8-02-problem-set-11 |
| equation solver | een programma dat vergelijkingen oplost | | 8-02-problem-set-11 |
| transient (18.03) | het transiënte deel (transient) / de transiënte term | "het inschakelverschijnsel" stays for 8.03 circuits | linear-first-order-equations |
| standard linear form | de lineaire standaardvorm (standard linear form) | bare "standaardvorm" only for "standard form" | linear-first-order-equations |
| solution curve / broken line / Euler step / improved, modified Euler / RK2, RK4 | de oplossingskromme / de gebroken lijn / de Eulerstap / verbeterde, gemodificeerde Euler / Runge–Kutta van de tweede, vierde orde | | eulers-method |
| existence / uniqueness / steady-state solution / ray | de existentie / de uniciteit / de stationaire oplossing / de halfrechte | isocline: "isocline" (owner may prefer "isokline") | direction-fields, linear-first-order-equations |
| exponential law / roots of unity / n-th roots of 1 / complexify | de exponentenregel / de eenheidswortels / de n-de machtswortels uit 1 / complexificeren | e^(iθ) is "de functie" (ze/haar) | complex-exponentials |
| continuous interest / embezzler / maximum harvesting rate / translates (of a curve) | continu samengestelde rente (as 18.01) / de verduisteraar / de maximale oogst per tijdseenheid / verschoven kopieën | | autonomous-equations |
| radiation cooling law / change of variables / separable | de afkoelingswet voor straling / de variabelentransformatie / separabel | | substitution-methods |
| input / response | de invoer / de respons | as "de stelling van de exponentiële invoer" | sinusoidal-input-response |
| fractional rate of outflow / flow rate / mixing tank / radioactive chain | het relatieve uitstroomtempo / het debiet / het mengvat / de radioactieve vervalreeks | never "uitstroomsnelheid" (the rocket's exhaust speed) | sinusoids-and-linear-models |
| angular frequency ω | de hoekfrequentie | "cirkelfrequentie" only to translate "circular" | sinusoidal-input-response |
| going Cartesian / going polar / phase delay / Kirchhoff's voltage law | cartesisch werken / overgaan op poolvorm / de fasevertraging / de spanningswet van Kirchhoff | 8.02 says "lusregel" | sinusoidal-input-response, sinusoids-and-linear-models |
| double root / pseudo-period / guiding curves / door closer | de dubbele wortel / de pseudoperiode / de begrenzende krommen / de deurdranger | "begrenzende krommen" kept apart from "de omhullende" (envelope) | second-order-constant-coefficients, damped-oscillations |
| nullcline / critical point (y′ = 0) / interest rate / pure number | de nulcline / het stationaire punt / de rentevoet / een zuiver getal | "het stationaire punt" kept apart from "kritiek punt" (an equilibrium); names such as Scrooge McDuck stay English until the owner decides | 18-03-problem-set-1 |
| uniqueness / superposition principle / Fourier coefficient | de uniciteit (never "eenduidigheid") / het superpositiebeginsel / de Fouriercoëfficiënt | 18.03 tenth run | fourier-series-even-odd-and-periods |
| square wave / sawtooth / triangle wave / piecewise smooth / point of continuity | de blokgolf / de zaagtand / de driehoeksgolf / stuksgewijs glad / het continuïteitspunt | period of a function "de periode"; "de trillingstijd" only for a physical oscillation | fourier-series-introduction |
| isotope / quadratic equation / rectangular form / steady response | de isotoop / de kwadratische vergelijking / de cartesische vorm / de stationaire respons | "tempo" only for a 1/time constant; "at the rate X" = "X per tijdseenheid"; a rate as a unit argument = "een grootheid met de eenheid 1/s" | 18-03-problem-set-2, 8-03-problem-set-1 |
| forcing term / driving term / output / reduced equation / Wronskian | de stoorterm / de aandrijvende term / de uitvoer / de gereduceerde vergelijking / de wronskiaan (ze/haar) | complementary solution "de homogene oplossing" | inhomogeneous-equations-and-stability |
| carrying capacity / hunting rate / harvest / zero crossing / growth-rate constant | de draagkracht / het jachttempo / het afschot / de nuldoorgang / de groeiconstante | parabola "met de opening naar beneden/links", never "bergparabool" | 18-03-problem-set-3 |
| gain / complex gain / exponential response formula / rest initial conditions / time lag | de versterking / de complexe versterking / de exponentiële responsformule (ERF) / de rustbeginvoorwaarden / de tijdsachterstand | | 18-03-problem-set-4, 18-03-problem-set-6 |
| result of the Laplace transform / inverse transform / exponential shift formula | de Laplace-getransformeerde / de inverse Laplace-getransformeerde / de exponentiële verschuivingsformule | the operation stays "de Laplacetransformatie"; the shift formula is kept apart from the operator "verschuivingsregel" | laplace-transform-introduction |
| ramp / unit impulse / kick / identity element / switch-on point / dashed | de hellingfunctie / de eenheidsstoot / de tik / het neutrale element / het inschakelmoment / gestreept | never "gestippeld" for a dashed curve | laplace-discontinuous-inputs, impulse-inputs-delta-function |
| damping ratio / target function / root mean square distance / engineer's approximation | de dempingsverhouding / de doelfunctie / de kwadratisch gemiddelde afstand / de ingenieursbenadering | mean square: "de gemiddelde kwadratische afstand"; a cycle of an oscillation: "de trilling" | 18-03-problem-set-5 |
| redundant equations / Newton's law of cooling / normal mode (18.03) | afhankelijk / de afkoelingswet van Newton / de normaalmode (plural normaalmodes) | 8.03 oscillations: "de eigentrilling" | eigenvalues-linear-systems, sketching-linear-systems |
| Hessian / Jacobian (matrix) / flux across a curve / fishing / borderline case | de Hessematrix / de Jacobimatrix / flux door een kromme / de visvangst / het grensgeval | "op een soort vissen", never "bevissen" | nonlinear-autonomous-systems, limit-cycles, predator-prey-volterra |
| drag torque / amount of damping / transient (8.03) / small-angle approximation | het remmende krachtmoment (never "weerstandsmoment") / de demping / het inschakelverschijnsel / de kleinehoekbenadering | 8.03 first pages | harmonic-oscillator, damped-free-oscillators |
| in step / driving angular frequency / static response / displacement of an oscillator / bob | in fase (never "in de pas") / de hoekfrequentie van de aandrijving / de statische respons / de uitwijking / het slingergewicht | | driven-oscillators-resonance, coupled-oscillators-normal-modes |
| excitation / carrier of beats / mode shape / string under tension / beaded string | de excitatie / de draaggolf / de vorm (van de eigentrilling) / de snaar / de snaar met kralen | string of a pendulum: "het touw" | coupled-pendulums-beats, beaded-string-wave-equation |
| spacing / shift matrix / stiffness matrix / continuum limit / fixed end | de onderlinge afstand / de verschuivingsmatrix / de stijfheidsmatrix / de continuümlimiet / het vaste uiteinde | never a term bracket inside a bracketed aside | symmetry-infinite-oscillators |
| damping rate γ (8.03, next to drag constant b) / natural angular frequency / decay time / ringing | het dempingstempo / de eigenhoekfrequentie / de vervaltijd / natrillen | b stays "de dempingsconstante (drag constant)"; units arguments "een grootheid met de eenheid 1/s", never "een tempo" | 8-03-problem-set-2 |
| junction / incident, reflected, transmitted wave / Gaussian pulse / square pulse / rod / mode picker | het verbindingspunt / de invallende, gereflecteerde, doorgelaten golf / de Gaussische puls / de blokpuls / de stang / de eigentrillingskiezer | fixed–free string: "de snaar met een vast en een vrij uiteinde" | standing-waves-fourier-series, travelling-waves-reflection |
| energy flux / Maxwell's addition / density wave / pressure amplitude / monatomic, diatomic | de energiestroomdichtheid / de toevoeging van Maxwell / de dichtheidsgolf / de drukamplitude / eenatomig, tweeatomig | cross-section of a tube "de doorsnede" (not "werkzame"); tube "de buis", pipe "de pijp" | sound-waves, electromagnetic-waves |
| sense of rotation / nodes / amplitude ratio | de draairichting (never "de zin") / de knopen / de amplitudeverhouding | | 8-03-problem-set-4 |
| simple pendulum / vibration absorber / swap matrix / mirror matrix / mode number / golden ratio | de mathematische slinger / de trillingsdemper / de verwisselingsmatrix / de spiegelingsmatrix / het nummer van de eigentrilling / de gulden snede | sense of circulation of a current "de omloopzin"; rotation "de draairichting" | 8-03-problem-set-3 |

## Account B additions

| English | Nederlands | Note | Page |
|---|---|---|---|
| position | de plaats | High School pilot | hs-1 |
| distance | de afstand / de afgelegde afstand | High School pilot | hs-1 |
| origin | de oorsprong | High School pilot | hs-1 |
| reference point | het referentiepunt | High School pilot | hs-1 |
| frame of reference | het referentiestelsel | High School pilot | hs-1 |
| slope | de helling | High School pilot | hs-1 |
| position-time graph | de plaats-tijdgrafiek | High School pilot | hs-1 |
| distance-time graph | de afstand-tijdgrafiek | High School pilot | hs-1 |
| uniform motion | de eenparige beweging | High School pilot | hs-1 |
| speedometer | de snelheidsmeter | High School pilot | hs-1 |
| average velocity | de gemiddelde snelheid | High School pilot | hs-1 |
| average speed | de gemiddelde baansnelheid | High School pilot | hs-1 |
| instantaneous velocity | de momentane snelheid | High School pilot | hs-1 |
| instantaneous speed | de momentane baansnelheid | High School pilot | hs-1 |
| quadrant | het kwadrant | High School pilot | hs-1 |
| resultant | de resultante | High School pilot | hs-1 |
| as the crow flies | hemelsbreed | High School pilot | hs-1 |
| Pythagoras | de stelling van Pythagoras | High School pilot | hs-1 |
| Callout "Towards cosmology" | "Op weg naar de kosmologie" | High School pilot | hs-1 |
| secant | de koorde | High School pilot | hs-1 |
| velocity-time graph | de snelheid-tijdgrafiek | High School pilot | hs-1 |
| acceleration-time graph | de versnelling-tijdgrafiek | High School pilot | hs-1 |
| instantaneous acceleration | de momentane versnelling | High School pilot | hs-1 |
| average acceleration | de gemiddelde versnelling | High School pilot | hs-1 |
| deceleration | de vertraging | High School pilot | hs-1 |
| uniformly accelerated motion | de eenparig versnelde beweging | High School pilot | hs-1 |
| initial / final velocity | de beginsnelheid / de eindsnelheid | High School pilot | hs-1 |
| equations of motion | de bewegingsvergelijkingen | High School pilot | hs-1 |
| quadratic formula | de abc-formule | High School pilot | hs-1 |
| braking distance | de remweg | High School pilot | hs-1 |
| reaction distance | de reactieafstand | High School pilot | hs-1 |
| stopping distance | de stopafstand | High School pilot | hs-1 |
| reaction time | de reactietijd | High School pilot | hs-1 |
| acceleration of free fall | de valversnelling | High School pilot | hs-1 |
| rise over run | het verticale verschil gedeeld door het horizontale verschil | High School pilot | hs-1 |
| hypotenuse | de schuine zijde | High School pilot | hs-1 |
| lecture notes | collegeaantekeningen | High School pilot | hs-1 |
| Galileo | Galilei. In formulas, stand-alone English words in \text{} are translated (STIJL §3) | High School pilot | hs-1 |

## Additions (Account A, 2026-12-03, 8.03 Lessons 13 to 23 and Sets 5 to 10)

Terms settled in the eleventh run (review files in `reviews-nl/8.03/` of that date). For the owner to look over.

| English | Nederlands | Note | Page |
|---|---|---|---|
| progressing wave | de voortlopende golf | | dispersion-phase-group-velocity |
| wave group | de golfgroep | | dispersion-phase-group-velocity, Set 7 |
| Fourier sum | de som van Fourier | decision 1 | dispersion-phase-group-velocity |
| wave apparatus | de golfmachine | | travelling-waves-reflection, dispersion-phase-group-velocity |
| a pulse spreads (dispersion) | de puls loopt uit | never "waaiert uit"; de puls: hij/zijn | dispersion-phase-group-velocity, Set 7 |
| nearby (k, ω) | bijna gelijke | never "naburige" | dispersion-phase-group-velocity |
| goes as | is evenredig met | never "gaat als" | all |
| smaller by a factor x (x < 1) | met een factor x vermenigvuldigd | "een factor x kleiner" means divided by x | polarization-polarizers, Set 10 |
| Dirac delta function | de deltafunctie van Dirac | as on 18.03 | fourier-transform-am-radio |
| skywave / ground wave | de ruimtegolf / de grondgolf | | fourier-transform-am-radio |
| spread (of a distribution) | de spreiding | | uncertainty-principle-2d-waves |
| mean square deviation | de gemiddelde kwadratische afwijking | | uncertainty-principle-2d-waves |
| mesh of beads | het net van kralen | | uncertainty-principle-2d-waves, Set 8 |
| array / grid (of beads) | het rooster | | two-dimensional-waves-snells-law |
| membrane | het membraan | | two-dimensional-waves-snells-law |
| boundary (a line) / interface, face (a surface) | de grens / het grensvlak | | two-dimensional-waves-snells-law, Sets 8, 9 |
| vibrator (lab) | het trilapparaat | sources in a lecture demo: de trillingsbronnen | two-dimensional-waves-snells-law, phased-radar-electron-interference |
| critical angle | de grenshoek | | two-dimensional-waves-snells-law |
| ray / beam | de lichtstraal / de (licht)bundel | "de straal" stays the radius | Set 8 |
| crossing time | de looptijd | | Set 5 |
| matched drag / load | de aangepaste weerstand / de belasting | | Set 5 |
| leading / trailing flank | de voorflank / de achterflank | | Set 5 |
| double-angle formula | de verdubbelingsformule | as on 18.01 and 18.02 | Set 6 |
| fundamental frequency | de grondfrequentie | | Set 6 |
| Laplacian | de laplaciaan | | Set 6 |
| room pressure | de kamerdruk | | sound-waves, Set 6 |
| well-behaved function | een nette functie | | Set 6 |
| crossover | het overgangspunt | | Set 7 |
| trade (Δx against Δk) | de uitruil | | uncertainty-principle-2d-waves, Set 7 |
| Gaussian | de Gaussische functie / de Gaussische puls | 8.04 has "de Gaussfunctie ?": decide one form | Set 7 |
| easy axis | de doorlaatrichting | drop the "?" | polarization-polarizers |
| fast / slow axis | de snelle / langzame as | | wave-plates-radiation |
| half-wave plate | het halvegolfplaatje | | Set 9 |
| rest frame | het ruststelsel | | wave-plates-radiation |
| Poynting flux | de Poyntingflux | | wave-plates-radiation |
| glare / plane of incidence | de schittering / het invalsvlak | | em-waves-in-matter-brewster |
| decay constant (fall-off with depth) / penetration depth | de afnameconstante / de indringdiepte | damping in time stays "de dempingsconstante" | Set 9 |
| turn (of a circling charge) | de omloop | | Set 9 |
| out of phase (δ = π) | in tegenfase | "uit de pas" is only "out of step" | interference-soap-bubbles |
| sign flip on reflection | met omgekeerd teken; het omklappen | | interference-soap-bubbles, Set 10 |
| diffraction | de diffractie | on university pages; "buiging" is the High School choice | phased-radar-electron-interference, diffraction-resolution |
| array (of emitters) / main beam | de antennerij / de hoofdbundel | | phased-radar-electron-interference |
| ripple tank / strobe light | de golfbak / de stroboscoop | | phased-radar-electron-interference |
| dipole radiator / point source | de dipoolstraler / de puntbron | | Set 10 |
| optical path | de optische weglengte | | Set 10 |
| particle in a box | het deeltje in een doos | | quantum-and-gravitational-waves |
| four-digit numbers | closed: "2500", "3000 km" | five and more digits with a space ("40 000"); for the owner to confirm | diffraction-resolution, quantum-and-gravitational-waves |
| house rules (bracket placement) | titles, headings and frontmatter get no term bracket; never a term bracket inside a bracketed aside or directly before a citation bracket (move the citation) | Formula labels, bold run-in leads and choices may carry the first-use bracket | all |

## Additions (Account A, 2026-12-03, 8.033 Lectures 1 to 9 and Sets 1 to 3)

| English | Dutch | Note | First page |
|---|---|---|---|
| boost | *boost* (italic in body prose) | explained at first use: "de overgang naar een stelsel dat met constante snelheid beweegt"; no italics in summary, titles, labels ("Galilei-boost") | symmetry-galilean-invariance |
| Galilean symmetry / Galilean-invariant | de Galileisymmetrie / Galilei-invariant | the noun closed, the adjective with a hyphen | symmetry-galilean-invariance |
| Galilean relativity | de relativiteit volgens Galilei | | 8-033-problem-set-1 |
| Lorentz-invariant / a Lorentz invariant | lorentzinvariant / de Lorentzinvariant | adjective lower case, noun with a capital | lorentz-transformation |
| 4-vector | 4-vector | keeps its digit where the English has the digit; "viervector" only where the English spells it out | four-vectors-doppler-aberration |
| squared length | het kwadraat van de lengte | not "gekwadrateerde lengte" | four-vectors-doppler-aberration |
| proper time interval | het eigentijdinterval | | time-dilation-length-contraction |
| rest length | de rustlengte | | time-dilation-length-contraction |
| cross term | de kruisterm | | lorentz-transformation |
| the ether / ether wind / ether hypothesis | de ether / de etherwind / de etherhypothese | | speed-of-light-michelson-morley |
| stellar aberration | de aberratie van sterlicht | | speed-of-light-michelson-morley |
| angle of aberration | de aberratiehoek | | 8-033-problem-set-2 |
| null result | het nulresultaat | | 8-033-problem-set-2 |
| the 1600s | de 17e eeuw | | relativity-course-overview |
| wobble | de schommelbeweging | | 8-033-problem-set-1 |
| optional (problem) | facultatief | | 8-033-problem-set-1 |
| twin paradox / travelling twin | de tweelingparadox / de reizende tweelingzus | "tweelingzus" only where the English says "she" | doppler-aberration-twin-paradox |
| bubble chamber / particle track | het bellenvat / het deeltjesspoor | | doppler-aberration-twin-paradox |
| apparent (superluminal) speed | de schijnbare snelheid | | doppler-aberration-twin-paradox |
| spacelike-separated | ruimteachtig gescheiden | | doppler-aberration-twin-paradox |
| calculus of variations | de variatierekening | | doppler-aberration-twin-paradox |
| extremal aging | de extremale veroudering | | doppler-aberration-twin-paradox |
| geometric mean | het meetkundig gemiddelde | | doppler-aberration-twin-paradox |
| (satellite) constellation / position error | de constellatie / de positiefout | | doppler-aberration-twin-paradox |
| Euler–Lagrange equation | de vergelijking van Euler en Lagrange | decision 2; as on the other Dutch pages | geodesics-calculus-of-variations |
| machinery (mathematical) | het gereedschap | alternative to "het wiskundig apparaat" | geodesics-calculus-of-variations |
| hanging chain | de hangende ketting | the curve is "de kettinglijn" | geodesics-calculus-of-variations |
| free particle / freely falling particle | het vrije deeltje / het vrij vallende deeltje | | geodesics-calculus-of-variations |
| boundary term | de randterm | | geodesics-calculus-of-variations |
| bead / slide | de kraal / de glijbaan | | geodesics-calculus-of-variations |
| first integral / stationary path | de eerste integraal / het stationaire pad | | brachistochrone-catenary |
| airspeed / ground speed / crosswind | de snelheid ten opzichte van de lucht / de grondsnelheid / de zijwind | | 8-033-problem-set-2 |
| light sphere | de lichtbol | | 8-033-problem-set-2 |
| support (of a hanging chain or pendulum) | het ophangpunt | "steunpunt" only for base point | brachistochrone-catenary |
| uniform (mass distribution: rod, chain) | homogeen | "homogene ketting", "homogene staaf" | brachistochrone-catenary |
| leg (of a trip) / round trip / travel time | het traject / de tocht heen en terug / de reistijd | | 8-033-problem-set-2 |
| fractional difference | het relatieve verschil | | 8-033-problem-set-2 |
| runs slow by γ (a clock) | loopt een factor γ langzamer | never "loopt … achter" (that is an offset, not a rate) | 8-033-problem-set-2 |
| de staaf, de vorm, de krimp, de regel | hij/zijn | | 8-033-problem-set-2 |
| proper lifetime | de eigenlevensduur | | 8-033-problem-set-3 |
| pole vaulter / pole / barn | de polsstokhoogspringer (daarna "de springer") / de polsstok / de schuur | | 8-033-problem-set-3 |
| oblate / prolate ellipsoid | de afgeplatte / langgerekte ellipsoïde | | 8-033-problem-set-3 |
| circular cone / opening angle | de ronde kegel / de openingshoek | | 8-033-problem-set-3 |
| momentary rest frame | het momentane ruststelsel | | 8-033-problem-set-3 |
| evacuated tube | de vacuüm gepompte buis | not "vacuümbuis" (an electronic valve) | 8-033-problem-set-3 |
| Penrose–Terrell effect | het effect van Penrose en Terrell | decision 2 | 8-033-problem-set-3 |
| wave 4-vector (bracket) | golf-4-vector (wave four-vector) | the English bracket spells "four" so parity.py counts no extra digit | 8-033-problem-set-3 |
| core (of the Sun) / nuclei | de kern (core) / de kernen (nuclei) | bracket both where they meet on one page | momentum-energy-sun |
| momentum 4-vector / 4-momentum | de impuls-4-vector / de 4-impuls | English bracket "(momentum four-vector)" | momentum-energy-sun |
| energy–momentum relation | de energie-impulsrelatie | | momentum-energy-sun |
| mass-energy equivalence | de equivalentie van massa en energie | | momentum-energy-sun |
| unification | de eenwording | | momentum-energy-sun |
| inverse beta decay | het invers bètaverval (invers β-verval) | | momentum-energy-sun |
| sunquake | de zonnebeving | | momentum-energy-sun |
| propellant / fuel | de stuwstof / de brandstof | | force-acceleration-interstellar-travel |
| specific impulse / exhaust speed | de specifieke impuls / de uitstroomsnelheid | | force-acceleration-interstellar-travel |
| collider / particle accelerator | de deeltjesbotser / de deeltjesversneller | | force-acceleration-interstellar-travel |
| (Bussard) ramjet | de stuwstraalmotor (van Bussard) | | force-acceleration-interstellar-travel |
| inertial confinement fusion | fusie met traagheidsopsluiting | | force-acceleration-interstellar-travel |
| force / acceleration 4-vector | de kracht-4-vector / de versnellings-4-vector | English bracket "(force four-vector)" | force-acceleration-interstellar-travel |
| canister | de container | | force-acceleration-interstellar-travel |
| one twin | de tweelingzus / de tweelingbroer (or the name, or "elk van de twee") | never "de tweeling" for one person: "een tweeling" is the pair | 8-033-problem-set-4 |
| emission line / laboratory wavelength / Balmer lines | de emissielijn / de laboratoriumgolflengte / de Balmerlijnen | | 8-033-problem-set-4 |
| collapsed star / jets / precess | de ineengestorte ster / de jets ("twee smalle bundels (jets)") / precesseren | | 8-033-problem-set-4 |
| Doppler curve / headlight effect / forward beaming | de Dopplerkromme / het koplampeffect / het naar voren bundelen | | 8-033-problem-set-4 |
| half-angle / hemisphere | de halve tophoek / de halve bol | | 8-033-problem-set-4 |
| aberration formula | de aberratieformule | | 8-033-problem-set-4 |
| cosmic-ray muons | muonen uit de kosmische straling | | 8-033-problem-set-4 |
| coasting (stage) | de fase zonder versnelling | | 8-033-problem-set-4 |
| polar angle / azimuth / circle of latitude / great circle | de poolhoek / de azimut / de breedtecirkel / de grootcirkel | | 8-033-problem-set-4 |
| Fresnel drag coefficient | de meesleepcoëfficiënt van Fresnel | not "weerstandscoëfficiënt" (aerodynamic drag) | 8-033-problem-set-4 |
| calibration curve / hyperbola; calibrate | de ijkkromme / de ijkhyperbool; ijken | | 8-033-problem-set-4 |
| unit stick / page unit | de eenheidsstaaf / de pagina-eenheid | | 8-033-problem-set-4 |
| ramp (a quantity rising linearly) | een lineaire toename | | 8-033-problem-set-4 |
| Klein–Gordon equation | de vergelijking van Klein en Gordon | decision 2; replaces "de Klein-Gordonvergelijking" of the main list | atoms-photons-nuclei |
| mass excess / chart of nuclides | het massa-exces / de nuclidenkaart | | atoms-photons-nuclei |
| flame test / photocell | de vlamproef / de fotocel | | atoms-photons-nuclei |
| volume term / surface correction / pairing term / penalty term | de volumeterm / de oppervlaktecorrectie / de paringsterm / de strafterm | semi-empirical mass formula | atoms-photons-nuclei |
| quiz questions | no term brackets | they are frontmatter; choices may carry one | atoms-photons-nuclei |
| baryon number / conservation law | het baryongetal / de behoudswet | | particle-processes-unsolved-problems |
| matter particles / force carriers / intermediate particle | de materiedeeltjes / de krachtdragers / het tussendeeltje | | particle-processes-unsolved-problems |
| line width / natural width / Doppler broadening / gamma line | de lijnbreedte / de natuurlijke breedte / de Dopplerverbreding / de gammalijn | | particle-processes-unsolved-problems |
| nuclear transition / recoil loss / recoil term | de kernovergang / het terugslagverlies / de terugslagterm | | particle-processes-unsolved-problems |
| environmental (constants) / landscape / theory of everything | omgevingsgebonden / het landschap / de theorie van alles | | particle-processes-unsolved-problems |
| quantum limit / Planck units / vacuum value of the Higgs field | de quantumgrens / de Planckeenheden / de vacuümwaarde van het higgsveld | | particle-processes-unsolved-problems |
| exhaust (gas) | het uitlaatgas | exhaust speed stays "de uitstroomsnelheid" | 8-033-problem-set-5 |
| zero-momentum frame | het stelsel met totale impuls nul | | 8-033-problem-set-5 |
| drag (in air) / half-space / slab | de luchtweerstand / de halfruimte / de plaat | | 8-033-problem-set-5 |
| Hamilton's / Fermat's principle; Lagrange's equations of motion | het principe van Hamilton / van Fermat; de bewegingsvergelijkingen van Lagrange | | 8-033-problem-set-5 |
| resting point (of a spring) / script letter | de evenwichtsstand / de schrijfletter | | 8-033-problem-set-5 |
| partial fractions / small-angle approximation | de breuksplitsing / de kleinehoekbenadering | | 8-033-problem-set-5 |
| contraction (of a star) / constraint | de contractie / de nevenvoorwaarde | as the main list; not "samentrekking", "beperking" | 8-033-problem-set-5 |

## Additions (Account B, 2026-12-03)

8.044 Statistical Physics I (Year III). Orchestrator choices, binding for later 8.044 pages.

| English | Nederlands | Note | Page |
|---|---|---|---|
| random variable | de stochastische variabele | | one-random-variable |
| probability density | de kansdichtheid | | one-random-variable |
| cumulative distribution | de cumulatieve verdeling | | one-random-variable |
| mean | het gemiddelde | never "de verwachtingswaarde"; average is also "het gemiddelde" | one-random-variable |
| mean square | het gemiddelde kwadraat | | one-random-variable |
| variance / standard deviation | de variantie / de standaardafwijking | | one-random-variable |
| Gaussian (density) | Gaussisch, de Gaussische verdeling | capital G; "x is Gaussian" = "x is Gaussisch verdeeld" | one-random-variable |
| Poisson density | de Poissonverdeling | | one-random-variable |
| Bose–Einstein density | de kansdichtheid van Bose en Einstein | decision 2 | one-random-variable |
| sifting property / unit step | de zeefeigenschap / de eenheidsstap | | one-random-variable |
| random walk | de toevalsbeweging | as in the 8.044 main list; reviewer notes students also say "random walk" | one-random-variable |
| joint / marginal / conditional density | de gezamenlijke / marginale / voorwaardelijke kansdichtheid | | two-random-variables |
| statistically independent (S.I.) | statistisch onafhankelijk (statistically independent, S.I.) | English abbreviation kept in the bracket | two-random-variables |
| jointly Gaussian | gezamenlijk Gaussisch | | two-random-variables |
| slice (of a joint density) | de snede | | two-random-variables |
| fundamental law of conditional probability | de fundamentele wet van de voorwaardelijke kans | not "grondwet" | two-random-variables |
| identically distributed | identiek verdeeld | never "gelijk verdeeld" (reads as uniform) | sums-central-limit-theorem |
| Lorentzian (density) | de Lorentzverdeling (Lorentzian), ook Cauchyverdeling | "Lorentzkromme" only for the curve's shape | sums-central-limit-theorem |
| half-step correction | de continuïteitscorrectie | | sums-central-limit-theorem |
| central limit theorem | de centrale limietstelling | | sums-central-limit-theorem |
| \text{prob}, \text{given} | \text{kans}, \text{gegeven} | Var, erfc unchanged | one-random-variable |
| triple product rule / reciprocal rule | de drievoudige productregel / de omkeerregel | not "cyclische regel" (8.01 uses that for unit vectors) | thermodynamic-variables |
| state space / state variable | de toestandsruimte / de toestandsvariabele | | thermodynamic-variables |
| transients | de overgangsverschijnselen | | thermodynamic-variables |
| dilute gas | het ijle gas | | thermodynamic-variables |
| path (of a process) | de weg | | first-law |
| free expansion | de vrije expansie | | first-law |
| adiabat | de adiabaat | | first-law |
| constraint | de beperking | "randvoorwaarde" is reserved for boundary condition | microcanonical-ensemble |
| energy shell | de energieschil | | microcanonical-ensemble |
| root mean square (statistical) | de wortel uit het gemiddelde kwadraat (root mean square, rms) | "de effectieve waarde" (decision 23) only for alternating current | microcanonical-ensemble |
| bath (reservoir) | het warmtebad (of reservoir) | | entropy-temperature-second-law |
| vacancy / interstitial site | de vacature / de tussenroosterplaats | | entropy-thermodynamic-variable |
| member (of an ensemble) | het lid | | entropy-thermodynamic-variable |
| Gibbs free energy | de vrije enthalpie van Gibbs (Gibbs free energy) | TERMEN main list (marked ?); keeps G apart from F on pages with both; owner may settle | maxwell-relations |
| magic square / cross derivative | het magische vierkant / de kruisafgeleide | | maxwell-relations |
| isentropic | isentroop | | maxwell-relations |
| script E (on a slide) | de schrijfletter E | not "sierletter" | microcanonical-ensemble |
| refrigerator / heat pump | de koelmachine / de warmtepomp | | heat-engines-carnot |
| coefficient of performance | de prestatiecoëfficiënt | | heat-engines-carnot |
| working substance / figure of merit | de werkstof / de maatstaf | | heat-engines-carnot |
| rubber band | het elastiekje | | heat-engines-carnot |
| subsystem / remainder | het deelsysteem / de rest | | canonical-ensemble |
| normalizing constant / prefactor | de normeringsconstante / de voorfactor | | canonical-ensemble |
| impurity / correct Boltzmann counting | de onzuiverheid / de correcte Boltzmanntelling | | canonical-examples |
| linear rotor / vibrational mode / rotational temperature | de lineaire rotator / de trillingsmode / de rotatietemperatuur | | polyatomic-gases |
| energy gap / frozen out | de energiekloof / uitgevroren | "het gedrag bij een energiekloof" | polyatomic-gases |
| energy flux onto a surface | de energiestroomdichtheid op een oppervlak | | thermal-radiation |
| detailed balance / absorber | het gedetailleerde evenwicht / de absorbeerder | | thermal-radiation |
| sample (experimental) | het monster | not "preparaat" | paramagnets |
| millikelvin range | het millikelvingebied; "enkele millikelvin" | unit names take no plural | paramagnets |
| ordering temperature / initial cooling stage | de ordeningstemperatuur / de eerste koeltrap | | paramagnets |
| exchange operator | de verwisselingsoperator | not "uitwisselings-" (exchange degeneracy is a different idea) | identical-particles |
| Slater determinant | de Slaterdeterminant | | identical-particles |
| at zero temperature | bij het absolute nulpunt | or "bij $T = 0$" where the English has the maths | identical-particles |
| single-particle / many-particle state | de eendeeltjestoestand / de veeldeeltjestoestand | | identical-particles |
| non-interacting | niet-wisselwerkend, zonder wisselwerking | both fine | identical-particles |
| grand canonical ensemble | het grootkanonieke ensemble | one word | grand-canonical-ensemble |
| bulk gas | het gas in het vat | | grand-canonical-ensemble |
| Fermi sphere / dressed (quasiparticle) | de Fermibol / aangekleed | | free-fermi-gas |
| per unit volume | per volume-eenheid | | free-fermi-gas |
| Chandrasekhar limit / mass | de limiet van Chandrasekhar / de Chandrasekharmassa | | white-dwarfs |
| companion (binary star) | de begeleider | | white-dwarfs |
| critical density (Bose–Einstein condensation) | de kritische dichtheid | not "kritieke dichtheid", which is the cosmological term | bose-einstein-condensation |
| superfluid (adjective) | superfluïde | not "supervloeibaar" | bose-einstein-condensation |
| condensate / condensate fraction | het condensaat / de condensaatfractie | | bose-einstein-condensation |
| Pomeranchuk effect | het Pomeranchukeffect | | zero-point-energy-fluctuations |
| combined bracket | "(Grüneisen rule; dia 4c)" | allowed in bold run-ins to avoid stacking; in prose ", zie dia N" | zero-point-energy-fluctuations |
| prepared (ensemble) | geprepareerd | never "voorbereid" | 8-044-problem-set-1 |
| skin depth / decay length | de indringdiepte / de vervallengte | | 8-044-problem-set-1 |
| wings (of a density) | de uitlopers | | 8-044-problem-set-1 |
| English brackets in problem sets | never in a quiz/answer choice or a mistake note (a clue); put it at the next use in a hint, solution or prose | orchestrator rule | 8-044-problem-set-1 |
| target (ion beam) / nearest neighbour | de trefplaat / de naaste buur | | 8-044-problem-set-2 |
| Holtsmark distribution | de Holtsmarkverdeling | | 8-044-problem-set-2 |
| cap (of a sphere) | de bolkap | | 8-044-problem-set-2 |
| exponential density | de exponentiële kansdichtheid | not "exponentiële verdeling" | 8-044-problem-set-2 |
| integrate (a primitive) with respect to x | integreren naar x (bij vaste y) | "over" only for a definite integral or a range | 8-044-problem-set-3 |
| leg (of a path) / sweep | het stuk / de doorgang | | 8-044-problem-set-3 |
| exactness test (of a differential) | de toets | as in thermodynamic-variables | 8-044-problem-set-3 |
| partition (movable wall) | de scheidingswand | kept apart from "de toestandssom" (partition function) | 8-044-problem-set-5 |
| entropy of mixing / Gibbs paradox | de mengentropie / de paradox van Gibbs | | 8-044-problem-set-5 |
| relabelling | de hernummering | | 8-044-problem-set-5 |
| Curie law paramagnet (the model) | de Curieparamagneet | bare "paramagnet" stays "de paramagnetische stof" | 8-044-problem-set-4 |
| hold (a variable) fixed | constant houden | not "vasthouden" | 8-044-problem-set-4 |
| contours (of a density) / tilt | de niveaulijnen / de scheefstand | | 8-044-problem-set-4 |
| torsional pendulum / perfect square / geometric mean | de torsieslinger / het volkomen kwadraat / het meetkundig gemiddelde | | 8-044-problem-set-7 |
| sharper (more precisely defined) angle | een scherper bepaalde hoek | never "scherpere hoek" (= more acute) | 8-044-problem-set-7 |
| stepped surface / terrace / step / kink | het getrapte kristaloppervlak / het terras / de trede / de knik | | 8-044-problem-set-8 |
| corner / edge / face site | de hoekplaats / de randplaats / de vlakplaats | | 8-044-problem-set-8 |
| (complementary) error function | de (complementaire) errorfunctie | TERMEN main list; one-random-variable aligned from "foutfunctie" | 8-044-problem-set-8 |
| significant figures | significante cijfers | not just "cijfers" | 8-044-problem-set-8 |
| resistance (the quantity) / resistor | de weerstandswaarde / de weerstand | | 8-044-problem-set-9 |
| equivalent circuit | het vervangingsschema | | 8-044-problem-set-9 |
| matched line / load; low-pass filter | de aangepaste lijn / belasting; het laagdoorlaatfilter | | 8-044-problem-set-9 |
| approach (method) | de aanpak | not "de benadering" (= approximation) | 8-044-problem-set-10 |
| occupation number representation | de bezettingsgetalrepresentatie | | 8-044-problem-set-10 |
| Langmuir isotherm / Shannon entropy | de Langmuirisotherm / de Shannonentropie | | 8-044-problem-set-10 |
| impurity atom | het onzuiverheidsatoom | | 8-044-problem-set-11 |
| phase separation (of a mixture) | ontmengen | not "uiteenvallen" | 8-044-problem-set-11 |
| isotope | de isotoop | | 8-044-problem-set-11 |
| (8.05) finite / infinite square well | de eindig / oneindig diepe rechthoekige put | | wave-mechanics-eigenstates |
| hard wall / delta-function well | de harde wand / de deltaput | | one-d-spectrum-variational |
| trial function / trial state | de proeffunctie / de proeftoestand | next to "proefgolffunctie" | one-d-spectrum-variational |
| critical point of a functional | het stationaire punt | decision 19 | one-d-spectrum-variational |
| kernel (of an integral) | de integraalkern | "de kern" stays for the kernel (null space) of an operator | wave-mechanics-eigenstates |
| regular potential | de reguliere potentiaal | not "regelmatig" | wave-mechanics-eigenstates |
| spin one-half | spin ½ (prose); spin-½ (adjective) | never "spin een half" | one-d-spectrum-variational |
| position | de plaats | never "positie" | wave-mechanics-eigenstates |
| expectation value (quantum) | de verwachtingswaarde | in 8.044 "mean" stays "het gemiddelde" | wave-mechanics-eigenstates |
| conjugate transpose | de geconjugeerde getransponeerde | same matrix as "de hermitisch geconjugeerde"; link the names once where both appear | spin-one-half-states-operators |
| dot product (n·S, next to a state inner product) | het scalair product | "het inproduct" stays for states | spin-one-half-states-operators |
| finite-difference matrix / space quantization | de matrix van eindige differenties / de ruimtequantisatie | | position-momentum-stern-gerlach |
| English brackets and the quiz | the quiz is shown at the end of the page: a term used in the body gets its bracket in the body | orchestrator rule | position-momentum-stern-gerlach |
| null T, range T (Axler/Zwiebach notation) | `\text{null}`, `\text{range}` stay English in maths; prose "de nulruimte (null space)", "het bereik (range)" | operator names like dim, tr | linear-operators-matrices |
| respects sums and multiples | voert sommen over in sommen en veelvouden in veelvouden | | linear-operators-matrices |
| additive inverse / field (algebra) | de tegengestelde vector / het lichaam | | vector-spaces-dimensionality |
| rank–nullity theorem | de dimensiestelling | | linear-operators-matrices |
| adjoint (of an operator) / self-adjoint | de geadjungeerde (hij/zijn) / zelfgeadjungeerd | not the 18.06 adjugate ("de geadjugeerde matrix") | adjoints-hermitian-operators |
| inner product space / Cauchy sequence | de inproductruimte / de Cauchyrij | | eigenvalues-inner-products |
| right shift | de rechtsverschuiving | | adjoints-hermitian-operators |
| Schwarz inequality | de ongelijkheid van Cauchy-Schwarz (Schwarz inequality) | Account B uses the main-list form | eigenvalues-inner-products |

## Additions (Account A, 2026-12-04, 8.033 Lectures 15 to 17 and Sets 6 and 7)

| English | Dutch | Note | First page |
|---|---|---|---|
| centre-of-momentum frame / centre-of-mass frame (relativity) | het massamiddelpuntsstelsel, kortweg het CM-stelsel | not "impulsmiddelpuntstelsel" (orchestrator decision 2026-12-04; the 8.01 pages use the same word) | 8-033-problem-set-6 |
| back to back (two particles) | in tegengestelde richtingen | never "rug aan rug" | 8-033-problem-set-6 |
| target / fixed target | het doelwit / het vaste doelwit | "machine met een stilstaand doelwit" in Set 6 is fine | 8-033-problem-set-6 |
| beam energy / colliding beams / available energy | de bundelenergie / botsende bundels / de beschikbare energie | | 8-033-problem-set-6 |
| bending radius / payload / burn (rocket) | de kromtestraal / de nuttige lading / de brandfase | | 8-033-problem-set-6 |
| stopping potential / work function / cutoff wavelength | de remspanning / de uittree-energie / de grensgolflengte | | 8-033-problem-set-6 |
| catenoid / soap film | de catenoïde / het zeepvlies | | 8-033-problem-set-6 |
| up quark / down quark | de upquark / de downquark | one word, like de topquark | 8-033-problem-set-7 |
| Gaussian units | Gausseenheden | not "Gaussische eenheden" | maxwell-equations-four-potential |
| excited state / recoil energy / soft photon | de aangeslagen toestand / de terugslagenergie / het foton energiearm | | 8-033-problem-set-7 |
| field matrix | de veldmatrix | | 8-033-problem-set-7 |
| current 4-vector / 4-current / 4-potential | de stroom-4-vector (current four-vector) / de 4-stroom / de 4-potentiaal | the 8.033 pages keep the digit; the main list's "de vierstroom" is not used here | electricity-implies-magnetism |
| proper charge density / proper density / proper duration | de eigenladingsdichtheid / de eigendichtheid / de eigentijdsduur | | maxwell-equations-four-potential |
| Lorentz gauge (the slides' name) | de Lorentzijk; "de voorwaarde van de Lorentzijk opleggen" | the main list's "Lorenz gauge: de Lorenzijk" for the physicist's spelling | maxwell-equations-four-potential |
| runaway solution | de wegloopoplossing | main list form; not "weglopende oplossing" | maxwell-equations-four-potential |
| locally inertial frame / general covariance | het lokale inertiaalstelsel / de algemene covariantie | | equivalence-principle-metrics |
| gravitational acceleration (GM/r²) | de gravitatieversnelling | "de valversnelling" stays for g at the Earth | equivalence-principle-metrics |
| fly in the ointment | een addertje onder het gras | | maxwell-equations-four-potential |

## Additions (Account A, 2026-12-04, 8.033 Lectures 18 to 20)

| English | Dutch | Note | First page |
|---|---|---|---|
| deceleration parameter / deceleration | de vertragingsparameter / de vertraging | | frw-metric-expansion |
| coasting universe (q₀ = 0) | het heelal zonder vertraging | not the rocket's "fase zonder versnelling" | frw-metric-expansion |
| hot big bang / big bang nucleosynthesis | de hete oerknal / de oerknalnucleosynthese | as in hs-8 and 8.286 | evidence-for-the-big-bang |
| dark ages | de donkere eeuwen | as in 8.286 | expanding-universe-history |
| black-body curve | de zwartelichaamskromme | as in 8.286 | evidence-for-the-big-bang |
| standard candles, rulers, clocks | standaardkaarsen, -maatlatten, -klokken | | evidence-for-the-big-bang |
| fluctuation generator / amplifier | de fluctuatiegenerator / de fluctuatieversterker | | expanding-universe-history |
| galaxy clustering | de clustering van sterrenstelsels | | evidence-for-the-big-bang |
| Cepheid variable star | de cepheïde | lower case, as in 8.286 | evidence-for-the-big-bang |

## Additions (Account A, 2026-12-04, 8.033 Set 8 and Lectures 22 to 26)

| English | Dutch | Note | First page |
|---|---|---|---|
| quiz (MIT in-class test) | de toets | "eindtentamen" only for the final exam; never "tentamen" for a quiz | 8-033-problem-set-6 |
| power law | de machtswet | not "machtsfunctie" | 8-033-problem-set-8 |
| trial form / trial solution | de proefoplossing | | 8-033-problem-set-8 |
| favoured model / universe | het voorkeursmodel / het voorkeursheelal | Plot label "voorkeur" | 8-033-problem-set-8 |
| bounce | de terugvering | | 8-033-problem-set-8 |
| origin event / border curve / vacuum parameter | de oorsprongsgebeurtenis / de grenskromme / de vacuümparameter | | 8-033-problem-set-8 |
| curvature constant / Birkhoff's theorem | de krommingsconstante / de stelling van Birkhoff | | 8-033-problem-set-8 |
| flat-minded creatures | wezens die alleen in twee dimensies denken | | 8-033-problem-set-8 |
| binary pulsar | de binaire pulsar | not "dubbelpulsar" (reads as double pulsar) | schwarzschild-black-holes |
| free-fall time | de vrijevaltijd | | schwarzschild-black-holes |
| tidal stretching | de uitrekking door de getijdenkrachten | | schwarzschild-black-holes |
| shell coordinates / shell observers / excess radius | de schilcoördinaten / de schilwaarnemers / het straaloverschot | | schwarzschild-black-holes |
| river model / Shapiro time delay | het riviermodel / de Shapirovertraging | | schwarzschild-black-holes |
| cosmic clumpiness / seed fluctuations / physical density (ω) | de kosmische klonterigheid / de kiemfluctuaties / de fysische dichtheid | | cosmology-roundup-mysteries |
| radiation / matter domination | de stralingsgedomineerde / materiegedomineerde fase | | cosmology-roundup-mysteries |
| star cluster / buzz word | de sterrenhoop / het modewoord | | evidence-for-black-holes |
| combined term-and-slide bracket in prose ("(black holes; dia 70)") | allowed on the 8.033 pages | orchestrator decision 2026-12-04: earlier reviewed 8.033 pages use it; no need to rewrite | cosmology-roundup-mysteries |
| last stable orbit | de laatste stabiele baan | the slides' name for the ISCO; "binnenste stabiele cirkelbaan" where the English says "innermost stable circular orbit" | schwarzschild-orbits-perihelion |
| tourist orbit | de toeristenbaan | | schwarzschild-orbits-perihelion |
| the Higgs / Higgs particle | het higgsdeeltje | "het higgsboson" stays for "Higgs boson" | lensing-evidence-for-gr |
| arcsecond / microarcsecond | de boogseconde / de microboogseconde | singular below 1: "0,87 boogseconde" | lensing-evidence-for-gr |
| distance of closest approach | de kleinste afstand | | lensing-evidence-for-gr |
| white hole | het witte gat / een wit gat | | 8-033-problem-set-9 |
| dilute (black hole) | ijl | as "het ijle gas" | 8-033-problem-set-9 |
| bookkeeper / in the bookkeeper's account | de "boekhouder" / volgens de boekhouder | | 8-033-problem-set-9 |
| shell clock / shell speed / shell distance | de schilklok / de schilsnelheid / de schilafstand | | 8-033-problem-set-9 |
| wristwatch time | de tijd op het polshorloge | | 8-033-problem-set-9 |
| clock gain / loss (accumulated) | de voorsprong / de achterstand ("loopt voor/achter") | rates stay "loopt sneller/langzamer" | 8-033-problem-set-9 |
| standard Schwarzschild form | de standaardvorm van de Schwarzschildmetriek | | 8-033-problem-set-9 |

## Additions (Account A, 2026-12-04, 18.06 Lectures 1 to 4)

| English | Dutch | Note | First page |
|---|---|---|---|
| pivot | het pivotelement (het/zijn; plural pivotelementen) | resolves the main list's "?" | elimination-with-matrices |
| pivot position / pivot row | de pivotpositie / de pivotrij | | elimination-with-matrices |
| multiplier (elimination) | de multiplicator | as the Lagrange multiplier | elimination-with-matrices |
| upper / lower triangular matrix | de bovendriehoeksmatrix / de benedendriehoeksmatrix | | elimination-with-matrices |
| augmented matrix | de aangevulde matrix; verb "aanvullen" | resolves the "?" | elimination-with-matrices |
| row picture / column picture | het rijbeeld / het kolombeeld | resolves the "?" | geometry-of-linear-equations |
| back substitution / forward elimination | de terugsubstitutie / de voorwaartse eliminatie | | elimination-with-matrices |
| Gauss–Jordan elimination | de eliminatie van Gauss en Jordan | | multiplication-and-inverse-matrices |
| associative / commutative law | de associatieve / commutatieve eigenschap | | elimination-with-matrices |
| left / right inverse | de linkerinverse / de rechterinverse | | multiplication-and-inverse-matrices |
| block multiplication / operation count | de blokvermenigvuldiging / het aantal bewerkingen | | multiplication-and-inverse-matrices |
| cycle (permutation) | de cyclus (plural cycli) | | factorization-a-lu |
| shape (of a matrix) | de afmetingen (plural), or a compound "3 × 5-matrix" | | factorization-a-lu |
| random matrix | een toevallig (aselect) gekozen matrix | never "willekeurig", which means arbitrary | geometry-of-linear-equations |
| calculus | de analyse (calculus) | as in 18.01 and 18.02 | factorization-a-lu |
| basic (most basic factorisation) | fundamenteel | not "elementair", a technical word here; avoid "kern-" compounds near the nullspace | factorization-a-lu |

## Additions (Account A, 2026-12-04, 18.06 Lectures 5 to 7 and Set 1)

| English | Dutch | Note | First page |
|---|---|---|---|
| echelon form / reduced row echelon form | de rijtrapvorm / de gereduceerde rijtrapvorm | for all of 18.06; the main list's "de trapvorm" is the "ook" form | solving-ax-0-special-solutions |
| row operation | de rijbewerking | not "rijoperatie" | 18-06-problem-set-1 |
| size of a square matrix | van orde n | "van afmetingen m × n" when both are given | transposes-permutations-vector-spaces |
| pivot entries (of a solution vector) | de pivotcomponenten | | solving-ax-0-special-solutions |
| nullspace matrix / main diagonal | de nulruimtematrix / de hoofddiagonaal | | solving-ax-0-special-solutions |
| distributive law / closed under | de distributieve eigenschap / gesloten onder | | transposes-permutations-vector-spaces |
| union / intersection | de vereniging / de doorsnede | | column-space-and-nullspace |
| solve for x | oplossen naar x | | solving-ax-0-special-solutions |
| "Ax = b is solvable exactly when" | "Ax = b is oplosbaar precies als" | not "is precies oplosbaar" | column-space-and-nullspace |

## Additions (Account A, 2026-12-04, 18.06 Lectures 8 to 10 and Set 2)

| English | Dutch | Note | First page |
|---|---|---|---|
| condition for solvability | de oplosbaarheidsvoorwaarde | | solving-ax-b-complete-solution |
| full column rank / full row rank | volle kolomrang / volle rijrang | | solving-ax-b-complete-solution |
| zero row / zero combination / free column | de nulrij / de nulcombinatie / de vrije kolom | | solving-ax-b-complete-solution |
| span (verb / noun) | opspannen / het opspansel | decision 19 | independence-basis-dimension |
| test (for a basis) | het criterium | "toets" is for an MIT quiz | independence-basis-dimension |
| the (i, j) entry | het element $(i, j)$ | | 18-06-problem-set-2 |
| closure | de geslotenheid | | 18-06-problem-set-2 |
| the lesson's quiz (the site's own) | de quiz van de les | never "toets" | 18-06-problem-set-2 |
| a sequence of vectors | een stelsel vectoren | not "een rij vectoren" (clashes with a matrix row) | independence-basis-dimension |
| small-world graphs | kleinewereldgrafen | 18.06 form; main list "het kleinewereldnetwerk" | four-fundamental-subspaces |
| goof | een blunder | | independence-basis-dimension |

## Additions (Account A, 2026-12-04, 18.06 Lectures 11 to 14 and Set 3)

| English | Dutch | Note | First page |
|---|---|---|---|
| matrix space | de matrixruimte | | matrix-spaces-rank-one |
| connected graph / incidence matrix / loop current | de samenhangende graaf / de incidentiematrix / de lusstroom | network loop "de lus" as in 8.02 | graphs-networks-incidence-matrices |
| conductance | de geleidingswaarde | settled 2026-12-04 (owner left it to Account A): "de geleidbaarheid" stays conductivity | graphs-networks-incidence-matrices |
| current source | de stroombron | | graphs-networks-incidence-matrices |
| orthogonal complement | het orthogonale complement | inflected, everywhere | orthogonal-vectors-and-subspaces |
| fundamental theorem of linear algebra | de hoofdstelling van de lineaire algebra | | orthogonal-vectors-and-subspaces |
| trace | het spoor | | matrix-spaces-rank-one |
| sparse | ijl | | graphs-networks-incidence-matrices |
| clear a column (below its pivot) | onder het pivotelement nul maken | never "vrijmaken" (clashes with free variables) | 18-06-problem-set-3 |

## Additions (Account A, 2026-12-04, 18.06 Lectures 15 to 17 and Set 4)

| English | Dutch | Note | First page |
|---|---|---|---|
| least-squares solution | de kleinstekwadratenoplossing | | projection-matrices-least-squares |
| squared error | de kwadratische fout | never "gekwadrateerde" | projection-matrices-least-squares |
| error vector / error part | de fout / het foutdeel | a mistake is "de vergissing" on these pages | projections-onto-subspaces |
| normalize / normalized | normeren / genormeerd | | orthogonal-matrices-gram-schmidt |
| overflow / underflow | de overloop / de onderloop | | orthogonal-matrices-gram-schmidt |
| estimation / hat (x̂) / trigonometry | de schattingstheorie / het dakje / de goniometrie | | projection-matrices-least-squares |
| possible / impossible (answer choices) | Mogelijk / Onmogelijk | | 18-06-problem-set-4 |
| set of vectors | de verzameling | "het stelsel" for a sequence | 18-06-problem-set-4 |

## Additions (Account A, 2026-12-04, 18.06 Lectures 18 to 20 and Set 5)

| English | Dutch | Note | First page |
|---|---|---|---|
| big formula (of the determinant) | de grote formule | | determinant-formulas-cofactors |
| cofactor / cofactor formula / cofactor matrix | de cofactor / de cofactorformule / de cofactormatrix | | determinant-formulas-cofactors |
| cofactor expansion (along a row) | de cofactorontwikkeling (naar een rij) | "ontwikkelen naar" a row or column, never "langs" | determinant-formulas-cofactors |
| minor | de minor | as in 18.02, no bracket | determinant-formulas-cofactors |
| size of a determinant | de orde | "van orde $n - 1$", "één orde lager" | determinant-formulas-cofactors |
| counter-diagonal | de antidiagonaal | | properties-of-determinants |
| well defined | goed gedefinieerd | | properties-of-determinants |
| sequence (of numbers) | de getallenrij | "de rij" is a matrix row | determinant-formulas-cofactors |
| box / edges / faces | het blok / de ribben / de zijvlakken | never "de zijden" for edges | cramers-rule-inverse-volume |
| right-handed / left-handed | rechtshandig / linkshandig | | cramers-rule-inverse-volume |
| unit cube | de eenheidskubus | | cramers-rule-inverse-volume |
| "properly" (a parallelepiped) | strikt genomen | | cramers-rule-inverse-volume |
| skew-symmetric | antisymmetrisch | | 18-06-problem-set-5 |
| solution space / zero function | de oplossingsruimte / de nulfunctie | | 18-06-problem-set-5 |
| spanning vectors | opspannende vectoren | | 18-06-problem-set-5 |
| ground (a node) | aarden | "(ground)" at first use | 18-06-problem-set-5 |

## Additions (Account A, 2026-12-04, 18.06 Lectures 21 to 23 and Set 6)

| English | Dutch | Note | First page |
|---|---|---|---|
| eigenvector matrix / eigenvalue matrix | de eigenvectormatrix / de eigenwaardematrix | | diagonalization-and-powers |
| difference equation | de differentievergelijking | | diagonalization-and-powers |
| Fibonacci numbers | de Fibonaccigetallen | | diagonalization-and-powers |
| grows by a factor of about … | "wordt ongeveer … keer zo groot", "groeit met een factor van ongeveer …" | never "neemt toe met …" (reads as adding) | diagonalization-and-powers |
| complex conjugate pair | het complex geconjugeerde paar | | eigenvalues-and-eigenvectors |
| rotation (matrix) | de rotatie | as in orthogonal-matrices-gram-schmidt; "gedraaid", "een draai" for the turning itself | eigenvalues-and-eigenvectors |
| stretch factor | de rekfactor | | eigenvalues-and-eigenvectors |
| blow up | exploderen | the "ook" form of "onbegrensd groeien", as in 18.03 | differential-equations-exp-at |
| uncouple | ontkoppelen | | differential-equations-exp-at |
| unit disc / left half-plane / complex plane | de eenheidsschijf / het linkerhalfvlak / het complexe vlak | | differential-equations-exp-at |
| power series / geometric series / factorials | de machtreeks / de meetkundige reeks / de faculteiten | | differential-equations-exp-at |
| reflection / reflect (in a line) | de spiegeling / spiegelen in de lijn | | 18-06-problem-set-6 |
| slope / intercept (of a fitted line) | de helling / het snijpunt met de verticale as | | 18-06-problem-set-6 |
| cross term | de kruisterm | | 18-06-problem-set-6 |
| right triangle | de rechthoekige driehoek | | 18-06-problem-set-6 |
| trace in `\operatorname{trace}` | left in English | parity.py allows changes only inside `\text{}`; in prose and `\text{}` it is "het spoor" | eigenvalues-and-eigenvectors |

## Additions (Account A, 2026-12-04, 18.06 Lectures 25 to 27)

| English | Dutch | Note | First page |
|---|---|---|---|
| upper-left (sub)determinants | de deeldeterminanten linksboven / de determinanten linksboven | | symmetric-matrices-positive-definite |
| positive definiteness | de positieve definietheid | | symmetric-matrices-positive-definite |
| the spectral theorem / principal axis theorem | de spectraalstelling / de hoofdassenstelling | as in 8.05 | symmetric-matrices-positive-definite |
| conjugate transpose / Hermitian / unitary | de geconjugeerde getransponeerde / hermitisch / unitair | as in 8.05 | complex-matrices-fft |
| the sixth roots of one | de zesdemachtswortels uit één | | complex-matrices-fft |
| fix-up factors | de correctiefactoren | | complex-matrices-fft |
| completing the square | kwadraatafsplitsen | as in 18.02 | positive-definite-matrices-minima |
| bowl / saddle | de kom / het zadel | | positive-definite-matrices-minima |
| second-difference matrix | de matrix van tweede differenties | never the hyphenated "tweede-differentiematrix" | positive-definite-matrices-minima |
| major / middle / minor axis | de lange / middelste / korte as | settles the "?" of the main list for 18.06 | positive-definite-matrices-minima |
| lopsided football | een ongelijkmatig platgedrukte rugbybal | all three axes differ | positive-definite-matrices-minima |

## Additions (Account A, 2026-12-04, 18.06 Lecture 24 and Sets 7 and 8)

| English | Dutch | Note | First page |
|---|---|---|---|
| handedness (of a box) | de oriëntatie | with rechtshandig / linkshandig as in cramers-rule-inverse-volume | 18-06-problem-set-7 |
| sheared | afgeschoven | as 18.02's "de afschuiving (shear)" | 18-06-problem-set-7 |
| closed form | de gesloten vorm | | 18-06-problem-set-7 |
| recurrence | de recursie | | 18-06-problem-set-7 |
| shift (of eigenvalues) | de verschuiving | | 18-06-problem-set-7 |
| elementary matrix | de elementaire matrix | | 18-06-problem-set-7 |
| region (P, Q) | de regio | | markov-matrices-fourier-series |
| fitting the initial condition | "afstemmen op de begintoestand" | neither "fitten" (data) nor "aanpassen" | markov-matrices-fourier-series |
| move (club members between groups) | overstappen | never "verhuizen" | markov-matrices-fourier-series |
| bold heading with a term-and-lecture bracket | put the term last in the heading | "Inverse, volume en de regel van Cramer (Cramer's rule; college 20)" | 18-06-problem-set-7 |

## Additions (Account A, 2026-12-04, 18.06 Lectures 28 and 29)

| English | Dutch | Note | First page |
|---|---|---|---|
| similar matrices / similarity | gelijkvormige matrices / de gelijkvormigheid | decision 19 | similar-matrices-jordan-form |
| Jordan form / Jordan block / Jordan matrix | de Jordannormaalvorm / het Jordanblok / de Jordanmatrix | never "de Jordanvorm" | similar-matrices-jordan-form |
| family (of similar matrices) / loner | de familie / de eenling | | similar-matrices-jordan-form |
| singular value decomposition / singular value | de singulierewaardenontbinding / de singuliere waarde | spelling settled (one word, as kleinstekwadratenmethode): the "?" in the main list can go | singular-value-decomposition |
| stretching numbers | de rekfactoren | | singular-value-decomposition |

## Additions (Account A, 2026-12-04, 18.06 Lectures 30 and 31)

| English | Dutch | Note | First page |
|---|---|---|---|
| linear transformation | de lineaire transformatie | as in 18.02 and 18.03; the title of Lecture 30 | linear-transformations-matrices |
| map / mapping | de afbeelding | | linear-transformations-matrices |
| input / output (space) | de invoer / de uitvoer (de invoerruimte) | | linear-transformations-matrices |
| eigenvector basis | de eigenvectorbasis | | linear-transformations-matrices |
| cubics / quadratics | derdegraadsveeltermen / tweedegraadsveeltermen | | linear-transformations-matrices |
| non-examples | tegenvoorbeelden | | linear-transformations-matrices |
| fails (a rule) | voldoet niet (aan) | never "faalt" | linear-transformations-matrices |
| image compression / gray-scale image / pixel basis | de beeldcompressie / het grijswaardenbeeld / de pixelbasis | | change-of-basis-compression |
| checkerboard vector / all-ones vector | de schaakbordvector / de vector met alleen enen | | change-of-basis-compression |
| Haar wavelets / wavelet matrix / wavelet transform | de Haarwavelets / de waveletmatrix / de wavelettransformatie | | change-of-basis-compression |
| discrete cosine transform / DC vector | de discrete cosinustransformatie / de DC-vector | | change-of-basis-compression |
| frame (video) | het beeld | "(frame)" at first use | change-of-basis-compression |

## Additions (Account A, 2026-12-04, 18.06 Lecture 33 and Problem Sets 9 and 10)

| English | Dutch | Note | First page |
|---|---|---|---|
| two-sided / left / right inverse | de tweezijdige / linker- / rechterinverse; eenzijdige inverse | | left-right-inverses-pseudoinverse |
| one-to-one | één-op-één | | left-right-inverses-pseudoinverse |
| kills (a vector) | beeldt af op nul | | left-right-inverses-pseudoinverse |
| spectral decomposition; spectral sum | de spectrale ontbinding; de spectrale som | | 18-06-problem-set-9 |
| unit eigenvector | de eenheidseigenvector | | 18-06-problem-set-9 |
| borderline value | de grenswaarde | kept apart from "het grensgeval" | 18-06-problem-set-9 |
| longer / shorter axis | de langere / kortere as | "de lange / korte as" stays for major/minor axis | 18-06-problem-set-9 |
| saddle point; indefinite | het zadelpunt; indefiniet | | 18-06-problem-set-9 |
| device (a trick) | de kunstgreep | | 18-06-problem-set-9 |
| shift (to A − sI) | verschuiven naar | matches "de verschuiving" | 18-06-problem-set-9 |
| Fourier matrix for four points; root of unity | de Fouriermatrix voor vier punten; de eenheidswortel | | 18-06-problem-set-10 |
| outer product | het uitproduct | | 18-06-problem-set-10 |

## Additions (Account A, 2026-12-04, 8.04 Lectures 1 to 4 and Problem Set 1)

8.04 terms follow Account B's reviewed Dutch 8.05 pages where 8.05 has them.

| English | Dutch | Note | First page |
|---|---|---|---|
| phase shifter; arm (of an interferometer) | de faseverschuiver; de arm | | mach-zehnder-interferometer |
| balanced beam splitter | de gebalanceerde bundelsplitser | | mach-zehnder-interferometer |
| reflection / transmission amplitude; probability amplitude | de reflectieamplitude / de transmissieamplitude; de kansamplitude | | mach-zehnder-interferometer |
| dielectric coating | de diëlektrische laag | | mach-zehnder-interferometer |
| Elitzur–Vaidman bombs | de bommen van Elitzur en Vaidman | | mach-zehnder-interferometer |
| certified as working | als werkend bevestigd | | mach-zehnder-interferometer |
| determinism; energy operator; quantum correlations | het determinisme; de energieoperator; de quantumcorrelaties | | key-features-of-quantum-mechanics |
| spin one-half (particle) | (een deeltje met) spin ½ | as 8.05 | key-features-of-quantum-mechanics |
| Born's rule | de regel van Born | | key-features-of-quantum-mechanics |
| black-body spectrum; spin angular momentum | het zwartelichaamsspectrum; het spinimpulsmoment | | photoelectric-compton-de-broglie |
| two-slit interference | de interferentie aan een dubbelspleet | | photoelectric-compton-de-broglie |
| duality | de dualiteit | 8.05 has "de golf-deeltjedualiteit" | photoelectric-compton-de-broglie |
| recoil; cutoff frequency | de terugslag; de grensfrequentie | | photoelectric-compton-de-broglie |
| matter waves; crest | de materiegolven; de golftop | | de-broglie-waves-group-velocity |
| laser cooled | met lasers afgekoeld / lasergekoeld | | de-broglie-waves-group-velocity |
| modulus (of a complex number); Cartesian / polar form | de modulus; de cartesische vorm / de poolvorm | | 8-04-problem-set-1 |
| addition formulas; binomial formula | de somformules; het binomium van Newton | | 8-04-problem-set-1 |
| beyond reasonable doubt | buiten redelijke twijfel | never "boven" | 8-04-problem-set-1 |
| at random (a choice) | toevallig gekozen | never "in toevallige volgorde" | photoelectric-compton-de-broglie |

Decimals inside maths keep the English point (the site shows a comma); `{,}` inside maths is only the thousands separator.

## Additions (Account A, 2026-12-04, 8.04 Lectures 5 and 6 and Problem Sets 2 and 3)

| English | Dutch | Note | First page |
|---|---|---|---|
| Fourier integral | de integraal van Fourier | decision 1 | schrodinger-equation |
| canonical commutation relation; matrix mechanics | de kanonieke commutatierelatie; de matrixmechanica | | schrodinger-equation |
| conditions at infinity | de voorwaarden in het oneindige | as 8.05 | schrodinger-equation |
| a wavefunction spreads out (in space) | uitgesmeerd / zich verspreiden | "het pakket loopt uit" for spreading in time | schrodinger-equation |
| all space (under ∫) | `\text{all space}` stays English | subscript words under ∫ or Σ stay English on every Dutch page | schrodinger-equation |
| overall factor | de totale factor (heeft geen natuurkundige betekenis) | as 8.05 Set 3 | probability-current |
| conservation of probability | het behoud van waarschijnlijkheid | main list; never "behoud van kans" | probability-current |
| boundary surface; bounded | het grensoppervlak; begrensd | | probability-current |
| reflectivity; transmissivity | de reflectiviteit; de transmissiviteit | | 8-04-problem-set-2 |
| linear optical element | het lineair optisch element | | 8-04-problem-set-2 |
| geometric sequence (ratio) | de meetkundige rij (de reden) | | 8-04-problem-set-2 |
| reduced Compton wavelength | de gereduceerde Comptongolflengte | | 8-04-problem-set-2 |
| time dependence | de tijdafhankelijkheid | without s, as "tijdafhankelijk" | 8-04-problem-set-2 |
| slot (of a commutator); nested commutators | de plaats (eerste, tweede plaats); geneste commutatoren | | 8-04-problem-set-3 |
| primed variables; induction | de geaccentueerde variabelen; volledige inductie | | 8-04-problem-set-3 |
| converse | de omkering | | 8-04-problem-set-3 |
| Galilean phase factor | de fasefactor van de Galileitransformatie | "volgens Galilei", never "van Galilei" for his physics | 8-04-problem-set-3 |
| permute cyclically | cyclisch verwisselen | | 8-04-problem-set-3 |

## Additions (Account A, 2026-12-04, 8.04 Lectures 7 to 11 and Problem Sets 4 and 5)

| English | Dutch | Note | First page |
|---|---|---|---|
| Fourier integral | de integraal van Fourier (plural: de integralen van Fourier) | decision 1; never "Fourierintegraal" | wave-packets-uncertainty |
| Fourier pair; Fourier representation | het Fourierpaar; de Fourierrepresentatie | | momentum-space-expectation-values |
| inversion theorem; Plancherel's theorem; Ehrenfest's theorem | de inversiestelling van Fourier; de stelling van Plancherel; de stelling van Ehrenfest | | momentum-space-expectation-values |
| position space | de plaatsruimte | | momentum-space-expectation-values |
| momentum eigenstate | de impulseigentoestand | as 8.05 | momentum-space-expectation-values |
| rate of change | de veranderingssnelheid | | momentum-space-expectation-values |
| spreading time; passing time | de uitlooptijd; de passeertijd | "het pakket loopt uit" | 8-04-problem-set-4 |
| target; optical theorem | de trefplaat; de optische stelling | | 8-04-problem-set-4 |
| boost operator | de boostoperator; de gebooste golffunctie | *boost* per decision 21 | 8-04-problem-set-4 |
| width parameter; test function; normalization constant | de breedteparameter; de testfunctie; de normeringsconstante | | 8-04-problem-set-4 |
| pure number | een zuiver getal | as 18.01 and 8.04 Set 1 | 8-04-problem-set-4 |
| uncertainty (quantum) | de onbepaaldheid | "de onzekerheid" only for a measurement error | observables-measurement-uncertainty |
| uncertainty product / inequality | het onbepaaldheidsproduct / de onbepaaldheidsongelijkheid | | observables-measurement-uncertainty |
| saturate (an inequality) | de grens bereiken | | observables-measurement-uncertainty |
| collapse of the wavefunction; measurement postulate | de ineenstorting van de golffunctie; het meetpostulaat | | observables-measurement-uncertainty |
| Copenhagen interpretation | de Kopenhaagse interpretatie | | observables-measurement-uncertainty |
| random quantity | de stochastische grootheid | probability sense; "toevallig gekozen" for a choice | observables-measurement-uncertainty |
| step (potential) | de trede; de potentiaaltrede | never "potentiaalstap" | stationary-states |
| second-order equation | de tweedeordevergelijking | no hyphen | stationary-states |
| piecewise continuous; matching | stuksgewijs continu; het aansluiten | | stationary-states |
| half well; confinement | de halve put; de opsluiting | | square-wells |
| ripple; branch / foot (of a branch) | de rimpeling; de tak / de voet | | square-wells |
| trial and improvement | proberen en verbeteren | | 8-04-problem-set-5 |

## Additions (Account A, 2026-12-04, 8.04 Lectures 12 to 15 and Problem Sets 6 and 7)

| English | Dutch | Note | First page |
|---|---|---|---|
| state, eigenstate (pronoun) | hij / zijn | "de toestand" is masculine, as on most 8.05 pages | shape-of-wavefunctions |
| Gaussian | de Gaussische functie | never "de Gaussfunctie" | delta-well-node-theorem-oscillator |
| first-order / second-order (compounds) | eersteorde- / tweedeorde- (de tweedeordevergelijking) | one word, no hyphen | shape-of-wavefunctions |
| dies out / dies away | neemt af; valt weg | never "sterft uit" | 8-04-problem-set-6 |
| corollary; theorem | het gevolg; de stelling | as 8.05 Set 2 | shape-of-wavefunctions |
| overall phase | de (constante) totale fase | | shape-of-wavefunctions |
| convex / concave towards the axis | convex / concaaf ten opzichte van de as | | shape-of-wavefunctions |
| inflection point | het buigpunt | | shape-of-wavefunctions |
| position-dependent de Broglie wavelength; WKB approximation | de plaatsafhankelijke golflengte van De Broglie; de WKB-benadering | | shape-of-wavefunctions |
| even / odd extension | de even / oneven voortzetting | | shape-of-wavefunctions |
| shot; to shoot; runaway | het schot; schieten op; het weglopen (de wegloopoplossing) | | shooting-method |
| bracket (an interval) | het insluitinterval; insluiten | | shooting-method |
| starting values | de beginwaarden | | shooting-method |
| beat frequency; Wronskian | de zwevingsfrequentie; de wronskiaan (ze/haar) | | 8-04-problem-set-6 |
| non-degeneracy | het niet-ontaard zijn | | 8-04-problem-set-6 |
| hydrogen molecular ion; model ion | het waterstofmolecuulion; het modelion | | 8-04-problem-set-6 |
| root-mean-square momentum | de wortel uit het gemiddelde kwadraat van de impuls | | 8-04-problem-set-6 |
| warm-up | de opwarmoefening | | 8-04-problem-set-6 |
| fails (a step of a proof) | gaat niet op | "voldoet niet" for a value that fails a test | 8-04-problem-set-6 |
| screened potential; screen | de afgeschermde potentiaal; het scherm | | delta-well-node-theorem-oscillator |
| transcendental equations; splitting (of levels) | de transcendente vergelijkingen; de splitsing | | delta-well-node-theorem-oscillator |
| bonding / antibonding; chemical bond | bindend / antibindend; de chemische binding | | delta-well-node-theorem-oscillator |
| node theorem; delta well | de knopenstelling; de deltaput | | delta-well-node-theorem-oscillator |
| Hermite equation; generating function | de vergelijking van Hermite; de genererende functie | | delta-well-node-theorem-oscillator |
| harmonic quantum oscillator; oscillator length | de harmonische quantumoscillator; de oscillatorlengte | | creation-annihilation-operators |
| creation / annihilation / number / raising operator; ladder relations | de creatie- / annihilatie- / aantal- / verhogingsoperator; de ladderrelaties | as 8.05 | creation-annihilation-operators |
| rate (of a turning phase) | de draaisnelheid | never "tempo" | 8-04-problem-set-7 |

## Additions (Account A, 2026-12-04, 8.04 Lectures 16 and 17 and Problem Set 8)

| English | Dutch | Note | First page |
|---|---|---|---|
| carries no current | draagt geen stroom | | step-potential-scattering |
| nth (after a letter) | $n$-de | with a hyphen | resonant-transmission |
| Ramsauer–Townsend effect | het effect van Ramsauer en Townsend | STIJL §2, two names | resonant-transmission |
| time delay | de tijdvertraging | | 8-04-problem-set-8 |
| fringes; noble gas | de interferentiestrepen; het edelgas | | resonant-transmission |
| double well; diatomic molecule | de dubbele put; het tweeatomige molecuul | | 8-04-problem-set-8 |
| finite-range potential; cut-off | een potentiaal met een eindige dracht; de afsnijding | | 8-04-problem-set-8 |
| stable critical point | het stabiele kritieke punt | | 8-04-problem-set-8 |
| over a well (passing above it) | boven de put | | resonant-transmission |

## Additions (Account A, 2026-12-04, 8.04 Lectures 18 to 23 and Problem Set 9)

| English | Dutch | Note | First page |
|---|---|---|---|
| target (scattering) | de trefplaat | never "het doel". Decision 2026-12-05: 8.04 and 8.044 say "de trefplaat", 8.033 and 8.06 say "het doelwit" (27 uses); both are right, keep each course as it is | phase-shifts-time-delay |
| free transit time; time delay | de vrije doorlooptijd; de tijdvertraging | | phase-shifts-time-delay |
| finite range; canonical solution | de eindige dracht; de kanonieke oplossing | | phase-shifts-time-delay |
| well strength | de sterkte van de put | | 8-04-problem-set-9 |
| near (a resonance, a value) | rond; in de buurt van | not "bij" | levinson-resonances-breit-wigner |
| causality; lifetime; pole; mass shell | de causaliteit; de levensduur; de pool; de massaschil | | levinson-resonances-breit-wigner |
| analytic continuation; jump condition | de analytische voortzetting; de sprongvoorwaarde | | 8-04-problem-set-9 |
| definite (parity, value) | welbepaald | "bepaald" reads as "a certain" | angular-momentum-central-potentials |
| script letter | een schrijfletter (V, ℓ, N) | never "sierletter" | angular-momentum-central-potentials |
| unit-free | zonder eenheid | not "zonder eenheden" | phase-shifts-time-delay |
| joint eigenstates | de gemeenschappelijke eigentoestanden | | spherical-harmonics-radial-equation |
| half-line | de halve lijn | "de halfrechte" only for a ray | spherical-harmonics-radial-equation |
| two-body / two-particle problem | het tweedeeltjesprobleem | | spherical-harmonics-radial-equation |
| angular momentum number; radial probability density | het impulsmomentgetal; de radiale kansdichtheid | | hydrogen-atom |
| relative position | de relatieve plaats | | hydrogen-atom |
| peel off (a factor) | afpellen | | hydrogen-atom |

## Additions (Account A, 2026-12-04, 8.04 Lectures 23b and 24 and Problem Set 10)

| English | Dutch | Note | First page |
|---|---|---|---|
| Rydberg atom; virial theorem | het Rydbergatoom; de viriaalstelling | | rydberg-atoms-virial-theorem |
| the bracket (a bracketed factor in a formula) | de factor tussen haakjes | never "de haak" | rydberg-atoms-virial-theorem |
| loosely bound | zwak gebonden | not "los gebonden" | rydberg-atoms-virial-theorem |
| radio recombination lines; H II regions | de radiorecombinatielijnen; H II-gebieden | | rydberg-atoms-virial-theorem |
| Jensen's inequality; interstellar gas | de ongelijkheid van Jensen; het interstellaire gas | | rydberg-atoms-virial-theorem |
| semi-major axis; focus (of an ellipse) | de halve lange as; het brandpunt | | hydrogen-orbits-turning-points |
| spin up / spin down; precesses | spin omhoog / omlaag; precesseert | | simplest-quantum-system-spin |
| Bell inequalities; conjugate transpose | de ongelijkheden van Bell; de geconjugeerde getransponeerde | | simplest-quantum-system-spin |
| a flip (of a spin) | het omklappen | not "een omklap" | simplest-quantum-system-spin |
| overall constant (factor) | de constante factor | | 8-04-problem-set-10 |
| hard wall; centre of mass | de harde wand; het massamiddelpunt | | 8-04-problem-set-10 |
| unit-free (also in labels) | zonder eenheid | repeats the rule above | hydrogen-orbits-turning-points |

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 1 and 2 and Problem Set 1)

| English | Dutch | Note | First page |
|---|---|---|---|
| Lecture Notes N (8.07 source) | collegeaantekeningen N | in prose and link text; `at="p. N"` stays | vector-analysis |
| vector algebra; vector calculus | de vectoralgebra; de vectorcalculus | "vectoranalyse" for vector analysis | vector-analysis |
| head to tail; right-handed screw | kop aan staart; de rechtsdraaiende schroef | | vector-analysis |
| half-turn; quarter-turn; a third of a turn | de halve slag; de kwartslag; een derde van een omwenteling | never "een derde slag" (reads as an ordinal) | rotations-index-notation |
| triple cross product | het dubbele uitproduct | never shortened to "dubbel product" (school algebra's 2ab); a·(b×c) stays "het gemengd product" | 8-07-problem-set-1 |
| expansion (writing out) | het uitschrijven | "uitwerking" is reserved for Solution | vector-analysis |
| summation convention; dummy index | de sommatieconventie; de dummy-index | | rotations-index-notation |
| active / passive rotation; rotation matrix | de actieve / passieve rotatie; de rotatiematrix | "rotatie" is both curl (∇×) and turning, as in 18.02 | rotations-index-notation |
| totally antisymmetric; contraction (contract) | volledig antisymmetrisch; de contractie (contraheren) | | rotations-index-notation |
| direction round a curve | de omloopzin | | 8-07-problem-set-1 |
| gradient theorem; curl theorem | de gradiëntstelling; de rotatiestelling | | 8-07-problem-set-1 |
| volume charge density; slab | de volumeladingsdichtheid; de plak | | 8-07-problem-set-1 |
| rise per metre (a slope) | de stijging per meter | not "snelheid" | 8-07-problem-set-1 |

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 3 and 4 and Problem Set 2)

| English | Dutch | Note | First page |
|---|---|---|---|
| loop integral (∮) | de kringintegraal | | integral-form-electrostatics |
| closed path; reference point | de gesloten weg; het referentiepunt | | integral-form-electrostatics |
| uniform (charge density, ball) | gelijkmatig | "homogeen" only for a field | electrostatic-energy-self-energy |
| self-energy; self-force; field energy | de zelfenergie; de zelfkracht; de veldenergie | | electrostatic-energy-self-energy |
| bare mass; charge radius | de kale massa; de ladingsstraal | | electrostatic-energy-self-energy |
| Abraham–Lorentz formula | de formule van Abraham en Lorentz | the force stays "de Abraham-Lorentzkracht" | electrostatic-energy-self-energy |
| surface charge layer; its thin sheets | de oppervlakteladingslaag; de laagjes | | conductor-surface-forces-capacitance |
| breakdown field | het doorslagveld | | conductor-surface-forces-capacitance |
| Green's reciprocity theorem | de reciprociteitsstelling van Green | | 8-07-problem-set-2 |
| space charge; space-charge limited | de ruimtelading; door ruimtelading begrensd | | 8-07-problem-set-2 |
| vacuum diode; anode voltage; Child–Langmuir law | de vacuümdiode; de anodespanning; de wet van Child en Langmuir | | 8-07-problem-set-2 |
| distribution; generalized function; rule (of a distribution) | de distributie; de gegeneraliseerde functie; het voorschrift | | 8-07-problem-set-2 |
| lump; lumpiness; anti-lumpiness operator | de klont; de klonterigheid; de anti-klonterigheidsoperator | Guth's pudding picture | 8-07-problem-set-2 |
| weight function; mutual capacitance | de gewichtsfunctie; de wederzijdse capaciteit | | 8-07-problem-set-2 |
| Gauss sphere; cylindrical capacitor | de Gaussbol; de cilindercondensator | | 8-07-problem-set-2 |

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 5 and Problem Set 3)

| English | Dutch | Note | First page |
|---|---|---|---|
| the potential (pronoun) | de potentiaal: hij / zijn / hem | settled 2026-12-04 for every Dutch page (owner left it to Account A); the few "ze/haar" were changed | method-of-images-uniqueness |
| the term; the sine (pronoun) | hij / zijn | | separation-of-variables-cartesian |
| separation of variables; separation constant | het scheiden van variabelen; de scheidingsconstante | | separation-of-variables-cartesian |
| leading term | de hoofdterm | never "hoofdvorm" | 8-07-problem-set-3 |
| image charge; central image; image line | de spiegellading; de spiegellading in het middelpunt; de spiegellijn | | method-of-images-uniqueness |
| licence to guess | de vergunning om te raden | | method-of-images-uniqueness |
| induced surface charge; induced dipole | de geïnduceerde oppervlaktelading; de geïnduceerde dipool | | method-of-images-uniqueness |
| normal derivative; Dirichlet / Neumann conditions | de normaalafgeleide; randvoorwaarden van Dirichlet / van Neumann | | method-of-images-uniqueness |
| test (mathematical, e.g. the discriminant) | het criterium | "de toets" is an MIT quiz | separation-of-variables-cartesian |
| cosine rule | de cosinusregel | | 8-07-problem-set-3 |
| double Fourier sine series; mode | de dubbele sinusreeks van Fourier; de mode (modes) | | separation-of-variables-cartesian |
| conic sections; sonic boom | de kegelsneden; de supersonische knal | | method-of-images-uniqueness |
| space diagonal; edge of a cube | de lichaamsdiagonaal; de ribbe | | 8-07-problem-set-3 |
| decays at the rate k per cm | neemt exponentieel af met de constante k per cm | never "tempo" or "snelheid" | separation-of-variables-cartesian |

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 6 and 7)

| English | Dutch | Note | First page |
|---|---|---|---|
| traceless symmetric tensor; coefficient tensor | de spoorloze symmetrische tensor; de coëfficiëntentensor | | separation-of-variables-spherical |
| angular part; radial part; angular Laplacian | het hoekdeel; het radiale deel; de hoeklaplaciaan | | separation-of-variables-spherical |
| Laplacian in spherical coordinates | de laplaciaan in bolcoördinaten | not "bolvorm van de laplaciaan" | separation-of-variables-spherical |
| three ordinary (differential) equations | drie gewone differentiaalvergelijkingen | "gewone vergelijkingen" reads as plain equations | separation-of-variables-spherical |
| degree ℓ; Legendre series | de graad ℓ; de Legendrereeks | | separation-of-variables-spherical |
| angular power spectrum | het hoekvermogensspectrum | | separation-of-variables-spherical |
| boundary value problem | het randwaardeprobleem | | spherical-shell-circular-hole |
| cap; cone; half-angle | de (bol)kap; de kegel; de halve tophoek | | spherical-shell-circular-hole |
| constants of proportionality; convention | de evenredigheidsconstanten; de afspraak | | spherical-shell-circular-hole |
| latitude; equatorial plane; lopsided | de breedtegraad; het equatorvlak; scheef verdeeld | | separation-of-variables-spherical |
| a step in θ | de stapfunctie van θ | | spherical-shell-circular-hole |

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 8 and Problem Set 4)

| English | Dutch | Note | First page |
|---|---|---|---|
| uniqueness (theorem), in 8.07 | de eenduidigheid; de eenduidigheidsstelling | "de uniciteit" only for the 18.03 ODE theorem | spherical-harmonics-from-traceless-tensors |
| standard spherical harmonics; associated Legendre function | de standaardbolfuncties; de geassocieerde Legendrefunctie | | spherical-harmonics-from-traceless-tensors |
| rank (of a tensor); order m; leading coefficient; normalizing constant | de rang; orde m; de kopcoëfficiënt; de normeringsconstante | | spherical-harmonics-from-traceless-tensors |
| dictionary (two languages); addendum; written up | het woordenboek; de aanvulling; uitgeschreven | | spherical-harmonics-from-traceless-tensors |
| worked case | een doorgerekend geval | "uitwerking" is Solution | spherical-harmonics-from-traceless-tensors |
| mirror charge; mirror rule; fictitious ball | de gespiegelde lading; de spiegelregel; de denkbeeldige bol | | 8-07-problem-set-4 |
| point multipole; decay constant; antiderivative | de puntmultipool; de afnameconstante; de primitieve | | 8-07-problem-set-4 |
| just outside (the sphere) | net buiten | not "vlak buiten" next to a plane | 8-07-problem-set-4 |
| even / odd about x = a | even / oneven ten opzichte van x = a | not "rond" | 8-07-problem-set-4 |

## Additions (Account B, 2026-12-04)

8.05 Quantum Physics II, Lessons 9 to 26 and Problem Sets 1 to 11, and 8.06 Lessons 1 to 24 and Problem Sets 1 to 9, so all of 8.06 (Year III). Orchestrator and reviewer choices, binding for later 8.05 and 8.06 pages.

| English | Nederlands | Note | Page |
|---|---|---|---|
| uncertainty (quantum) / uncertainty principle | de onbepaaldheid / de onbepaaldheidsrelatie | | uncertainty-principle-energy-time |
| saturate (a bound) | een gelijkheid zijn / de grens bereiken | | uncertainty-principle-energy-time |
| wave packet; a packet spreads | het golfpakket; het pakket loopt uit | | uncertainty-principle-energy-time |
| Gaussian | de Gaussische functie | | coherent-states |
| Recall: / Find | Ter herinnering: / Bepaal | never "Vind" | all |
| canonical | kanoniek (with k) | | position-momentum-stern-gerlach |
| left-hand side / right-hand side | het linkerlid / het rechterlid | | all |
| false for every … | is onwaar voor elke … | never "geldt niet voor elke" | 8-05-problem-set-2 |
| single lines (spectrum) | enkelvoudige lijnen | never "enkele lijnen" | radial-equation-free-particle |
| time-dependent | tijdafhankelijk | without s | all |
| at different times | op verschillende tijdstippen | | all |
| delta-function well | de deltaput | | 8-05-problem-set-1 |
| leading term | de hoofdterm | | all |
| quartic potential | de vierdemachtspotentiaal | | 8-05-problem-set-2 |
| power law / complete the square | de machtswet / het kwadraat afsplitsen | | |
| rate of turning (precession) | de hoeksnelheid | | photon-states-spin-precession |
| per unit length | per lengte-eenheid | never "tempo" | |
| quadratic equation | de kwadratische vergelijking | never "vierkantsvergelijking" | |
| differ by a phase | verschillen een fasefactor | never "verschillen met" | |
| eigenvalue of N | het aantal | | oscillator-unitary-time-evolution |
| left/right quanta, ladder operators | linkerquanta, rechterladderoperatoren | never "linkse/rechtse" | 8-05-problem-set-6 |
| upper-left block | het blok linksboven | | |
| unit matrix / identity (operator) | de eenheidsmatrix / de identiteit | a formula identity is "de formule" | |
| tunnelling crossing | de oversteek | never "overgang" | 8-05-problem-set-8 |
| period | de trillingstijd ("een kwart trillingstijd") | "omlooptijd" for a full turn round a circle | coherent-states, 8-05-problem-set-9 |
| dashed / out of phase | gestreept / uit fase | | 8-05-problem-set-8 |
| oscillator length | de oscillatorlengte | | 8-05-problem-set-8 |
| nuclear magnetic resonance (NMR) | kernspinresonantie | | ammonia-maser-nmr |
| squeezed state / squeeze operator | de geknepen toestand / de knijpoperator | | squeezed-states |
| mode | de mode (ze/haar) | | photon-states-spin-precession |
| sense of rotation | in positieve/negatieve zin | never "richting" | 8-05-problem-set-9 |
| in effect | praktisch | never "in feite" | 8-05-problem-set-9 |
| bracketed factor | de factor/uitdrukking tussen haakjes | never "het haakje" | 8-05-problem-set-10 |
| equivalent to | gelijkwaardig aan | never "met" | 8-05-problem-set-10 |
| triplet of operators / vector operator | een drietal operatoren / de vectoroperator | "triplet" only for the spin-1 multiplet | 8-05-problem-set-10 |
| Hermitization; correlation coefficient; anticorrelation | de hermitisering; de correlatiecoëfficiënt; de anticorrelatie | | 8-05-problem-set-10 |
| winning probability; input pair; swapping rule | de winkans; het invoerpaar; de verwisselregel | | 8-05-problem-set-10 |
| ε symbol / contracted ε identity | het ε-symbool / de gecontraheerde ε-formule | | 8-05-problem-set-10 |
| half-integer | halftallig | | |
| kill (a state) | op nul afbeelden | | 8-05-problem-set-6 |
| half line | de halve lijn | never "halve rechte" | 8-05-problem-set-11 |
| pure number; natural energy | het dimensieloze getal; de natuurlijke energie | | 8-05-problem-set-11 |
| matching conditions; threshold | de aansluitvoorwaarden; de drempel | | 8-05-problem-set-11 |
| regulated delta function / regulation / regulator | de geregulariseerde deltafunctie / de regularisatie / de regulator | | 8-05-problem-set-11 |
| angular momentum barrier | de centrifugaalbarrière | | 8-05-problem-set-11 |
| bump; node theorem; turning points | de bult; de knopenstelling; de keerpunten | | 8-05-problem-set-11 |
| hyperfine coupling; field term, ladder terms, flip term | de hyperfijnkoppeling; de veldterm, de laddertermen, de omklapterm | | 8-05-problem-set-11 |
| off-diagonal entry; Gaussian units | het element buiten de diagonaal; Gausseenheden | as row "Gaussian units" (not "Gaussische eenheden") | 8-05-problem-set-11 |
| nuclear charge; beta decay; Yukawa potential | de kernlading; het bètaverval; de Yukawapotentiaal (hij) | | 8-05-problem-set-11 |
| spot check / died out | ter controle / weggevallen | never "steekproef" / "uitgestorven" | 8-05-problem-set-11 |
| perturbation theory (non-degenerate / degenerate) | de (niet-)ontaarde storingstheorie | 8.06 | nondegenerate-perturbation-theory |
| perturbation; unperturbed state; perturbation series | de storing; de ongestoorde toestand; de storingsreeks | | nondegenerate-perturbation-theory |
| first-order (energy, correction) | in eerste orde; de eersteordecorrectie | one word as a compound | nondegenerate-perturbation-theory |
| degenerate subspace; the degeneracy is lifted; good basis | de ontaarde deelruimte; de ontaarding wordt opgeheven; de goede basis | | perturbation-series-degenerate-levels |
| off-diagonal entries | de elementen buiten de diagonaal | never "buitendiagonaalelementen" | perturbation-series-degenerate-levels |
| quartic (perturbation, oscillator) | vierdemachts- (de vierdemachtsstoring) | never "kwartisch", as 8.05 | perturbation-series-degenerate-levels |
| energy denominators; level repulsion | de energienoemers; de niveauafstoting | | perturbation-series-degenerate-levels |
| branch point; radius of convergence; asymptotic expansion | het vertakkingspunt; de convergentiestraal; de asymptotische ontwikkeling | | perturbation-series-degenerate-levels |
| number states; toy model; state space | de aantaltoestanden; het speelgoedmodel (toy model); de toestandsruimte | | perturbation-series-degenerate-levels |
| one rung at a time; unit-free | sport voor sport; zonder eenheid | | perturbation-series-degenerate-levels |
| resolution of the identity; master equation; admixture | de ontbinding van de identiteit; de hoofdvergelijking; de bijmenging | | degeneracy-lifted-first-second-order |
| perturbation parameter; gap (between levels) | de storingsparameter; de energiekloof (gap) | | degeneracy-lifted-first-second-order |
| survive first order; the basis that diagonalizes δH | in eerste orde blijven bestaan; de basis waarin δH diagonaal is | never "de eerste orde overleven" / "de basis die δH diagonaliseert" | degeneracy-lifted-first-second-order |
| words inside \text{} of a Formula | translated (STIJL §3) | the one allowed change inside tex | degeneracy-lifted-first-second-order |
| polarizability; rotation term; hindered rotor | de polariseerbaarheid; de rotatieterm; de gehinderde rotator | | 8-06-problem-set-1 |
| sum rule; level crossing; tunnelling rate | de somregel; de niveaukruising; de tunnelkans per tijdseenheid | | 8-06-problem-set-1 |
| mean square radius; muonic hydrogen; CODATA adjustment | de gemiddelde kwadratische straal; muonisch waterstof (het); de CODATA-vereffening | | 8-06-problem-set-1 |
| position space; rotation operator / rotations | de plaatsruimte; de rotatieoperator / rotaties | never "draaiingsoperator / draaiingen" | 8-06-problem-set-1 |
| any two such states | elk paar van zulke toestanden | | 8-06-problem-set-1 |
| Stark effect / Stark shift / Stark perturbation | het Starkeffect / de Starkverschuiving / de Starkstoring | | 8-06-problem-set-2 |
| fine-structure splitting / shift | de fijnstructuuropsplitsing / de fijnstructuurverschuiving | | 8-06-problem-set-2 |
| time-independent perturbation theory; good states | de tijdonafhankelijke storingstheorie; de goede toestanden | | 8-06-problem-set-2 |
| first excited level; ionization threshold | het eerste aangeslagen niveau; de ionisatiedrempel | | 8-06-problem-set-2 |
| spherically symmetric; completeness; centrifugal term | bolsymmetrisch; de volledigheid; de centrifugaalterm | | 8-06-problem-set-2 |
| test system; hydrogen Hamiltonian | het testsysteem (no bracket); de waterstofhamiltoniaan | | 8-06-problem-set-2 |
| gap (short form) | de kloof, after "de energiekloof (gap)" at the first use | never "hen" for things | 8-06-problem-set-2 |
| Pauli identity | de Pauli-identiteit (Pauli identity) | never "productregel van Pauli" | hydrogen-fine-structure-pauli-dirac |
| Pauli / Dirac spinor | de Paulispinor / de Diracspinor (plural -spinoren) | | hydrogen-fine-structure-pauli-dirac |
| Pauli / Dirac equation | de vergelijking van Pauli / van Dirac | | hydrogen-fine-structure-pauli-dirac |
| fine structure; Darwin term / correction / shift | de fijnstructuur; de Darwinterm / -correctie / -verschuiving | | fine-structure-darwin-relativistic-spin-orbit |
| spin-orbit term / correction / shift; relativistic correction | de spin-baanterm / -correctie / -verschuiving; de relativistische correctie | | fine-structure-darwin-relativistic-spin-orbit |
| kinetic momentum; leading power; fudge factor g | de kinetische impuls; de macht vooraan; een correctiefactor g | | hydrogen-fine-structure-pauli-dirac |
| Lamb shift; pair creation; spin doublet | de Lambverschuiving; de paarvorming; het spindoublet (no bracket) | | hydrogen-fine-structure-pauli-dirac |
| off by a factor of 2; definite values | er een factor 2 naast zitten; welbepaalde waarden | | fine-structure-darwin-relativistic-spin-orbit |
| recitation | het werkcollege | | hydrogen-fine-structure-pauli-dirac |
| Landé g-factor | de Landé-g-factor (Landé g-factor) | never "Landéfactor" | zeeman-effect-weak-strong |
| projection lemma; Wigner-Eckart theorem | het projectielemma; de stelling van Wigner en Eckart | | zeeman-effect-weak-strong |
| Zeeman term / shift / Hamiltonian; fine-structure gap | de Zeemanterm / -verschuiving / -hamiltoniaan; de fijnstructuurkloof | | zeeman-effect-weak-strong |
| graduate (course level) | op masterniveau | | zeeman-effect-weak-strong |
| semiclassical approximation; local momentum | de semiklassieke benadering; de lokale impuls | | semiclassical-local-de-broglie-wavelength |
| local wavenumber; local decay constant; penetration constant | het lokale golfgetal; de lokale afnameconstante; de indringconstante | | semiclassical-local-de-broglie-wavelength |
| decay length (of a wavefunction) | de afnamelengte | 8.044 "de vervallengte" is for decay | semiclassical-local-de-broglie-wavelength |
| classically allowed / forbidden region | het klassiek toegestane / verboden gebied | | semiclassical-local-de-broglie-wavelength |
| CSCO | de volledige verzameling commuterende observabelen (CSCO kept as the abbreviation) | | 8-06-problem-set-3 |
| Landau levels; rest frame; current loop | de Landauniveaus; het ruststelsel; de stroomlus | | 8-06-problem-set-3 |
| identities with … (title); medley | formules met …; gemengde vragen over … | | 8-06-problem-set-3 |
| screened; normalization constant | afgeschermd; de normeringsconstante | | 8-06-problem-set-3 |
| of the same size (order) | van dezelfde grootte-orde | "even groot" only when equal | 8-06-problem-set-3 |
| connection formula; turning point; Airy function / equation | de aansluitformule; het keerpunt; de Airyfunctie / de vergelijking van Airy | | airy-functions-connection-formulae |
| basic WKB solution; semiclassical expansion | de basis-WKB-oplossing; de semiklassieke ontwikkeling | | wkb-approximation-connection-formula |
| decaying / growing exponential | de afnemende / groeiende exponentiële functie | | airy-functions-connection-formulae |
| quantization rule / condition; Bohr-Sommerfeld | de quantisatieregel / -voorwaarde; een quantisatievoorwaarde van Bohr en Sommerfeld | "qu" spelling | wkb-approximation-connection-formula |
| stationary phase; contour integral; integral representation | de stationaire fase; de contourintegraal; de integraalvoorstelling | | airy-functions-connection-formulae |
| Stokes phenomenon; boundary term; arrow rule; transmitted wave | het Stokesverschijnsel; de randterm; de pijlregel (arrow rule); de doorgelaten golf | | airy-functions-connection-formulae |
| leading behaviour; tiny | het gedrag in leidende orde; heel klein | never "hoogste orde" | airy-functions-connection-formulae |
| decay rate (vacuum); true / false vacuum; meets a barrier | de vervalsnelheid; het ware / valse vacuüm; stuit op een barrière | never "treft" | airy-functions-connection-formulae |
| tunnelling rate | de tunnelkans per tijdseenheid | never "tunnelsnelheid" or "snelheid" for a rate | 8-06-problem-set-4 |
| hopping term / strength; hop | de hopterm / de hopsterkte; de sprong, hoppen | | 8-06-problem-set-4 |
| site; chain of sites; end site; lattice spacing | het roosterpunt; de keten van roosterpunten; het eindpunt; de roosterafstand | | 8-06-problem-set-4 |
| walk; intermediate states; round trip; beat | de wandeling; de tussentoestanden; de heen-en-terugreis; de zweving | | 8-06-problem-set-4 |
| hard floor; square barrier; double well; right/left well | de harde bodem; de rechthoekige barrière; de dubbele put; de rechterput / linkerput | | 8-06-problem-set-4 |
| finite-difference operator; zero-point energy; correspondence principle | de operator van eindige differenties; de nulpuntsenergie; het correspondentiebeginsel | | 8-06-problem-set-4 |
| hyperbolic cosine / sine; exponential suppression; momentum space | de cosinus / sinus hyperbolicus; de exponentiële onderdrukking; de impulsruimte | | 8-06-problem-set-4 |
| transition rate; reaction rate | de overgangskans per tijdseenheid; de reactiekans per tijdseenheid | main list has "de overgangssnelheid ?": owner to confirm | fermis-golden-rule-constant-perturbations |
| transition probability / amplitude | de overgangskans / de overgangsamplitude | | interaction-picture-time-dependent-perturbations |
| interaction / Heisenberg / Schrödinger picture | het interactiebeeld / Heisenbergbeeld / Schrödingerbeeld | | interaction-picture-time-dependent-perturbations |
| central lobe / main lobe / side lobes | de centrale lob / de hoofdlob / de zijlobben | | fermis-golden-rule-constant-perturbations |
| auto-ionization; Auger transitions; doubly excited; hydrogenic | de auto-ionisatie (hyphen); de Augerovergangen; dubbel aangeslagen; waterstofachtig | | fermis-golden-rule-constant-perturbations |
| freeze (coefficients); inverse time; abundance | bevriezen (cosmology: uitvriezen); een inverse tijd; de abundantie | | fermis-golden-rule-constant-perturbations |
| decay rate | de vervalkans per tijdseenheid | the Airy page's "de vervalsnelheid" (false vacuum) stays as a fixed compound | 8-06-problem-set-5 |
| barrier penetration factor; bounce time; tilted potential | de doordringingsfactor van de barrière; de stuitertijd; de gekantelde potentiaal | | 8-06-problem-set-5 |
| square / Gaussian pulse; sudden / slow limit; delta kick | de blokpuls / de Gaussische puls; de plotselinge / trage limiet; de deltatik | | 8-06-problem-set-5 |
| first-order amplitude; emission / absorption probability | de eersteordeamplitude; de emissiekans / absorptiekans | | 8-06-problem-set-5 |
| non-perturbative; power series; rotating frame | niet-perturbatief; de machtreeks; het roterende assenstelsel | | 8-06-problem-set-5 |
| normal mode; asymmetric / symmetric stretch | de eigentrilling (ze); de asymmetrische / symmetrische strektrilling | never "strekvibratie" | 8-06-problem-set-5 |
| energy eigenbasis; centre of mass; trace | de energie-eigenbasis; het massamiddelpunt; het spoor | | 8-06-problem-set-5 |
| harmonic perturbation; photo-ionization; peak value | de harmonische storing; de foto-ionisatie; de topwaarde | | harmonic-perturbations-ionization-of-hydrogen |
| ionization rate | de ionisatiekans per tijdseenheid | | harmonic-perturbations-ionization-of-hydrogen |
| window of validity; the Rydberg | het geldigheidsgebied (no bracket); de rydberg (lower case, no bracket) | | harmonic-perturbations-ionization-of-hydrogen |
| "falls by a factor x < 1"; tidy up a formula | "wordt x keer zo groot"; vereenvoudigen | never "een factor x kleiner", never "opruimen" | harmonic-perturbations-ionization-of-hydrogen |
| spontaneous / stimulated emission rate (per atom) | de kans per tijdseenheid op spontane / gestimuleerde emissie | | ionization-rate-two-level-atoms-einstein |
| Einstein's process rates in a sample | het aantal … per tijdseenheid | counts in the box, not probabilities | ionization-rate-two-level-atoms-einstein |
| two-level atoms; Einstein's argument / coefficients / relations | atomen met twee niveaus; de redenering van Einstein / de Einsteincoëfficiënten / de relaties van Einstein | "het tweeniveausysteem" stays for two-level system | ionization-rate-two-level-atoms-einstein |
| populations; pump level; amplification; upper / lower level | de bezettingen; het pompniveau; de versterking; het bovenste / onderste niveau | | ionization-rate-two-level-atoms-einstein |
| dipole operator / interaction / term / perturbation | de dipooloperator / dipoolwisselwerking / dipoolterm / dipoolstoring | | ionization-rate-two-level-atoms-einstein |
| Planck spectrum; black body | het Planckspectrum; het zwarte lichaam | never "zwarte straler" | ionization-rate-two-level-atoms-einstein |
| dipole matrix element; dipole selection rules | het dipoolmatrixelement; de selectieregels voor dipoolovergangen | | thermal-transition-rates-einstein-coefficients |
| Einstein A / B coefficient; Einstein relation | de A-/B-coëfficiënt van Einstein; de relatie van Einstein | | thermal-transition-rates-einstein-coefficients |
| lifetime / partial lifetimes; decay channel | de levensduur / de partiële levensduren; het vervalkanaal | | thermal-transition-rates-einstein-coefficients |
| absorption rate | de absorptiekans per tijdseenheid | | thermal-transition-rates-einstein-coefficients |
| stimulus; weight (plot weighting function); time average | de stimulus (no bracket); de weegfactor; het tijdgemiddelde | | thermal-transition-rates-einstein-coefficients |
| Kronecker delta; Lyman alpha | de Kroneckerdelta; Lyman-alfa | | thermal-transition-rates-einstein-coefficients |
| gauge transformation / invariance / function; gauge equivalent | de ijktransformatie / ijkinvariantie / ijkfunctie; ijkequivalent | "de ijk / de ijken" for a gauge | charged-particles-em-fields-gauge-invariance |
| gauge-invariant operators; physically equivalent | ijkinvariante operatoren; fysisch equivalent | | charged-particles-em-fields-gauge-invariance |
| vector / scalar potential; curl; velocity operator | de vectorpotentiaal / scalaire potentiaal; de rotatie; de snelheidsoperator | | charged-particles-em-fields-gauge-invariance |
| Heisenberg equation of motion; Faraday's law | de Heisenbergbewegingsvergelijking; de inductiewet van Faraday | | charged-particles-em-fields-gauge-invariance |
| canonical momentum | de kanonieke impuls | k, as every Dutch page spells kanoniek; main-list rows aligned (A, 2026-12-04) | charged-particles-em-fields-gauge-invariance |
| Wilson loops; U(1) gauge theory; monopole problem | de Wilsonlussen; de U(1)-ijktheorie; het monopoolprobleem | | charged-particles-em-fields-gauge-invariance |
| the converse need not hold; acquires a phase | het omgekeerde hoeft niet te gelden; krijgt een fase erbij | never "kan falen", never "verandert met een fase" | charged-particles-em-fields-gauge-invariance |
| classical radiation damping time; Larmor formula | de klassieke stralingsdempingstijd; de formule van Larmor | | 8-06-problem-set-6 |
| electric dipole approximation; one electric-dipole photon | de elektrische-dipoolbenadering; één foton van een elektrische-dipoolovergang | | 8-06-problem-set-6 |
| density of final states / density of states | de dichtheid van eindtoestanden / de toestandsdichtheid | | 8-06-problem-set-6 |
| decay route; crossover; dip (of a well) | de vervalroute ("het vervalkanaal" stays for decay channel); het omslagpunt; de kuil | | 8-06-problem-set-6 |
| Balmer series | de reeks van Balmer | decision 1; "de Balmerlijn" for one line | 8-06-problem-set-6 |
| pure number; heat bath; equipartition energy | het dimensieloze getal; het warmtebad; de equipartitie-energie | | 8-06-problem-set-6 |
| prefactor; boundary terms; integrate by parts | de voorfactor; de randtermen; partieel integreren | | 8-06-problem-set-6 |
| reduced mass; nuclear charge; X-ray range | de gereduceerde massa; de kernlading; het röntgengebied | | 8-06-problem-set-6 |
| mean square acceleration; corner (kink) of a function | het gemiddelde kwadraat van de versnelling; de knik | never "gemiddelde kwadratische versnelling", never "hoek" for a kink | 8-06-problem-set-6 |
| gauge parameter; flux quantization / flux quantum | de ijkparameter; de fluxquantisatie / het fluxquantum | | gauge-invariance-flux-quantization-landau-levels |
| single-valued; magnetic length; four-vector / four-potential | eenduidig; de magnetische lengte; de viervector / de vierpotentiaal | | gauge-invariance-flux-quantization-landau-levels |
| Dirac string; patches (Wu–Yang) | de Diracsnaar (where named; "een snaar van singuliere punten" where only described); de gebieden | | gauge-invariance-flux-quantization-landau-levels |
| differ by a gauge transformation; fails / passes this test | door een ijktransformatie in elkaar overgaan; zakt / slaagt voor deze toets | | gauge-invariance-flux-quantization-landau-levels |
| condensed matter physics; finite sample; superconductor; charge carriers | de fysica van de gecondenseerde materie; het eindige monster; de supergeleider; de ladingsdragers | | gauge-invariance-flux-quantization-landau-levels |
| rate of change | de veranderingssnelheid | main list; "… per tijdseenheid" only for probabilities and counts | adiabatic-invariants-classical-quantum |
| adiabatic invariant; instantaneous eigenstate; auxiliary states | de adiabatische invariant; de momentane eigentoestand; de hulptoestanden | | adiabatic-invariants-classical-quantum |
| phase plane; semi-axes; contour integral; time scale | het fasevlak; de halve assen; de contourintegraal; de tijdschaal | | adiabatic-invariants-classical-quantum |
| Bohr–Sommerfeld quantization rule / condition | de quantisatieregel / quantisatievoorwaarde van Bohr en Sommerfeld | | adiabatic-invariants-classical-quantum |
| bob; amplitude (small oscillations); black-body spectrum | het slingergewicht; de uitslag / kleine uitwijkingen; het zwartelichaamsspectrum | | adiabatic-invariants-classical-quantum |
| "-fold"; "goes like" | "met een factor van ongeveer …"; "verloopt als" | never "… keer uitgerekt" | adiabatic-invariants-classical-quantum |
| quantum adiabatic theorem; Landau–Zener formula / Hamiltonian / problem | de adiabatische stelling van de quantummechanica; de formule / de hamiltoniaan / het probleem van Landau en Zener | "Landau-Zenerovergangen" stays for the transitions | quantum-adiabatic-theorem-landau-zener |
| avoided crossing; near-crossing; non-adiabatic transition; adiabatic parameter | de vermeden kruising; de bijna-kruising; de niet-adiabatische overgang; de adiabatische parameter | | quantum-adiabatic-theorem-landau-zener |
| branch; passage / sweep; coupling term | de tak; de doorgang; de koppelingsterm | | quantum-adiabatic-theorem-landau-zener |
| ramp; linearly increasing Hamiltonian | een lineaire toename; een lineair toenemende hamiltoniaan | never "oploop" / "oplopend" | quantum-adiabatic-theorem-landau-zener |
| Rabi oscillations / frequency; quantum dot; two-state system | de Rabioscillaties / de Rabifrequentie; de quantumdot; het tweetoestandssysteem | | quantum-adiabatic-theorem-landau-zener |
| non-polar / polar; more often than not | apolair / polair; meestal | | quantum-adiabatic-theorem-landau-zener |
| single-valued; spherical cap | eenduidig; de bolkap | never "eenwaardig"; "ambiguous" then "ligt niet vast" | berry-phase-molecules-energy-scales |
| line integral / loop integral; configuration / parameter space | de lijnintegraal / de lusintegraal; de configuratieruimte / de parameterruimte | | berry-phase-molecules-energy-scales |
| Berry phase / connection / curvature; half-angle of a cone | de Berryfase / de Berryconnectie / de Berrykromming; de halve tophoek | | berry-phase-molecules-energy-scales |
| energy / mass scales; electron cloud; hydrogen molecular ion | de energieschalen / de massaschalen; de elektronenwolk; het waterstofmolecuulion | | berry-phase-molecules-energy-scales |
| unstable equilibrium; hierarchy; recitation; observation (remark) | het labiele evenwicht; de rangorde; het werkcollege; de opmerking | | berry-phase-molecules-energy-scales |
| Born–Oppenheimer approximation | de benadering van Born en Oppenheimer | decision 2; main-list row "Born-Oppenheimerbenadering ?" needs aligning (change request to Account A) | berry-phase-molecules-energy-scales |
| circular gauge; gauge covariant; covariant derivative identity | de cirkelvormige ijk (MIT's name); ijkcovariant; de formule voor de covariante afgeleide | | 8-06-problem-set-7 |
| sense of an orbit / of rotation | de draairichting | Account B decision 2026-12-04 (owner left it to B): used on 20 Dutch pages; "in positieve / negatieve zin" stays only as the fixed orientation phrase; never "draaizin" | 8-06-problem-set-7 |
| fractional / integer part; "from 0 up to, but not including, 1" | het gebroken / gehele deel; ten minste 0 en kleiner dan 1 | | 8-06-problem-set-7 |
| zero of a field; hole in a trap | het nulpunt; het gat in de val | | 8-06-problem-set-7 |
| magnetic trap / trapping force / trapping potential / trapped state; flip a spin | de magnetische val / de vangkracht / de vangpotentiaal / de gevangen toestand; omklappen | | 8-06-problem-set-7 |
| rms speed | de wortel uit het gemiddelde kwadraat van de snelheid | "effectieve waarde" only for alternating current | 8-06-problem-set-7 |
| precession rate / frequency | de hoeksnelheid van de precessie / de precessiefrequentie | | 8-06-problem-set-7 |
| Aharonov–Bohm effect / interference pattern; Runge–Kutta solver | het effect / het interferentiepatroon van Aharonov en Bohm; de methode van Runge en Kutta | | 8-06-problem-set-7 |
| diabatic basis; a crossing that is not avoided; zero-point term; companion amplitude | de diabatische basis; de niet-vermeden kruising; de nulpuntsterm; de bijbehorende amplitude | | 8-06-problem-set-7 |
| nuclear skeleton / frozen skeleton; integrate out; canonical pair; complete set | het (vaste) kernskelet / het bevroren skelet; uitintegreren; het kanonieke paar; het volledige stelsel | inflect after "het" | born-oppenheimer-approximation |
| overlap / direct / exchange integral | de overlapintegraal / de directe integraal / de uitwisselingsintegraal | | born-oppenheimer-approximation |
| equilibrium separation; dissociate; many-body problem | de evenwichtsafstand; dissociëren; het veeldeeltjesprobleem | | born-oppenheimer-approximation |
| vibrational wavenumber / quantum; vibrational / rotational energies | het trillingsgolfgetal / het trillingsquantum; de trillingsenergieën / de rotatie-energieën | | born-oppenheimer-approximation |
| "funny" (terms); "clash" (of labels); "takes no derivatives" | vreemd; de verwarring; bevat geen afgeleiden | never "raar", never "botsing" | born-oppenheimer-approximation |
| finite range; target / beam; incident / outgoing / incoming wave | de eindige dracht; het doelwit / de bundel; de invallende / uitgaande / inkomende golf | | scattering-amplitude-cross-sections-partial-waves |
| spherical wave; scattered wave; angular factor; effective area | de bolgolf; de verstrooide golf; de hoekfactor; de effectieve oppervlakte | | scattering-amplitude-cross-sections-partial-waves |
| geometric cross-section; forward hemisphere | de dwarsdoorsnede ("de werkzame doorsnede" for the scattering quantity); de voorste halve bol | | scattering-amplitude-cross-sections-partial-waves |
| spherical Bessel / Neumann function; regular / singular; internal states | de sferische Bessel- / Neumannfunctie; regulier / singulier; de inwendige toestanden | | scattering-amplitude-cross-sections-partial-waves |
| "annihilates"; "separates" (centre-of-mass motion); counting rates | "toegepast op … geeft nul"; laat zich afsplitsen; aantallen per seconde | | scattering-amplitude-cross-sections-partial-waves |
| geometric cross section (πa² compared with σ); partial cross section | de geometrische werkzame doorsnede ("de dwarsdoorsnede" only for a cut); de partiële werkzame doorsnede | | phase-shifts-optical-theorem |
| hard sphere / hard wall; phase-shift ansatz | de harde bol (hij) / de harde wand; de ansatz met faseverschuivingen | | phase-shifts-optical-theorem |
| forward amplitude / direction; reference wave; signal of scattering | de voorwaartse amplitude / richting; de referentiegolf; het signaal van verstrooiing | | phase-shifts-optical-theorem |
| probability flux; addition formula (trigonometry); s wave / p wave | de kansflux; de somformule; de s-golf / de p-golf | | phase-shifts-optical-theorem |
| sides of an equation; "solve for X"; wave (pronoun) | de leden; oplossen naar X; ze/haar | never "kanten" | phase-shifts-optical-theorem |
| partial-wave unitarity; unitarity bound | de unitariteit per partiële golf; de unitariteitsgrens | | phase-shifts-optical-theorem |
| Green's function (outgoing / ingoing waves) | de Greenfunctie (voor uitgaande / inkomende golven) | settles the main-list "?" | phase-shifts-integral-scattering-equation |
| impact parameter; Born approximation | de botsingsparameter; de benadering van Born | main-list "de Bornbenadering" needs aligning (change request to Account A) | phase-shifts-integral-scattering-equation |
| square well / spherical well; bell of a trumpet | de rechthoekige put / de bolvormige put; de klankbeker van een trompet | follow the English word | phase-shifts-integral-scattering-equation |
| scattering centre; spherical symmetry; point source; educated guess | het verstrooiingscentrum; de bolsymmetrie; de puntbron; de onderbouwde schatting | | phase-shifts-integral-scattering-equation |
| "the bracket" | "de uitdrukking tussen haakjes" only where the formula shows brackets; otherwise name the factor | | phase-shifts-integral-scattering-equation |
| Born series; first / second Born approximation | de reeks van Born; de benadering van Born in eerste / tweede orde | | born-approximation |
| wave-number transfer / momentum transfer; Born amplitude; Born regime | de golfgetaloverdracht / de impulsoverdracht; de Bornamplitude; het Bornregime | | born-approximation |
| dummy variable | een gebonden variabele | where "integratievariabele" would repeat itself | born-approximation |
| potential bump; high-energy approximation; secondary source | de potentiaalbult; een benadering voor hoge energie; de secundaire bron | | born-approximation |
| incident / scattered wave vector; forward / backward scattering; Coulomb scattering | de invallende / verstrooide golfvector; voorwaartse / achterwaartse verstrooiing; de Coulombverstrooiing | | born-approximation |
| "with no range" (Coulomb) | die geen eindige dracht heeft | never "geen dracht" (reads as zero range) | born-approximation |
| Feynman diagrams; field theory; force carrier; self-interacting dark matter | de Feynmandiagrammen; de veldentheorie; de krachtdrager; zelfwisselwerkende donkere materie | | born-approximation |
| tag / tagged; trajectories; intrinsic properties | merken / het merkteken; de banen; de intrinsieke eigenschappen | | identical-particles-exchange-degeneracy |
| product kets; candidate states / kets | de productkets; de kandidaattoestanden / de kandidaatkets | no hyphen | identical-particles-exchange-degeneracy |
| exchange (of particles); exchange degeneracy | de verwisseling, symmetrisch onder verwisseling; de uitwisselingsontaarding | "uitwisselings-" only in uitwisselingsontaarding | identical-particles-exchange-degeneracy |
| isospin; nucleon; doublet; approximate symmetry; effectively massless | de isospin; het nucleon; het doublet; de benaderende symmetrie; praktisch massaloos | | identical-particles-exchange-degeneracy |
| range / null space; one to one / onto | het bereik / de nulruimte; injectief / surjectief | Zwiebach's "one to one … two to two" joke stays in English | permutation-operators |
| inversions; parity (of a permutation); multiplication table; simultaneous eigenvector | de inversies; de pariteit; de vermenigvuldigingstabel; de gelijktijdige eigenvector | | permutation-operators |
| symmetrizer / antisymmetrizer; projector; Young tableaux | de symmetrisator / de antisymmetrisator (settles the main-list "?"); de projector (hij); de Youngtableaus | | permutation-operators |
| "up to scale"; one-particle space / state; state space | op een factor na; de eendeeltjesruimte / de eendeeltjestoestand; de toestandsruimte | | permutation-operators |
| "any whole number" (occupation number) | elk niet-negatief geheel getal | never "natuurlijk getal" (ambiguous about 0) | symmetrization-postulate |
| "from 1 to N!"; mixed symmetry; totally (anti)symmetric | van 1 tot en met N!; de gemengde symmetrie; totaal (anti)symmetrisch | | symmetrization-postulate |
| completely symmetric observable; integer / half-integer spin | de volledig symmetrische observabele; heeltallige / halftallige spin | | symmetrization-postulate |
| composite particle; species of fermion / boson; anyons; degeneracy pressure | het samengestelde deeltje; de fermionsoort / de bosonsoort (ze); de anyons (no bracket); de ontaardingsdruk | | symmetrization-postulate |
| "the zero vector, which every subspace contains" | de nulvector, die in elke deelruimte ligt | never "die elke deelruimte bevat" (reversed) | symmetrization-postulate |
| scattering length; Ramsauer–Townsend effect | de verstrooiingslengte; het effect van Ramsauer en Townsend | | 8-06-problem-set-8 |
| threshold bound state | de gebonden toestand aan de drempel | | 8-06-problem-set-8 |
| delta shell; rescaled potential; reflection amplitude | de deltaschil ("een schil van een deltafunctie" in MIT's title); de herschaalde potentiaal; de reflectieamplitude | | 8-06-problem-set-8 |
| head-on approach; incident flux; thin target | een frontale nadering; de invallende flux; het dunne doelwit | | 8-06-problem-set-8 |
| electric constant (ε₀) | de elektrische veldconstante | never "elektrische constante" | 8-06-problem-set-8 |
| "away from (a value)"; "near (a value)" | ver van; rond | never "weg van" | 8-06-problem-set-8 |
| Heisenberg Hamiltonian (spin model) | de hamiltoniaan van het Heisenbergmodel | never "Heisenberghamiltoniaan" (8.05 uses that for the Heisenberg picture) | 8-06-problem-set-9 |
| exchange term / force / integral / constant / density; swap | de uitwisselingsterm / -kracht / -integraal / -constante / -dichtheid; verwisselen / de verwisseling | | 8-06-problem-set-9 |
| direct term / integral; orbital Hamiltonian / state / part | de directe term / integraal; de baanhamiltoniaan / de baantoestand / het baandeel | | 8-06-problem-set-9 |
| singly / doubly occupied; neighbouring values (differing by one); a state of its own | enkelvoudig / dubbel bezet; opeenvolgende waarden; een afzonderlijke toestand | | 8-06-problem-set-9 |
| mean square distance; Maxwell–Boltzmann statistics; dot product | het gemiddelde kwadraat van de afstand; de statistiek van Maxwell en Boltzmann; het scalair product (uninflected, the site's fixed form) | | 8-06-problem-set-9 |

Bracket rules confirmed this window: "kans (probability)" and "energieniveau/grondniveau (energy level/ground level)" get a bracket at the first use on every page; no term bracket stacked before a source bracket; when the first use is a heading, the bracket goes in the next label.

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 9 and 10 and Problem Sets 5 and 6)

| English | Dutch | Note | First page |
|---|---|---|---|
| balls and dividers (counting) | ballen en schotjes | "ballen in hoeden" for Guth's picture | traceless-tensors-legendre-polynomials |
| second-order linear (differential) equation | de lineaire differentiaalvergelijking van de tweede orde | never "tweedeordevergelijking" (reads like tweedegraadsvergelijking) | traceless-tensors-legendre-polynomials |
| vector spherical harmonics; special functions | de vectorbolfuncties; de speciale functies | | traceless-tensors-legendre-polynomials |
| write-up | de uitgeschreven behandeling | "uitwerking" is Solution | traceless-tensors-legendre-polynomials |
| source point; direction of observation | het bronpunt; de waarneemrichting | | multipole-expansion-traceless-tensors |
| derivative tensor; quadrupole moment tensor | de afgeleidetensor; de quadrupoolmomenttensor | | multipole-expansion-traceless-tensors |
| contract with (an index) | contraheren met | never "sommeren tegen" | multipole-expansion-traceless-tensors |
| integrate against | vermenigvuldigen met … en integreren | never "integreren tegen" | magnetic-multipole-expansion-dipoles |
| neutral hydrogen | het neutrale waterstof | het-word | magnetic-multipole-expansion-dipoles |
| magnetostatics; current conservation | de magnetostatica; het behoud van stroom | | magnetic-multipole-expansion-dipoles |
| volume current density; free current | de volumestroomdichtheid; de vrije stroom | | magnetic-multipole-expansion-dipoles |
| dipole-dipole interaction; 21 cm splitting | de dipool-dipoolwisselwerking; de 21 cm-opsplitsing | | magnetic-multipole-expansion-dipoles |
| aligned / antialigned | gelijkgericht / tegengesteld gericht | | magnetic-multipole-expansion-dipoles |
| script letter; boxed | de schrijfletter; omkaderd | | magnetic-multipole-expansion-dipoles |
| octopole (term, moment) | de octupool (octupoolterm, octupoolmoment) | the English pages spell "octopole" | 8-07-problem-set-5 |
| average-field theorem; polar component | de stelling van het gemiddelde veld; de polaire component | never "poolcomponent" | 8-07-problem-set-5 |
| bound (estimate); net charge | de afschatting; de nettolading | | 8-07-problem-set-5 |
| polarizability; rigid electron cloud | de polariseerbaarheid; de starre elektronenwolk | | 8-07-problem-set-6 |
| small-gap approximation | de benadering van een smalle spleet | | 8-07-problem-set-6 |
| to balance (charges summing to zero) | compenseren | not "in evenwicht houden" | 8-07-problem-set-6 |
| couple; lever arm; spin (of a dipole) | het krachtenpaar; de arm; het eigen impulsmoment (spin) | | 8-07-problem-set-6 |
| hemispherical capacitor; wafer (cavity) | de halve bolcondensator; het dunne platte schijfje | | 8-07-problem-set-6 |
| dielectric slab | de diëlektrische plaat | "de plak" is a slab of charge | 8-07-problem-set-6 |

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 11)

| English | Dutch | Note | First page |
|---|---|---|---|
| vector triple product, e.g. B × (m × ∇δ³) | het dubbele uitproduct | not "het gemengd product", which is the scalar triple product | ideal-magnetic-dipole-current |
| circulating current | de kringstroom | | ideal-magnetic-dipole-current |
| Gaussian (function); smeared into a Gaussian | de Gaussfunctie; uitgesmeerd tot een Gaussfunctie | | ideal-magnetic-dipole-current |
| localized (current, charge) | begrensd | | ideal-magnetic-dipole-current |
| box function; spike; physical dipole; external field | de blokfunctie; de piek; de fysische dipool; het uitwendige veld | | ideal-magnetic-dipole-current |
| to align (a moment with a field) | langs het veld richten | never "gelijkrichten" (rectifying a current) | magnetic-dipole-force-torque-maxwell |

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 14)

| English | Dutch | Note | First page |
|---|---|---|---|
| third-last lecture; research talk | het op twee na laatste college; de onderzoekslezing | | wave-equation-group-velocity |
| second space derivative; crossing time; time slider | de tweede plaatsafgeleide; de oversteektijd; de tijdschuifregelaar | | wave-equation-group-velocity |
| crest; crests are born and die | de golftop; ontstaan en verdwijnen | | wave-equation-group-velocity |
| travels at (a speed) | plant zich voort met snelheid / beweegt met de snelheid | never "gaat met c" | electromagnetic-plane-waves-reflection |
| momentum flux; interface | de impulsstroomdichtheid; het grensvlak | | electromagnetic-plane-waves-reflection |
| vice versa | en omgekeerd | only for "vice versa"; an inverted field is "omgekeerd" without "en" | electromagnetic-plane-waves-reflection |
| lenses are coated; slip (on a slide) | lenzen krijgen een antireflectielaag; een verschrijving | | electromagnetic-plane-waves-reflection |

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 15)

| English | Dutch | Note | First page |
|---|---|---|---|
| gauge choices; gauge condition; Lorenz condition | de ijkkeuzes; de ijkvoorwaarde; de Lorenzvoorwaarde | | potentials-gauges-retarded-solutions |
| source-free; field point; trial solution | bronvrij; het veldpunt; de proefoplossing | "veldpunt" pairs with "bronpunt" | potentials-gauges-retarded-solutions |
| (seen) late, i.e. with a delay | met vertraging | never "te laat" (too late) | potentials-gauges-retarded-solutions |
| double curl; instantaneously (responding at once); time symmetric | de dubbele rotatie; ogenblikkelijk; tijdsymmetrisch | "momentaan" stays for instantaneous velocity | potentials-gauges-retarded-solutions |
| point particle; velocity term / acceleration term; acceleration field | het puntdeeltje; de snelheidsterm / de versnellingsterm; het versnellingsveld | | lienard-wiechert-point-charge-fields |
| X determines Y (fields fix potentials) | X legt Y vast | never "Y ligt vast door X" | lienard-wiechert-point-charge-fields |

## Additions (Account A, 2026-12-04, 8.07 Problem Sets 7 and 8)

| English | Dutch | Note | First page |
|---|---|---|---|
| magnetic constant (μ₀) | de magnetische veldconstante | next to "de elektrische veldconstante" | 8-07-problem-set-7 |
| crossed fields; helix; constant of the motion | gekruiste velden; de schroeflijn; de bewegingsconstante | | 8-07-problem-set-7 |
| outward unit normal | de naar buiten gerichte eenheidsnormaal | | 8-07-problem-set-7 |
| test (a distribution with a test function) | toepassen op een testfunctie | never "toetsen" | 8-07-problem-set-7 |
| LHS / RHS (in formulas) | het linkerlid / het rechterlid, `\text{LL}` / `\text{RL}` | | 8-07-problem-set-7 |
| charge-to-mass ratio; per unit length; unit point charge | de specifieke lading; per lengte-eenheid; de eenheidspuntlading | never "per lengte" | 8-07-problem-set-7 |
| X is determined by Y alone | X wordt alleen door Y bepaald | never "ligt vast door" | 8-07-problem-set-7 |
| current per unit width; ampere-turns; current sheet | stroom per breedte-eenheid; ampèrewindingen; de stroomlaag | | 8-07-problem-set-8 |
| ring magnets; gap; end face; right circular cylinder | de ringmagneten; de tussenruimte; het eindvlak; de rechte cirkelcilinder | | 8-07-problem-set-8 |

## Additions (Account A, 2026-12-04, 8.07 Lecture Notes 16)

| English | Dutch | Note | First page |
|---|---|---|---|
| radiation pattern; doughnut; current element | het stralingspatroon; de donut; het stroomelement | | electric-magnetic-dipole-radiation |
| electric / magnetic dipole radiation; near fields | de elektrische / magnetische dipoolstraling; de nabije velden | | electric-magnetic-dipole-radiation |
| dipole order; doubly infinite series | de dipoolorde; de dubbel oneindige reeks | | electric-magnetic-dipole-radiation |
| Liénard's generalization; radiation-reaction force | de veralgemening van Liénard; de kracht van de stralingsreactie | | larmor-formula-radiation-reaction |
| drag (radiation reaction) | de remkracht; de Abraham-Lorentzremkracht | "de weerstandskracht" is for fluids | larmor-formula-radiation-reaction |
| cyclotron angular frequency; cyclotron radiation | de cyclotronhoekfrequentie; de cyclotronstraling | | larmor-formula-radiation-reaction |
| no single frequency | niet één vaste frequentie | never "geen enkele ω" (= no ω at all) | larmor-formula-radiation-reaction |
| inconclusive | levert geen uitsluitsel op | | larmor-formula-radiation-reaction |

## Additions (Account A, 2026-12-04, 8.07 Problem Sets 9 and 10)

| English | Dutch | Note | First page |
|---|---|---|---|
| emf; motional emf | de emk; de emk door beweging | as 8.02 | 8-07-problem-set-9 |
| perfect conductor; superconductor; Meissner effect | de ideale geleider; de supergeleider; het Meissnereffect | | 8-07-problem-set-9 |
| surface current density; jump condition; magnetic pressure | de oppervlaktestroomdichtheid; de sprongvoorwaarde; de magnetische druk | | 8-07-problem-set-9 |
| transmission line; strip line; characteristic impedance | de transmissielijn; de striplijn; de karakteristieke impedantie | | 8-07-problem-set-9 |
| Alfvén's theorem; frozen flux; fluid (plasma) | de stelling van Alfvén; de ingevroren flux; het fluïdum | | 8-07-problem-set-9 |
| the bulk (of a conductor); magnetic twin | het inwendige; de magnetische tegenhanger | | 8-07-problem-set-9 |
| to guide (wires guide a current) | leiden | "geleiden" is to conduct | 8-07-problem-set-9 |
| keep (a remark, a structure); follow (an instruction) | overnemen; zich houden aan | never "aanhouden" | 8-07-problem-set-9 |
| Maxwell stress tensor; tension (field-line stress) | de spanningstensor van Maxwell; de trekspanning | | 8-07-problem-set-10 |
| band of a sphere; circle of latitude | de bolzone; de breedtecirkel | | 8-07-problem-set-10 |
| ampere-metre | ampère maal meter | never "ampèremeter" (an instrument) | 8-07-problem-set-10 |
| momentum flux; time-averaged quantities; mid-plane | de impulsstroomdichtheid; tijdgemiddelde grootheden; het middenvlak | | 8-07-problem-set-10 |
| gain (energy) | erbij krijgen | not "winnen" | 8-07-problem-set-10 |

## Additions (Account A, 2026-12-04, 8.08 Chapters I and II)

| English | Dutch | Note | First page |
|---|---|---|---|
| Chapter N (8.08 notes); handwritten notes | hoofdstuk N; de handgeschreven aantekeningen | `at=` stays English | canonical-ensemble-free-energy |
| partition function | de toestandssom | besluit 10, as 8.044 | canonical-ensemble-free-energy |
| heat bath; ideal heat bath; heat reservoir; thermal contact | het warmtebad; het ideale warmtebad; het warmtereservoir; het thermisch contact | | canonical-ensemble-free-energy |
| heat capacity; specific heat (Wen's name) | de warmtecapaciteit; de soortelijke warmte (only as Wen's name for it) | | information-equipartition-ideal-gas |
| Stirling's formula / approximation | de formule van Stirling / de benadering van Stirling | follows the English word | canonical-ensemble-free-energy |
| flexible chain; link; link length; freely jointed | de flexibele keten; de schakel; de schakellengte; vrij scharnierend | | information-equipartition-ideal-gas |
| relative extension; rubber-band tension | de relatieve verlenging; de spankracht | | information-equipartition-ideal-gas |
| logically irreversible; thermal wavelength; level spacing | logisch onomkeerbaar; de thermische golflengte; de niveauafstand | | information-equipartition-ideal-gas |
| crossover (8.08); crossover temperature | het overgangspunt; de overgangstemperatuur | "de overgang" reads as a phase transition | information-equipartition-ideal-gas |
| room temperature and pressure | kamertemperatuur en normale druk | | information-equipartition-ideal-gas |
| van der Waals equation; … equation of state | de vergelijking van Van der Waals; de toestandsvergelijking van Van der Waals | besluit 1; replaces "de vanderwaalsvergelijking (?)" | van-der-waals-equation |
| van der Waals gas / constants / model / pressure / isotherms | het vanderwaalsgas; de vanderwaalsconstanten; het vanderwaalsmodel; de vanderwaalsdruk; de vanderwaalsisothermen | one lower-case word, as 8.044 | van-der-waals-equation |
| mean field; mean-field approximation; mean-field theory | het gemiddelde veld; de gemiddeldeveldbenadering; de gemiddeldeveldtheorie | | van-der-waals-equation |
| Gibbs potential | de Gibbspotentiaal (hij) | Wen's word; same quantity as "de vrije enthalpie van Gibbs" | van-der-waals-phase-transitions |
| critical point; critical temperature / pressure / volume / isotherm | het kritieke punt; kritisch (de kritische temperatuur …) | as 8.044 | van-der-waals-phase-transitions |
| wiggle (of an isotherm); kink; well (attractive) | de kronkel; de knik; de put | never "de slinger" (a pendulum) | van-der-waals-phase-transitions |
| coexist; coexistence line / pressure | coëxisteren; de coëxistentielijn / de coëxistentiedruk | | van-der-waals-phase-transitions |
| nucleation; supercooled; scaling | de kiemvorming; onderkoeld; het schaalgedrag | | van-der-waals-phase-transitions |
| Maxwell's equal-area rule; law of corresponding states | de regel van Maxwell voor gelijke oppervlakten; de wet van de overeenstemmende toestanden | | van-der-waals-phase-transitions |
| cubic (equation); reduced variables; volume jump | de derdegraadsvergelijking; de gereduceerde variabelen; de volumesprong | | van-der-waals-phase-transitions |
| excluded volume; hard core; hard balls; Lennard-Jones potential | het uitgesloten volume; de harde kern; de harde bollen; de Lennard-Jonespotentiaal | | van-der-waals-equation |

## Additions (Account A, 2026-12-04, 8.08 Problem Sets 1 and 2)

| English | Dutch | Note | First page |
|---|---|---|---|
| Gaussian integral(s) | de integraal van Gauss; integralen van Gauss | besluit 1; replaces "Gaussische integralen"; the adjective "Gaussische functie / factor" stays | 8-08-problem-set-2 |
| adiabatic law (PV^γ = const) | de wet voor een adiabatisch proces | not "de adiabatenwet" | 8-08-problem-set-2 |
| ideal gas law | de ideale gaswet | no hyphen, as 8.044 | 8-08-problem-set-2 |
| mean speed; most probable speed | de gemiddelde snelheid; de meest waarschijnlijke snelheid | no "baansnelheid": no contrast with velocity | 8-08-problem-set-2 |
| dry adiabatic lapse rate; barometric formula | de droogadiabatische temperatuurgradiënt; de barometrische hoogteformule | | 8-08-problem-set-2 |
| optical tweezers; entropic force | het optisch pincet; de entropische kracht | | 8-08-problem-set-1 |
| Einstein solid; Planck's mean occupation number | de vaste stof van Einstein (ze); het gemiddelde bezettingsgetal van Planck | | 8-08-problem-set-1 |
| g (acceleration of gravity) | de valversnelling | not "de zwaartekracht" | 8-08-problem-set-1 |

## Additions (Account A, 2026-12-04, 8.08 Chapters III and IV)

| English | Dutch | Note | First page |
|---|---|---|---|
| ferromagnet (8.08 model); Ising magnet; Ising spins | de ferromagneet; de Isingmagneet; de Isingspins | | ising-model-mean-field |
| lattice; site (lattice); square lattice; simple cubic lattice | het rooster; het roosterpunt; het vierkante rooster; het enkelvoudig kubisch rooster | | ising-model-mean-field |
| coupling (J); nearest-neighbour pairs; spin configuration | de koppeling; de paren naaste buren; de spinconfiguratie | | ising-model-mean-field |
| uniform state; ordered / disordered phase | de homogene toestand; de geordende / ongeordende fase | | ising-model-mean-field |
| up-down symmetry; self-consistent equation; stray field | de symmetrie tussen omhoog en omlaag; de zelfconsistente vergelijking; het strooiveld | | ising-model-mean-field |
| continuous transition; first- / second-order transition | de continue overgang; de overgang van de eerste / tweede orde | "de twee soorten punten van overgang", never "overgangspunten" (= crossover) | ginzburg-landau-theory |
| reduced temperature; quartic / cubic term | de gereduceerde temperatuur; de vierdemachtsterm / de derdemachtsterm | | ginzburg-landau-theory |
| tilted double well; boiling curve; Landau theory | de gekantelde dubbele put; de kooklijn; de Landautheorie | "kooklijn" matches de coëxistentielijn | ginzburg-landau-theory |
| term bracket and a link | the English bracket goes right after the link text, never inside it | | ising-model-mean-field |
| grand partition function; grand potential (8.044 Φ_G) | de grootkanonieke toestandssom; de grootkanonieke potentiaal | Wen's Ω: de thermodynamische potentiaal | grand-partition-function |
| adsorption site; coverage | de plaats; de bedekkingsgraad | not "het roosterpunt" | equal-chemical-potentials |
| long-range order; spontaneous order | de langeafstandsorde; de spontane orde | | equal-chemical-potentials |
| thermal volume (λ³); extent of a reaction | het thermische volume; de voortgang van de reactie | | grand-partition-function |
| Fermi-Dirac occupation; Langmuir isotherm; enrichment | de bezetting van Fermi en Dirac; de Langmuirisotherm; de verrijking | | equal-chemical-potentials |
| rotating frame | het roterende assenstelsel | main list; not "het meedraaiende stelsel" | equal-chemical-potentials |
| Wen's English phrases in quotes | translated into Dutch inside the quotes | | equal-chemical-potentials |
## Additions (Account B, 2026-12-04, 8.902)

8.902 Astrophysics II (Year V), Lessons 1 to 21 and Problem Sets 1 to 7 (8.902 complete). Translator and reviewer choices, binding for later 8.902 pages (and Ferreras, 8.962 where they fit).

| English | Nederlands | Note | Page |
|---|---|---|---|
| survey(s) | het overzicht / de overzichten (surveys) | as "galaxy survey" in the main list; never "hemelkartering" | relaxation-times |
| luminosity; number density; faint-end slope; exponential cutoff | de lichtkracht; de aantaldichtheid; de helling aan de zwakke kant; de exponentiële afsnijding | | galaxy-observations |
| specific intensity; solid angle; extended source; radiative transfer; flux density; transmission (filter) | de specifieke intensiteit; de ruimtehoek; de uitgebreide bron; het stralingstransport; de fluxdichtheid; de doorlaatfunctie | | galaxy-observations |
| calibrated; normalization; supernova remnant; band magnitude | gekalibreerd; de normering; de supernovarest; de bandmagnitude | never "geijkt" | galaxy-observations |
| de Vaucouleurs profile; stellar population synthesis | het De Vaucouleurs-profiel; de sterpopulatiesynthese | | galaxy-observations |
| circular speed; rotation curve; enclosed mass; bulge | de cirkelsnelheid; de rotatiekromme; de ingesloten massa; de centrale verdikking | | galaxy-observations |
| MACHOs; brief brightenings (microlensing); microlensing surveys | zware compacte halo-objecten; de korte oplichtingen; overzichten van microlenswerking | never "massieve", never "opheldering" | galaxy-observations |
| cosmological dimming; Coma cluster | de kosmologische verzwakking; de Comacluster | | galaxy-observations |
| pair force / pair potential; self-force; wall term; collisional gas | de paarkracht / de paarpotentiaal (hij); de zelfkracht; de wandterm; gas dat wel botst | | virial-theorem |
| "the two combine" (sums) | je kunt de twee samenvoegen | never "vallen samen" (= coincide) | virial-theorem |
| weak / close / strong encounter; subject star / field star | de zwakke / nauwe / sterke ontmoeting; de proefster / de veldster | | relaxation-times |
| crossing time; velocity kick; fine-grained / coarse-grained; collisionless | de oversteektijd; de (snelheids)tik; fijnkorrelig / grofkorrelig; botsingsloos | | relaxation-times |
| violent relaxation; Maxwellian distribution | de heftige relaxatie; de Maxwellverdeling | | relaxation-times |
| "globular clusters are shaped by encounters" | de structuur van bolhopen wordt bepaald door ontmoetingen | never "gevormd door" (= created) | relaxation-times |
| scale radius; satellite galaxies; subhalos; stellar streams | de schaalstraal; de satellietstelsels; de subhalo's; de sterrenstromen | | potential-density-pairs |
| core–cusp problem; cusp | het kern-piekprobleem; de piek (cusp) | | potential-density-pairs |
| log–log axes; one-parameter family | dubbellogaritmische assen; de familie met één parameter | | potential-density-pairs |
| "by mistake" | bij vergissing | never "per vergissing" | all |
| integral of motion; circular frequency (Ω = v_c/r); epicycle frequency; guiding centre | de bewegingsconstante; de omloopfrequentie (never "cirkelfrequentie", which is ω); de epicykelfrequentie; het gidscentrum | | orbits-and-epicycles |
| Galactic centre; galactic longitude / latitude; proper motion; solid-body rotation | het galactische centrum; de galactische lengte / breedte; de eigenbeweging; starre rotatie | | orbits-and-epicycles |
| retrograde; post-Newtonian correction; meridional plane; rosette | in tegengestelde zin, dus retrograad; de postnewtoniaanse correctie; het meridiaanvlak; de rozet | | orbits-and-epicycles |
| "solution / orbit equation for Kepler" (labels) | … voor een Keplerbaan | never "van Kepler" (reads as found by Kepler) | orbits-and-epicycles |
| velocity moments; streaming term; tracer population; singular isothermal sphere | de snelheidsmomenten; de stromingsterm; een populatie van tracers; de singuliere isotherme bol | | jeans-equations |
| Jeans mass estimate (plot) | massaschatting (Jeans) | never "massa volgens Jeans"; not de Jeansmassa | jeans-equations |
| anisotropy parameter (β) "measures that" | de anisotropieparameter meet dat | never "en dat meet de anisotropieparameter" (reversed) | jeans-equations |
| sky level; pixel scale; bin / binned counts; residuals; foreground star | het hemelniveau; de pixelschaal; de bin / tellingen in bins; de residuen; de voorgrondster | | 8-902-problem-set-1 |
| cosmic ray (one hit) | een deeltje uit de kosmische straling (cosmic ray) | never "kosmisch deeltje" | 8-902-problem-set-1 |
| seeing; (well) resolved; scale length; disc galaxy | de vervaging door de atmosfeer (seeing); (goed) opgelost; de schaallengte; het schijfstelsel | | 8-902-problem-set-1 |
| rest wavelength; velocity width; line width; virial estimate / virial mass | de rustgolflengte; de snelheidsbreedte; de lijnbreedte; de viriaalschatting / de viriaalmassa | | 8-902-problem-set-1 |
| warped and flared (disc) | kromgetrokken en naar buiten toe dikker | | 8-902-problem-set-1 |
| scatter by x; uncertain by x | een spreiding van x; een onzekerheid van x | never "spreiden met", "onzeker met" | 8-902-problem-set-1 |
| arcsec in unit attributes / "mag/arcsec²" | kept as unit symbols; "boogseconden" in prose and labels | | 8-902-problem-set-1 |
| apocentre / pericentre; radial period; turning radii | het apocentrum / het pericentrum; de radiale periode; de keerpuntstralen | | 8-902-problem-set-2 |
| leapfrog (kick, drift, kick); error control; time step | de leapfrogmethode (tik, verschuiving, tik); de foutbeheersing; de tijdstap | | 8-902-problem-set-2 |
| Mestel potential; epicycle approximation; Kepler ellipse; sheet (mass layer); slip (in a sheet) | de Mestelpotentiaal; de epicykelbenadering; de Keplerellips; de laag; de verschrijving | | 8-902-problem-set-2 |
| "the potential that a mass distribution produces" | de potentiaal die door een massaverdeling wordt opgewekt | never "die een massaverdeling opwekt" (reversed) | 8-902-problem-set-2 |
| Jeans swindle; closed box; instantaneous recycling | de Jeanszwendel; de gesloten doos / het gesloten-doosmodel; het directe hergebruik | main-list "?" rows settled | stability-jeans-toomre, stellar-populations-chemical-evolution |
| patch (of a disc); Toomre parameter / instability; beam smearing | het schijfstuk; de Toomreparameter / de Toomre-instabiliteit; de bundelversmering | | stability-jeans-toomre |
| star formation history; present-day mass function; clumping; coeval population | de stervormingsgeschiedenis; de huidige massafunctie; de klonterigheid; de even oude populatie | | stellar-populations-chemical-evolution |
| turnoff mass; remnant; core-collapse supernovae; yield; return fraction | de afbuigmassa; het restant; supernovae door kerninstorting; de opbrengst; de teruggegeven fractie | | stellar-populations-chemical-evolution |
| burning rate; mass inflow / outflow rate; return rate | de verbrandingssnelheid; de instroom / de uitstroom; de teruggave (per tijdseenheid) | never "tempo" for a rate | stellar-populations-chemical-evolution |
| frame (axes fixed to the Sun); sign convention; best-fit values; standard error | het assenstelsel; de tekenafspraak (never "tekenconventie"); de best passende waarden; de standaardfout | | 8-902-problem-set-3 |
| epicycle period 2π/κ; radial period T_r of an eccentric orbit | de trillingstijd; de radiale periode | | 8-902-problem-set-3, 8-902-problem-set-2 |
| solid body; shell (of a sphere); squeezed-flat Kepler ellipse | het starre lichaam; de schil (ze); de platgedrukte Keplerellips | | 8-902-problem-set-3 |
| unified model; Seyfert galaxy; broad-line / narrow-line region | het geünificeerde model; het Seyfertstelsel (capital S, decision 1); het brede-lijnengebied / het smalle-lijnengebied | main-list "?" / lower-case rows: change request for A | g-dwarf-problem-agn |
| radio quiet / radio loud; lobes; radiative efficiency; accretion rate; enrichment history | radiostil / radioluid; de lobben; het stralingsrendement; de accretiesnelheid; de verrijkingsgeschiedenis | | g-dwarf-problem-agn |
| looking straight down the jet | recht in de jet kijken | never "langs de jet" | g-dwarf-problem-agn |
| expansion rate H | het uitdijingstempo (decision 26) | the one allowed "tempo" | cosmological-principle-expansion |
| de Sitter / Einstein–de Sitter model; model universes; recollapse | het De Sitter-model; het model van Einstein en De Sitter; de modelheelallen; weer ineenstorten | | cosmological-principle-expansion |
| Einstein's field equations; Newtonian limit; space-time interval; Minkowski space-time | de veldvergelijkingen van Einstein; de newtoniaanse limiet; het ruimtetijdinterval; de Minkowskiruimtetijd | | friedmann-equations-density-parameters |
| energy flux; momentum density; stresses; shear; radiation parameter | de energiestroom; de impulsdichtheid; de spanningen; de schuifspanning; de stralingsparameter | | friedmann-equations-density-parameters |
| equality epochs | de momenten van gelijke dichtheid | | friedmann-equations-density-parameters |
| curvature function; proper area; comoving volume element; comoving depth | de krommingsfunctie; de eigenoppervlakte; het meebewegende volume-element; de meebewegende diepte | | observational-cosmology-distances |
| "reduced by a factor a_em/a_obs" (< 1) | krijgt een factor a_em/a_obs | never "wordt een factor … kleiner" | observational-cosmology-distances |
| "reduces to (Hubble's law)" | gaat over in | never "herleidt tot" | observational-cosmology-distances |
| two-body relaxation; star galaxy / cluster galaxy; radial epicyclic frequency | de tweedeeltjesrelaxatie; het stelsel van sterren / het stelsel van bolhopen; de radiale epicykelfrequentie | | 8-902-problem-set-7 |
| spin term; spin-up; metallicity distribution; peak metallicity | de draaiterm; het sneller draaien; de metalliciteitsverdeling; de piekmetalliciteit | | 8-902-problem-set-7 |
| giant molecular clouds; the disc fragments; closure assumption; self-gravitating | reusachtige moleculaire wolken; de schijf fragmenteert; de sluitingsaanname; zelfgraviterend | never "reuzenmoleculaire wolken" | 8-902-problem-set-7 |
| dynamical friction | de dynamische wrijving | the main list also gives this to kinetic friction: change request for A ("de kinetische wrijving") | 8-902-problem-set-7 |
| midterm exam; "standard model" of halos | de tussentoets (main list); het gangbare model | never "tussentijds tentamen"; avoids "Standaardmodel" | 8-902-problem-set-7 |
| "multiply v by 0.77" | v vermenigvuldigen met 0,77 | never "met een factor 0,77 verlagen" | 8-902-problem-set-7 |
| absorber; recombination surface; metal lines; apparent diameter | de absorbeerder; het recombinatieoppervlak; de metaallijnen; de schijnbare diameter | | 8-902-problem-set-4 |
| proper size; proper path length; proper number density; "in proper units" | de eigengrootte; de eigenweglengte; de aantaldichtheid per eigenvolume; als je met eigengrootheden rekent | | 8-902-problem-set-4 |
| horizon mass; logarithmic slope; trapezoid rule | de horizonmassa; de logaritmische helling; de trapeziumregel | | 8-902-problem-set-4 |
| the nearer / farther galaxy | het dichterbij gelegen / het verder weg gelegen stelsel | never "het dichtere stelsel" (= denser) | 8-902-problem-set-4 |
| Hubble drag; slow roll; slow-roll parameters; reheating; e-folds | de Hubblewrijving; *slow roll* (waarin het veld langzaam afrolt); de slow-rollparameters; *reheating* (het opnieuw verhitten van het heelal); de e-voudigingen | decision 21 italics | inflation-scalar-field |
| fine-tuning problem; comoving Hubble length; friction term; Lagrangian density | het probleem van fijnafstemming; de meebewegende Hubblelengte; de wrijvingsterm; de lagrangiaandichtheid | | inflation-scalar-field |
| self-gravitating fluid; momentum equation; overdensities; Fourier modes; decaying modes | een zelfgraviterende vloeistof; de impulsvergelijking; de overdichtheden; de Fouriermodes; de afnemende modes | in cosmology "vloeistof" (main list), not the 18.02 "fluïdum" rule | linear-perturbations |
| matter era; Fall 2023 | het materietijdperk; najaar 2023 | never "herfst 2023" | linear-perturbations |
| timing argument; nuisance parameters; light-curve fitter; stretch (supernova) | het timingargument; de hinderparameters; het fitprogramma voor lichtkrommen; de rekfactor | | 8-902-problem-set-5 |
| intrinsic scatter; weighted least-squares fit; Markov chain Monte Carlo; grid | de intrinsieke spreiding; de gewogen kleinstekwadratenfit; de Markovketen-Monte-Carlomethode; het rooster | | 8-902-problem-set-5 |
| deceleration parameter; grey dust; reddening; "reddens" | de vertragingsparameter; grijs stof; de verroding; maakt … roder | never the verb "verroden" | 8-902-problem-set-5 |
| midpoint sum; bisection; statistical bias; Local Group; Cepheids | de middelpuntsom; de bisectiemethode; de systematische vertekening; de Lokale Groep; de cepheïden (lower case) | | 8-902-problem-set-5 |
| "more distant supernovae"; "on their own" | supernovae die verder weg staan; op zichzelf | never "verdere supernovae"; "alleen" reads as "only" | 8-902-problem-set-5 |
| Silk damping / Silk mass; photon pressure; decoupling; "enter the horizon" | de Silkdemping / de Silkmassa; de fotondruk; de ontkoppeling; de horizon binnenkomen | | why-cold-dark-matter |
| potential wells; Coulomb attraction to the electrons | de potentiaalputten; de Coulombaantrekking tussen hen en de elektronen | | why-cold-dark-matter |
| power spectrum; transfer function; processed spectrum; Fourier pair; correlation length | het vermogensspectrum; de overdrachtsfunctie; het bewerkte vermogensspectrum; het Fourierpaar; de correlatielengte | | power-spectrum |
| real space / wavenumber space; smoothing; tilt; S₈ tension; clustering amplitude; rms | de gewone ruimte / de golfgetalruimte; gladstrijken (gladgestreken, de gladstrijkschaal; never "uitmiddelen", which means average out); de kanteling; de "S₈-spanning"; de clusteringamplitude; de wortel uit het gemiddelde kwadraat (root mean square, rms) | | power-spectrum |
| Harrison–Zel'dovich spectrum; galaxy bias | het spectrum van Harrison en Zel'dovich (decision 2); *bias* in italics (decision 21) | main-list rows to align: change request for A | power-spectrum |
| spherical collapse model; turnaround; virialised / virialisation; virial overdensity; virial radius | het model van bolsymmetrische ineenstorting; het keerpunt; gevirialiseerd / de virialisatie; de viriaaloverdichtheid; de viriaalstraal | | spherical-collapse |
| critical linear density contrast; "at twice the turnaround time" | het kritieke lineaire dichtheidscontrast; als het heelal twee keer zo oud is als bij het keerpunt | | spherical-collapse |
| linear theory breaks down; "for an Einstein–de Sitter universe" | de lineaire theorie gaat niet meer op; in een heelal van Einstein en De Sitter | never "faalt" | spherical-collapse, press-schechter |
| Press–Schechter mass function; extended Press–Schechter | de massafunctie van Press en Schechter (decision 2); het uitgebreide Press-Schechterformalisme | | press-schechter |
| Gaussian random field; window function; collapsed fraction; collapse threshold | het Gaussische stochastische veld; de vensterfunctie; de ineengestorte fractie; de ineenstortingsdrempel | | press-schechter |
| excursion-set approach; random walk; cloud-in-cloud problem; fudge factor | de excursieverzamelingsmethode; de toevalsbeweging; het wolk-in-wolkprobleem; de correctiefactor ("fudge factor") | | press-schechter |
| N-body simulations; fitting formula; Lagrangian radius; mergers; et al. | N-deeltjessimulaties; de fitformule; de lagrangiaanse straal; de samensmeltingen; en anderen | | press-schechter |
| excursion-set formalism (a set says "formalism") | het excursieverzamelingsformalisme; "approach" stays de excursieverzamelingsmethode | one word per page | 8-902-problem-set-6 |
| spherical top hat; top-hat window; a top hat in real space | het bolvormige blokprofiel; het blokvenster; een blokfunctie in de gewone ruimte | | 8-902-problem-set-6 |
| cooling time; cooling function; cooling rate; cooling curves | de afkoeltijd; de koelfunctie; de afkoelsnelheid; de koelkrommen | | 8-902-problem-set-6 |
| virial temperature; dynamical time; fully ionised; gravitational potential energy | de viriaaltemperatuur; de dynamische tijd; volledig geïoniseerd; de gravitatie-energie (main list) | | 8-902-problem-set-6 |
| plain Press–Schechter; barrier; first crossing; reflection argument; merger histories; underdense | de gewone methode van Press en Schechter; de barrière; de eerste overschrijding; het spiegelingsargument; de samensmeltingsgeschiedenissen; onderdicht | | 8-902-problem-set-6 |
| sharp cut in Fourier space; Julian years; due date; virialised (of a sphere) | een scherpe afsnijding in de Fourierruimte; juliaanse jaren; de inleverdatum; "komt in evenwicht" (never "tot rust") | | 8-902-problem-set-6 |
| standard ruler; baryon loading; toy model | de standaardmaatlat (then "de maatlat"); de baryonbelasting; het speelgoedmodel | main-list "?" can go: change request for A | cmb-anisotropies, cmb-cosmological-parameters |
| photon–baryon fluid / plasma; compression / rarefaction (acoustic); compression / rarefaction peaks | de vloeistof / het plasma van fotonen en baryonen; de verdichting / de verdunning (never "indrukking"); de verdichtingspieken / de verdunningspieken | | cmb-anisotropies, cmb-cosmological-parameters |
| adiabatic compression; damping tail; driving (of an oscillation); decaying potentials | de adiabatische samendrukking; de dempingsstaart; de aandrijving; afnemende potentialen | | cmb-anisotropies, cmb-cosmological-parameters |
| last scattering surface; statistically isotropic; angular scale; arcminutes; degree (of a harmonic) | het oppervlak van de laatste verstrooiing; statistisch isotroop; de hoekschaal; boogminuten; de graad | | cmb-anisotropies |
| temperature power spectrum; switch-on function; timing effect | het temperatuurvermogensspectrum; de inschakelfunctie; het timingeffect | | cmb-anisotropies, cmb-cosmological-parameters |
| Sachs–Wolfe effect / plateau; Sunyaev–Zel'dovich effect | het effect / het plateau van Sachs en Wolfe; het effect van Sunyaev en Zel'dovich (het SZ-effect) | decision 2, no bracket | cmb-anisotropies |
| the peak (pronoun) | de piek is masculine: hij, hem, zijn | | cmb-cosmological-parameters |
| relic abundance; hot / cold relic | de relictabundantie; een heet / koud relict | main-list "?" row (relictdichtheid): change request for A | dark-matter-freeze-out |
| free-streaming; free-streaming length / scale / wavenumber | *free-streaming* (decision 21; first use glossed "het vrij wegstromen van snelle deeltjes"); de *free-streaming*-lengte, -schaal, -golfgetal; plain-text fields "free-streaming-lengte" | main-list "?" row ("het vrij stromen"): change request for A | dark-matter-freeze-out |
| annihilation / creation rate; annihilation cross section; collision rate | de annihilatiesnelheid / de creatiesnelheid; de werkzame doorsnede voor annihilatie; het aantal botsingen per tijdseenheid | | dark-matter-freeze-out |
| expansion time; internal states; peculiar momentum; cutoff mass | de uitdijingstijd; de inwendige toestanden; de pekuliaire impuls; de afsnijmassa | | dark-matter-freeze-out |
| Planck era; grand-unified phase transition; Peccei–Quinn transition; strong CP problem; quark–hadron transition | het Plancktijdperk; een faseovergang van de grote geünificeerde theorie (GUT); een overgang van Peccei en Quinn; het sterke CP-probleem; de overgang van quarks naar hadronen | | dark-matter-freeze-out |
| deuterium bottleneck | de deuteriumflessenhals (main list, High School) | 8.286 Problem Set 9 has "deuteriumknelpunt": change request for A | big-bang-nucleosynthesis |
| strong reaction; fiducial value; normalising masses; "standard model" (of cosmology) | de sterke reactie; de referentiewaarde; de normeringsmassa's; het gangbare model | | big-bang-nucleosynthesis, dark-matter-freeze-out |
| Gunn–Peterson trough / test / optical depth | de trog / de toets / de optische diepte van Gunn en Peterson (decision 2) | main-list row "de Gunn-Petersontrog ?": change request for A | lyman-alpha-forest |
| dark ages | de donkere eeuwen (TERMEN 8.286 row, never "de donkere periode") | | lyman-alpha-forest |
| backlights; short-ward / blue-ward; near-zone | de achtergrondlampen; aan de kortegolfkant / aan de blauwe kant; de "nabije zone" | | lyman-alpha-forest |
| damped Lyman-α system; Lyman-limit system; doublet; line profile; Voigt profile | het gedempte Lyman-α-systeem; het Lymanlimietsysteem; het doublet; het lijnprofiel; het Voigtprofiel | | lyman-alpha-forest |
| recombination coefficient; epoch of reionization; collisional equilibrium; ionization / recombination timescale | de recombinatiecoëfficiënt; het tijdperk van de reïonisatie; het botsingsevenwicht; de ionisatietijdschaal / de recombinatietijdschaal | | lyman-alpha-forest |
| photoionization rate Γ (per atom); rates per volume; transmission; filaments; clumps | "de kans per tijdseenheid"; "het aantal … per volume-eenheid en per tijdseenheid"; de doorlating; de filamenten; de klonten | | lyman-alpha-forest |
| "10s–100s GeV" | tientallen tot honderden GeV (English changed to "Tens to hundreds of GeV": the number check reads "100s" as a century) | | dark-matter-freeze-out |

## Additions (Account A, 2026-12-04, 8.08 Problem Sets 3 and 4)

| English | Dutch | Note | First page |
|---|---|---|---|
| transfer matrix; tricritical point; bisection | de transfermatrix; het trikritieke punt; de bisectie | | 8-08-problem-set-3 |
| quartic / fourth-order coefficient | de vierdemachtscoëfficiënt | never "vierdeordecoëfficiënt" | 8-08-problem-set-3 |
| hysteresis window; equilibrium density; seeds (nucleation) | het hysteresevenster; de evenwichtsdichtheid; de kiemen | | 8-08-problem-set-3 |
| boiling curve | de kooklijn | never "de kookkromme" | 8-08-problem-set-3 |
| dates (of MIT's sheet) | de datums | not "de data" | 8-08-problem-set-3 |
| species (of particle); Gibbs–Duhem relation; square-root law | de deeltjessoort; de relatie van Gibbs en Duhem; de wortelwet | besluit 2 | 8-08-problem-set-4 |

## Additions (Account A, 2026-12-04, 8.08 Chapters V and VI)

| English | Dutch |
|---|---|
| random force | de stochastische kracht |
| response | de respons (responsen) |
| mean-field behaviour | het gemiddeldeveldgedrag |
| fluctuation volume | het fluctuatievolume |
| cantilever | de cantilever |
| atomic force microscope | de atoomkrachtmicroscoop |
| thermal deflection | de thermische uitwijking |
| collapse threshold | de drempel voor ineenstorting |
| fair die / coin; biased coin | een eerlijke dobbelsteen / munt; een oneerlijke munt |
| conjugate pair | het geconjugeerde paar |
| critical opalescence | de kritische opalescentie |
| grand potential Ω | de grootkanonieke potentiaal (hij); "thermodynamic potential" stays "de thermodynamische potentiaal" |
| "goes as" / scales as | "is evenredig met"; never "gaat als" |

## Additions (Account A, 2026-12-04, 8.08 Problem Set 5)

| English | Dutch |
|---|---|
| biased random walk; bias; unbiased walk | de toevalsbeweging met een voorkeursrichting; de voorkeur; de toevalsbeweging zonder voorkeur |
| random numbers | de toevalsgetallen |
| intrinsic density | de intrinsieke dichtheid |
| carriers | de ladingsdragers |
| doped / undoped semiconductor; dopants | de gedoteerde / ongedoteerde halfgeleider; de doteringsatomen |
| equilibrium condition | de evenwichtsvoorwaarde |
| restoring force | de terugdrijvende kracht |
| pendulum clock | het slingeruurwerk |
| step length; final position | de staplengte; de eindpositie |
| dimensionless number | een zuiver getal |
| cost (of a quadratic energy) | no noun "de kost": rephrase with the verb "kost" |

## Additions (Account A, 2026-12-04, 8.08 Chapter VII)

| English | Dutch |
|---|---|
| transition temperature | de overgangstemperatuur (also for a crossover temperature, as before) |
| condensation temperature / density | de condensatietemperatuur / de condensatiedichtheid |
| boson condensation | de condensatie van bosonen |
| Gross-Pitaevskii equation | de vergelijking van Gross en Pitaevskii |
| constraint | de nevenvoorwaarde |
| time-of-flight method | de vliegtijdmethode |
| gap; gapless mode | de energiekloof; de mode zonder energiekloof |
| short-range repulsion; contact repulsion; contact strength | de afstoting met korte dracht; de contactafstoting; de contactsterkte |
| scattering length | de verstrooiingslengte |
| cusp (of the heat capacity) | de spits |
| coexistence region | het coëxistentiegebied |
| energy cost | de energiekosten |
| Planck's law / spectrum / distribution | de wet van Planck / het Planckspectrum / de Planckverdeling |
| Stefan's law; radiation constant | de wet van Stefan; de stralingsconstante |
| law of Dulong and Petit; Debye function | de wet van Dulong en Petit; de Debyefunctie |
| geometric series / distribution | de meetkundige reeks / verdeling |
| cutoff; Brillouin zone | de afsnijding; de Brillouinzone |
| quantum phase transition | de quantumfaseovergang |

## Additions (Account A, 2026-12-04, 8.08 Problem Sets 6 and 7)

| English | Dutch |
|---|---|
| Schottky heat capacity | de Schottkywarmtecapaciteit (eponym compounds are one word, except laws, constants, equations) |
| relative fluctuation; mean square fluctuation | de relatieve fluctuatie; de gemiddelde kwadratische fluctuatie |
| volume fluctuations | de volumefluctuaties |
| sliding wall | de schuivende wand (hij) |
| cosmic background radiation | de kosmische achtergrondstraling |
| spinless bosons | bosonen zonder spin |
| sound quanta; longitudinal sound | de geluidsquanta; longitudinaal geluid |
| (magnetic or optical) traps | (magnetische of optische) vallen |
| excited level | het aangeslagen niveau |
| leading term | de leidende term |
| a slip (in the notes) | een verschrijving |

## Additions (Account B, 2026-12-04, Ferreras)

Ferreras, *Fundamentals of Dark Matter* (Year V, open textbook), All sections with pages and Practice Sets 1 to 5 (Ferreras complete). Translator and reviewer choices, binding for later Ferreras pages. The 8.902 additions above apply here too. Book references: "het boek", "paragraaf 2.3", "vergelijking (2.21)", "opgave 2.1 uit het boek", "tabel 1.1 uit het boek".

| English | Nederlands | Note | Pages |
|---|---|---|---|
| pressure-supported / rotationally supported; Keplerian; long-slit spectroscopy | drukgedragen / rotatiegedragen; kepleriaans; de langespleetspectroscopie | main-list "?" rows confirmed | rotation-curves |
| integral field units | de integraalveldspectrografen (IFU's) | main list "integralveldspectrograaf" is a typo: change request for A | rotation-curves |
| spider pattern; systemic velocity; major / minor axis; azimuthal angle; inclinations | het spinnenpatroon; de systeemsnelheid; de lange as / de korte as; de azimutale hoek (never "azimuthoek"); de inclinaties | | rotation-curves |
| gravitational field | het gravitatieveld (main list, never "zwaartekrachtveld") | | rotation-curves |
| face-on / edge-on; passband; scaling law; gravothermal catastrophe | recht van voren / van opzij; de doorlaatband; de schaalwet; de gravothermische catastrofe | | rotation-curves |
| stellar mass; biased orbits; feedback | de stermassa; "banen die eenzijdig verdeeld kunnen zijn" (not *bias*); *feedback* (terugkoppeling) | | rotation-curves, the-dark-matter-problem |
| messengers; fact sheet; Vulcan / Planet X; companion textbook; interaction | de boodschappers; het gegevensblad (van NASA); Vulcanus / Planeet X; het begeleidende studieboek; de wisselwerking | | the-dark-matter-problem |
| "direct evidence" | een directe aanwijzing (never "bewijs") | | rotation-curves |
| Coma cluster; intracluster gas; luminous / gravitating mass; rich cluster | de Comacluster; het intraclustergas; de lichtgevende / de graviterende massa; de rijke cluster (hij/zijn) | | galaxy-clusters |
| truncated isothermal sphere; orbital anisotropy; anisotropy term; collisionless test particles; steady state; bulk motions | de afgekapte isotherme bol; de baananisotropie; de anisotropieterm; botsingsloze testdeeltjes; de stationaire toestand; grootschalige stromingen | | galaxy-clusters |
| fudge factor; "emits X-rays"; "settled in the potential" | de "correctiefactor" (fudge factor); zendt röntgenstraling uit; is in evenwicht gekomen | | galaxy-clusters |
| bottom-heavy / top-heavy IMF; simple stellar populations; Salpeter / Chabrier IMF | bodemzware / topzware IMF; enkelvoudige sterpopulaties; de Salpeter-IMF / de Chabrier-IMF | | counting-ordinary-matter |
| tidal radius / field; host galaxy; opacities; solar metallicity | de getijdenstraal / het getijdenveld; het gaststelsel; de opaciteiten; de metalliciteit van de Zon | | counting-ordinary-matter |
| abundance matching; age–metallicity degeneracy | de abundantiekoppeling; de leeftijd-metalliciteitontaarding | main-list "?" rows confirmed | counting-ordinary-matter |
| (mass) budget; upper estimate; "even this fails" | de massabalans; een schatting aan de hoge kant; schiet zelfs dit tekort | | counting-ordinary-matter |
| "roughly flat at 220 km/s" | "ruwweg vlak, op 220 km/s" (never "vlak bij", which reads as vlakbij) | | counting-ordinary-matter, rotation-curves |
| deflection angle; lens plane / source plane; effective index of refraction; circularly symmetric | de afbuigingshoek; het lensvlak / het bronvlak; de effectieve brekingsindex; cirkelsymmetrisch | | gravitational-lensing, weak-lensing-and-machos |
| caustic(s); doubles / quads; lensing mass; lens galaxy; flux ratio | de caustica / de caustica's (main-list "?" can go); dubbelsystemen / viervoudige systemen; de lensmassa; het lensstelsel; de fluxverhouding | | gravitational-lensing |
| early-type galaxies; apertures; intermediate redshift; ellipticity | sterrenstelsels van het vroege type; de aperturen; een middelgrote roodverschuiving; de ellipticiteit | | gravitational-lensing, weak-lensing-and-machos |
| Kaiser–Squires inversion; X-ray image / gas | de inversie van Kaiser en Squires (decision 2); de röntgenopname / het röntgengas | | weak-lensing-and-machos |
| MACHOs; MACHO collaboration; brown dwarfs; stellar remnants | "MACHO's genoemd, wat staat voor zware astrofysische compacte halo-objecten (…)"; het MACHO-samenwerkingsverband; bruine dwergen; restanten van sterren | | weak-lensing-and-machos |
| microlensing event; light curve; Einstein-radius crossing time; point lens; position on the sky | de microlensgebeurtenis; de lichtkromme; de oversteektijd van de Einsteinstraal; de puntlens; de plaats (ware / waargenomen plaats) | | weak-lensing-and-machos |
| "brighter by a factor of 1.34" | 1,34 keer zo helder | | weak-lensing-and-machos |
| King model(s); core radius; central velocity dispersion / density; plane of the sky | het Kingmodel / de Kingmodellen; de kernstraal; de centrale snelheidsdispersie / dichtheid; het hemelvlak | | ferreras-problem-set-1 |
| deproject; linear projection; surface term; (radial) critical curve | deprojecteren; de lineaire projectie; de oppervlakteterm; de (radiale) kritieke kromme | | ferreras-problem-set-1 |
| magnitude difference; "1.6 magnitudes"; giant phases; low-mass / massive stars | het magnitudeverschil; 1,6 magnitude; de reuzenfasen; sterren met lage massa / zware sterren | | ferreras-problem-set-1 |
| isothermal fall-off; upper estimate; shallow inner profile; split into two images | de isotherme afname; een schatting aan de hoge kant (naar boven afschatten); een vlak binnenprofiel; in twee beelden gesplitst | | ferreras-problem-set-1 |
| assembly bias; splashback radius; backsplash galaxies; fuzzy dark matter | *assembly bias* (glossed "een vertekening door de opbouwgeschiedenis"); de *splashback*-straal; de *backsplash*-stelsels; *fuzzy dark matter* (glossed "wazige donkere materie") | main-list "?" rows (assemblagebias, splashbackstraal, backsplashstelsel, vage donkere materie): change request for A | dark-matter-halos |
| smooth accretion; adiabatic contraction; dissipative mass; bottom-up | de gelijkmatige accretie (main-list "?" can go); de adiabatische contractie; dissipatieve massa; van klein naar groot (*bottom-up*) | | dark-matter-halos, core-cusp-problem |
| NFW profile; Osipkov–Merritt model; cored Einasto profile; halo radius; median concentration | het profiel van Navarro, Frenk en White (NFW); het model van Osipkov en Merritt; het Einastoprofiel met een kern; de halostraal; de mediane concentratie | | dark-matter-halos, core-cusp-problem |
| triaxiality; oblate / prolate; axis ratios; log-normal; ellipsoidal collapse; double power law | de triaxialiteit; oblaat / prolaat; de asverhoudingen; lognormaal; de ellipsoïdale ineenstorting; de dubbele machtswet | | dark-matter-halos |
| island universes; nodes; stellar disc; two-body encounters; peak of a distribution | eilandheelallen; knooppunten; de sterrenschijf; ontmoetingen tussen twee deeltjes; het maximum (never "piek", which means cusp here) | | dark-matter-halos |
| half-mass / half-light radius; dwarf spheroidal galaxy; ultra-faint dwarfs; anisotropy-free (estimator) | de halfmassastraal / de halflichtstraal; het sferoïdale dwergstelsel; ultrazwakke dwergstelsels; "die niet van de anisotropie afhangt" / "onafhankelijk van de anisotropie" (never "zonder anisotropie", which means isotropic) | | core-cusp-problem |
| Lane–Emden equation; polytropic equation of state | de vergelijking van Lane en Emden (decision 2); de polytrope toestandsvergelijking | main-list row "de Lane-Emdenvergelijking ?": change request for A | halo-substructure |
| resolution limit; gravitational softening; virial density contrast; minimum halo mass; sampling limits | de resolutiegrens; de gravitationele verzachting; het viriale dichtheidscontrast; de minimale halomassa; de bemonsteringsgrenzen | | halo-substructure |
| dark galaxies / subhalos; colour–magnitude diagrams; closed solution | donkere stelsels / subhalo's; kleur-magnitudediagrammen; een oplossing in gesloten vorm | | halo-substructure |
| missing satellites problem; too big to fail | het probleem van de ontbrekende satellieten; *too big to fail* (glossed letterlijk "te groot om te mislukken"), het "too big to fail"-probleem | | halo-substructure |
| root finder; fixed-point iteration; truncation radius; grid; double power law | de nulpuntzoeker; de vastepuntiteratie; de afkapstraal; het rooster; de dubbele machtswet | | ferreras-problem-set-2 |
| peak of $v_c$; break-up rate; standard prescription; convention; normalisation | het maximum (never "de piek", which is the cusp); "de grens waarbij het uiteenvalt"; het gangbare recept; de afspraak; de normering | | ferreras-problem-set-2 |
| collapse redshift; no shell crossing; Einasto slope / NFW slope; scale radius | de roodverschuiving van de ineenstorting; geen schillen die elkaar kruisen; de Einastohelling / de NFW-helling; de schaalstraal (never "schaallengte" for a halo) | | ferreras-problem-set-2 |
| constraint (an observational test of a model) | de beperking (never "de randvoorwaarde", which is a boundary condition) | review finding | galaxies-in-halos |
| tree code; zoom-in simulation; merger tree; particle–particle (PP); particle–mesh codes (PM); mesh size; comoving box | de boomcode; de zoomsimulatie; de samensmeltingsboom; de deeltje-deeltjemethode; deeltje-roostercodes; de maaswijdte; de meebewegende doos | main-list "?" rows confirmed | simulating-galaxy-formation |
| seed black holes; sink particles; hot-mode accretion; kinetic ("maintenance") mode; thermal (quasar) mode; back-reaction | kiemen van zwarte gaten (seeding: het plaatsen van kiemen); putdeeltjes; de accretie in de hete modus; de kinetische modus, de "onderhoudsmodus"; de thermische modus, de quasarmodus; de terugwerking | | simulating-galaxy-formation |
| quiescent; red sequence / blue cloud; centrals / satellites; mock catalogue; conditional luminosity function; abundance matching | passief; de rode reeks / de blauwe wolk; centrale stelsels / satellietstelsels (satellieten); de nagebootste catalogus; de voorwaardelijke lichtkrachtfunctie; de abundantiekoppeling | | galaxies-in-halos |
| bias; biased tracers; downsizing | *bias* (glossed "vertekening" at first use); tracers met een *bias*; *downsizing* (glossed letterlijk "inkrimping") | | galaxies-in-halos |
| synthetic particle; mean spacing; side (of a cube); close encounters; direct summation; pair forces; opening angle; side particle | het synthetische deeltje; de (gemiddelde) onderlinge afstand; de ribbe; nauwe ontmoetingen; de directe sommatie; de paarkrachten; de openingshoek; het zijdeeltje (its pull: "de aantrekking van een zijdeeltje", never "zijwaartse aantrekking") | | ferreras-problem-set-3 |
| physical distance; puffing up; active nucleus; adiabatic invariants; halo occupation models | de fysische afstand; opblazen; de actieve kern; de adiabatische invarianten; de halobezettingsmodellen | | ferreras-problem-set-3 |
| spectral radiance; Planck's law; Planck distribution; Wien limit / Wien tail; reduced Planck constant; Thomson cross-section | de spectrale radiantie; de stralingswet van Planck; de Planckverdeling; de limiet van Wien / de staart van Wien; de gereduceerde constante van Planck; de Thomsondoorsnede | | ferreras-problem-set-4 |
| neutrino families; adiabatic index; scattering rate; effective number of degrees of freedom; occupation | de neutrinofamilies (where the English says "families"; "neutrinosoorten" where it says "species"); de adiabatische exponent; het aantal verstrooiingen per tijdseenheid; het effectieve aantal vrijheidsgraden; de bezetting | | ferreras-problem-set-4 |
| relic density ($\Omega h^2$); growth equation; growing mode; stalling of growth (Mészáros effect) | de relictdichtheid (kept apart from de relictabundantie for $n/s$); de groeivergelijking; de groeiende mode (ze/haar); het stilvallen van de groei (het Mészároseffect) | | ferreras-problem-set-4 |
| neutrino mass ordering (normal / inverted); dark matter "flavours" (hot, warm, cold); neutrino flavours | een normale / een omgekeerde ordening (never "de normaalordening", the field-theory operator ordering); "soorten" for the kinds of dark matter; "smaken" for neutrino flavours | | dark-matter-particles |
| matter power spectrum; particle–antiparticle excess; decay width; mass states / flavour states | het materievermogensspectrum (main list; "het vermogensspectrum van de materie" in 8.902 running text is the same term); het overschot aan deeltjes ten opzichte van antideeltjes; de vervalsbreedte; de massatoestanden / de smaaktoestanden | | dark-matter-particles |
| gauge group; electroweak force; quantum chromodynamics; weak isospin; coupling constant; particle zoo | de ijkgroep; de elektrozwakke kracht; de quantumchromodynamica (QCD); de zwakke isospin; de koppelingsconstante; de deeltjesdierentuin | | dark-matter-particles, wimps-and-axions |
| Nambu–Goldstone bosons; QCD axion; axion-like particles; vacuum realignment; Primakoff effect; cavity searches | de bosonen van Nambu en Goldstone (decision 2; main-list row `nambu-goldstone-mode` "?": change request for A); het QCD-axion; axionachtige deeltjes (ALP's); de vacuümheroriëntatie; het Primakoffeffect; zoektochten met resonantieholtes | | wimps-and-axions |
| collider; luminosity (of a collider beam); thermal-relic benchmark (a number) | de deeltjesbotser (never "botsingsversneller"); de luminositeit ("de lichtkracht" stays for stars and galaxies); de referentiewaarde voor een thermisch relict | review finding (collider: Account A's 8.033 row) | detecting-dark-matter |
| recoil (energy); centre-of-mass frame; spin-(in)dependent; event rate; threshold energy; sensitivity curves; showers; resonant cavity | de terugslag(energie); het massamiddelpuntsstelsel; spinafhankelijk / spinonafhankelijk; het aantal gebeurtenissen per tijdseenheid; de drempelenergie; de gevoeligheidskrommen; de deeltjeslawines; de resonantieholte | | detecting-dark-matter |
| deep-MOND regime / limit; acceleration scale; dynamical mass-to-light ratio; "fails the Tully–Fisher test"; standard fix | het diepe MOND-regime / de diepe MOND-limiet; de versnellingsschaal; de dynamische massa-lichtverhouding; "zakt voor de Tully-Fishertoets"; de gangbare oplossing | | mond |
| words in `\text{}` inside a Formula | translated, as on earlier pages: `\text{(annihilatie)}`, `\text{(verval)}`, `\text{gaat niet op voor}` | reviewer confirmed (STIJL §3) | detecting-dark-matter, mond |
| coincidence problem; equation-of-state parameter; stiff matter; quintessence field; energy budget; vacuum fluctuations | het toevalsprobleem; de parameter van de toestandsvergelijking; stijve materie; het kwintessensveld; de energiebalans; de vacuümfluctuaties | | quintessence-and-the-dark-sector |
| slow-roll conditions (label) | "Voorwaarden voor slow roll" (decision 21; never "langzaam rollen" in a label; "langzaam rollend veld" in prose is fine) | review finding | quintessence-and-the-dark-sector |
| deflection integral; Einstein metric; angular distance; tensor–vector–scalar version; field gradient; ΛCDM as the standard model | de afbuigingsintegraal; de Einsteinmetriek; de hoekafstand; de tensor-vector-scalarversie; de veldgradiënt; "het gangbare ΛCDM-model" (never "standaardmodel ΛCDM", which clashes with the particle Standaardmodel) | | mond-tests, quintessence-and-the-dark-sector |
| freeze-out temperature; equilibrium density; fractional mass excess; transition regime; acceleration fraction; limiting deflection | de uitvriestemperatuur; de evenwichtsdichtheid; het relatieve massaoverschot (never "massa-exces", the nuclear term); het overgangsgebied; de versnellingsfractie; de grensafbuiging | | ferreras-problem-set-5 |
| annihilation rate; stiffest fluid; w-fluid; dilution; fluid equation; Big Rip; Simpson's rule | de annihilatiesnelheid; de stijfste vloeistof; de w-vloeistof; de verdunning (verdunnen); de vloeistofvergelijking; Big Rip (in English, like Big Crunch); de regel van Simpson | | ferreras-problem-set-5 |

## Additions (Account A, 2026-12-04, 8.08 Chapter 7.5 and Problem Set 8)

| English | Dutch |
|---|---|
| superflow | de superfluïde stroming (never "superstroming") |
| superfluidity; superfluid velocity | de superfluïditeit; de superfluïde snelheid |
| solid-body rotation | de draaiing als een star lichaam ("de rotatie" stays for the curl) |
| vortex; vortices; vortex core | vortex (no bracket); vortices; de vortexkern |
| quantum (quanta) of circulation; circulation | het circulatiequantum (de circulatiequanta); de circulatie |
| winding number; topological defect; line defect | het windingsgetal; het topologische defect; het lijndefect |
| Bose condensate; condensate density | het Bosecondensaat; de condensaatdichtheid |
| Ginzburg–Landau free energy | de Ginzburg-Landauvrije energie (as de Ginzburg-Landautheorie) |
| Mexican hat; U(1) symmetry; gauge symmetry | de Mexicaanse hoed; de U(1)-symmetrie (plain text); de ijksymmetrie |
| lambda peak; roton minimum | de lambdapiek; het rotonminimum |
| Thomas–Fermi approximation | de benadering van Thomas en Fermi (besluit 2) |
| harmonic trap | de harmonische val (hij) |
| interaction strength | de wisselwerkingssterkte |
| root-mean-square radius; peak density | de wortel uit het gemiddelde kwadraat van de straal; de piekdichtheid |
| bulk density (far from a vortex) | de gewone dichtheid ver van de vortex (never "de dichtheid van het inwendige") |
| potential well; Laplacian | de potentiaalput; de laplaciaan (bracket at first use) |

## Additions (Account A, 2026-12-04, 8.08 Chapter VIII)

| English | Dutch |
|---|---|
| Fermi pressure; degeneracy pressure | de Fermidruk; de ontaardingsdruk |
| plane-wave states; step function; step (of the Fermi–Dirac function) | de vlakkegolftoestanden; de stapfunctie; de sprong |
| Boltzmann average energy | een gemiddelde energie met Boltzmanngewichten |
| spin imbalance; spin band | de spinonbalans; de spinband |
| Pauli (spin) susceptibility | de Paulisusceptibiliteit (one form; never "spinsusceptibiliteit van Pauli") |
| bulk modulus; Fermi momentum | de compressiemodulus; de Fermi-impuls |
| forward / reverse bias | de voorspanning in de doorlaatrichting / in de sperrichting (never italic *bias*: decision 21 is the cosmological bias) |
| saturation current; electron–hole pair; charge layer | de verzadigingsstroom; het elektron-gatpaar; de ladingslaag |
| Boltzmann tail; band edge; rectifier | de Boltzmannstaart; de bandrand; de gelijkrichter |
| unit cell; band structure | de eenheidscel; de bandenstructuur |
| de chemische potentiaal (pronoun) | hij, as de grootkanonieke potentiaal |
| dashed curve | gestreept, never "gestippeld" |

## Additions (Account A, 2026-12-04, 8.08 Problem Sets 9 and 10)

| English | Dutch |
|---|---|
| solar mass | de zonsmassa (never "zonnemassa") |
| quadratic equation | de kwadratische vergelijking (never "vierkantsvergelijking") |
| mildly relativistic | matig relativistisch (never "licht relativistisch") |
| trial form / profile / length (a trial profile, not a solution) | de proefvorm / het proefprofiel / de proeflengte |
| Sommerfeld expansion; coherence length | de Sommerfeldontwikkeling; de coherentielengte |
| Fermi wave number | het Fermigolfgetal |
| diode law | de diodeformule |
| built-in voltage; minority carriers | de ingebouwde spanning; de minderheidsladingsdragers |
| spin magnetization; spin-polarized; spinless fermions | de spinmagnetisatie; spingepolariseerd; fermionen zonder spin |
| typing examples in "Zo geef je antwoord" | decimal comma (`0,25`): number boxes read a comma as the decimal mark |
| "keep" (in mistake notes) | "laat … staan", never "aanhouden" |
| Pauli principle | het uitsluitingsprincipe van Pauli (never "het principe van Pauli") |
| reverse current | de stroom in de sperrichting (never "de omgekeerde stroom") |

## Additions (Account A, 2026-12-04, 8.08 Chapter IX and Problem Set 11)

| English | Dutch |
|---|---|
| damping rate (Γ, 1/s) | de dempingsconstante (never "het dempingstempo"; "tempo" stays only for "het uitdijingstempo"; supersedes the 8.03 Problem Set 2 row) |
| Plot curve labels with decimals | decimal comma ("Dt = 0,25"); maths keeps the point |
| cold load (radio receiver) | een (koude) belasting (load) |
| Brownian particle | een deeltje in brownse beweging |
| Johnson–Nyquist noise; Wiener–Khinchin theorem | de ruis van Johnson en Nyquist; de stelling van Wiener en Khinchin |
| voltage / velocity noise; bandwidth; stray capacitance | de spanningsruis / de snelheidsruis; de bandbreedte; de parasitaire capaciteit |
| mean free path; scattering cross-section | de gemiddelde vrije weglengte (ze); de werkzame doorsnede voor verstrooiing |
| effusion flux; heat flux; heat conductivity | de effusieflux; de warmtestroomdichtheid; het warmtegeleidingsvermogen |
| material derivative; hydrodynamic flow; collisionless limit | de materiële afgeleide; de hydrodynamische stroming; de botsingsloze limiet |
| completing the square; envelope; Silk damping | het kwadraat afsplitsen; de omhullende; de Silkdemping |
| kinetic theory (of gases); isotope separation; separation factor | de kinetische gastheorie; de isotopenscheiding; de scheidingsfactor |
| "of the same size" (order of magnitude) | van dezelfde orde (never "even groot") |
| relaxation rate ("at a rate 1/τ") | met de constante 1/τ (never "tempo") |
| Navier–Stokes equation; streamline flow | de vergelijking van Navier en Stokes (main list updated); de laminaire stroming |
| Hall coefficient / voltage / angle / field | de Hallcoëfficiënt / de Hallspanning / de Hallhoek / het Hallveld |
| Seebeck coefficient; thermocouple; magnetoresistance | de Seebeckcoëfficiënt; het thermokoppel; de magnetoweerstand |
| momentum (pronoun) | de impuls: hij/hem |
| "low by a factor x" (an estimate falling short) | x keer te klein |

## Additions (Account A, 2026-12-04, 8.08 Problem Set 12 and supplements)

| English | Dutch |
|---|---|
| Lorenz number; Wiedemann–Franz law | het Lorenzgetal (never "Lorentzgetal"); de wet van Wiedemann en Franz |
| vibration mode (lattice) | de trillingsmode (as 8.044; "eigentrilling" for mechanical normal modes) |
| carry heat | warmte vervoeren ("afvoeren" only for carrying heat away, e.g. heat sinks) |
| Fermi speed; electrical conductivity | de Fermisnelheid; de elektrische geleidbaarheid |
| many-particle / one-particle Hamiltonian | de veeldeeltjeshamiltoniaan / de eendeeltjeshamiltoniaan |
| second-quantized description; annihilation operator | de beschrijving in tweede quantisatie; de annihilatieoperator |
| raising and lowering operators; density operator | de verhogings- en verlagingsoperatoren; de dichtheidsoperator |
| superfluid (noun); brane | de supervloeistof (never "het superfluïdum"); de braan |
| negative temperature; inverse temperature (β) | de negatieve temperatuur (never "een temperatuur onder nul"); de inverse temperatuur |
| ensemble reading / time reading | de ensemblelezing / de tijdlezing |
| solid angle; Sackur–Tetrode entropy | de ruimtehoek; de entropie van Sackur en Tetrode |
| bulk term (cut-off part growing with the system) | de volumeterm |
| soft / sharp cut-off | de zachte / scherpe afsnijding |
| Casimir force / effect | de Casimirkracht / het Casimireffect |
| brane picture; bare energy | het braanbeeld; de kale energie (as de kale massa) |
| density-density interaction | de dichtheid-dichtheidwisselwerking |
| lone boson; definite (number, momentum) | een enkel boson (never "eenzaam"); welbepaald |
| phase rotation | de fasedraaiing (never "faserotatie") |
| smooth crossover (no phase transition) | de geleidelijke overgang (a crossover point stays "het overgangspunt") |
| Nambu–Goldstone theorem / modes; would-be Goldstone modes | de stelling van Nambu en Goldstone / de Nambu-Goldstonemodes; de modes die Goldstonemodes zouden zijn |

## Additions (Account A, 2026-12-04, 8.09 Chapter 1)

| English | Dutch |
|---|---|
| analytical mechanics | de analytische mechanica |
| Lagrangian / Hamiltonian mechanics | de mechanica van Lagrange / de mechanica van Hamilton (both together: "de mechanica van Lagrange en die van Hamilton", not one joint name) |
| principle of stationary action | het principe van de stationaire werking |
| rotating frame | het roterende assenstelsel, short "het roterende stelsel" (not "draaiende") |
| curvilinear / non-inertial coordinates | kromlijnige / niet-inertiële coördinaten |
| half-opening angle; opening angle | de halve tophoek; de openingshoek |
| pendulum bob | het slingergewicht |
| helix; rise per turn | de schroeflijn; de stijging per winding |
| graduate students | studenten op masterniveau |
| machinery (abstract) | het gereedschap |
| cancellation of dots | het wegstrepen van punten |
| cyclic coordinate | de cyclische coördinaat |
| canonical / kinetic momentum | de kanonieke / kinetische impuls |
| homogeneous of degree k; mechanical similarity | homogeen van graad k; de mechanische gelijkvormigheid |
| heading (of a rolling disk) | de koers |
| semi-holonomic; non-holonomic | semiholonoom; niet-holonoom |
| sliding friction | de glijwrijving (as 8.01; never "schuifwrijving") |
| applied forces | de aangrijpende krachten (not "uitwendige": they include forces between particles) |
| drag coefficient 6πηa (kg/s) | de wrijvingsconstante ("weerstandscoëfficiënt" is the dimensionless C_D of 8.01) |
| virtual displacement / work | de virtuele verplaatsing / arbeid |
| integrating factor; differential form | de integrerende factor; de differentiaalvorm |
| terminal speed; time constant; to settle (to a steady speed) | de eindsnelheid; de tijdconstante; zich instellen |
| inflaton field; slow roll | het inflatonveld; *slow roll* in italics |
| spherical / conical pendulum | de sferische / conische slinger |
| sliding support; fixed pivot | het glijdende ophangpunt; het vaste ophangpunt |
| velocity matrix (T_jk) | de snelheidsmatrix |
| to circle steadily | een eenparige cirkelbeweging maken, eenparig rondgaan (never "gestaag": that means gradually) |
| summation convention | de sommatieconventie |
| colatitude; 60° N | de poolhoek; 60° NB ("op 60° NB") |
| spherical angles θ, φ | de hoeken θ en φ van de bolcoördinaten |
| spherical trigonometry; great-circle route | de boldriehoeksmeting; de grootcirkelroute |
| Lagrange multiplier | de multiplicator van Lagrange (hij) |
| generalized force of constraint; constraint surface | de gegeneraliseerde dwangkracht; het dwangoppervlak |
| enlarged Lagrangian; rolling constraint | de uitgebreide lagrangiaan; de rolvoorwaarde |
| hoop; wedge | de hoepel; de wig (haar) |
| right side (of an equation) | het rechterlid |
| rigid body; body axes; body frame | het starre lichaam; de lichaamsassen; het lichaamsvaste assenstelsel |
| Euler angles; Euler turn | de hoeken van Euler; de draaiing van Euler ("Eulerdraaiing" in titles) |
| line of nodes; precession angle; tilt; spin (of a top) | de knopenlijn; de precessiehoek; de kanteling; de eigenrotatie |
| entries (of a matrix); dagger | de elementen; het kruisje |
| quarter-turn; body diagonal | de kwartslag; de lichaamsdiagonaal |
| jerk (third time derivative) | de ruk |
| unstable (rest position) | labiel (as TERMEN equilibrium entry) |
| natural length (of a spring); small swings | de natuurlijke lengte; kleine uitslagen |
| equal and opposite | even groot en tegengesteld (van teken) |
| span (of a rope between pulleys); sag | het deel tussen de katrollen; de doorzakking |
| quadrature (solution by an integral) | een oplossing in de vorm van een integraal |
| parallel-axis theorem | de verschuivingsstelling van Steiner |
| Euler force; Euler term | de Eulerkracht; de Eulerterm |
| Coriolis deflection; swing plane | de coriolisafbuiging; het slingervlak |
| northern / southern hemisphere | het noordelijk / zuidelijk halfrond |
| operator identity; double cross product | de operatoridentiteit; het dubbele uitproduct |
| products of inertia | de deviatiemomenten |
| unbalanced wheel; bearings; tilted dumbbell | het ongebalanceerde wiel; de lagers; de scheve halter |
| characteristic equation; single / double root | de karakteristieke vergelijking; de enkelvoudige / dubbele wortel |
| perpendicular axis rule; surface density | de regel van de loodrechte assen; de oppervlaktedichtheid |
| edge (of a plate / of a cube) | de rand / de ribbe |
| unstable (rotation, motion) | instabiel ("labiel" only for an equilibrium or rest position) |
| intermediate axis; intermediate frame (Euler turns) | de tussenliggende as; het tussenliggende assenstelsel |
| tennis racket theorem | de tennisracketstelling (de stelling van de tussenliggende as) |
| uniform box; long / width / thickness axis | het homogene blok; de lengteas / breedteas / dikteas |
| (no sum) | (geen sommatie), matching "de sommatieconventie" (A, 2026-12-04) |
| precession time; instantaneous axis | de precessietijd; de momentane draaias |
| right circular cone; tip / base; line of contact | de rechte cirkelkegel; de top / het grondvlak; de contactlijn |
| pivots (axle supports); suspension pivot | de draaipunten; het ophangpunt |
| dynamic imbalance; centroid (of a triangle) | de dynamische onbalans; het zwaartepunt |
| Lagrange's equation (with generalized forces) | de vergelijking van Lagrange |
| smaller by a factor θ ≪ 1 | "bevat een extra factor θ" (never "θ keer zo klein": that divides) |

## Additions (Account B, 2026-12-04, 8.962)

8.962 General Relativity (Year V), Lectures 1 to 13 and Problem Sets 1 and 2. Translator and reviewer choices, binding for later 8.962 pages. The 8.902 and Ferreras additions above and Account A's 8.033 rows apply here too. Source references: "(transcript, pagina 5)", "Hughes", "college 3".

| English | Nederlands | Note | Pages |
|---|---|---|---|
| one-form | de één-vorm / de één-vormen where the English spells "one-form"; "1-vorm" only where the English has "1-form" | decision 14 writes "de 1-vorm", but the number check counts the digit (as "viervector" for "four-vector"); for the owner to confirm; confirmed by the owner 2026-12-04 (decision 14 to be updated by Account A) | basis-vectors-metric-four-momentum |
| 4-vector, 4-velocity, 4-momentum, 4-acceleration; 3-momentum | 4-vector, de 4-snelheid, de 4-impuls, de 4-versnelling (digit as in the English, Account A's 8.033 rule); de 3-impuls (three-momentum) | | basis-vectors-metric-four-momentum |
| null / lightlike | lichtachtig (one Dutch word for both; bracket "(null)") | decision 14 | basis-vectors-metric-four-momentum |
| geometric viewpoint; geometric object; spacetime diagram; representation | het meetkundige gezichtspunt; het meetkundig(e) object; het ruimtetijddiagram; de representatie | | spacetime-geometric-viewpoint |
| inertial reference frame (IRF); inertial observer; scaffold; lattice; measuring rods; tick marks | het inertiaalstelsel ("(IRF)" only where the English has it); de inertiaalwaarnemer (never "inertiale waarnemer"); de steiger; het rooster; de (meet)latten; de maatstreepjes | | spacetime-geometric-viewpoint |
| Einstein synchronisation (procedure); bounce (of a light pulse); light-second | de Einsteinsynchronisatie / de synchronisatieprocedure van Einstein; de weerkaatsing, weerkaatsen op (never "terugvering", which is a cosmological bounce); de lichtseconde | | spacetime-geometric-viewpoint |
| displacement vector; quartet; transformation law; Lorentz matrix; Lorentz invariant (noun); scalar (noun) | de verplaatsingsvector (hij); het viertal (never "kwartet"); de transformatiewet; de (inverse) Lorentzmatrix; de Lorentzinvariant; de scalar | | spacetime-geometric-viewpoint |
| upstairs / downstairs index; dummy index; free index; placeholder; Einstein summation convention; barred / unbarred | de bovenindex / de benedenindex ("boven" / "beneden" in prose; the 8.286 page's "onderindex" is the same thing); de dummy-index (main-list "?" settled, as 8.07); de vrije index; de plaatshouder; de sommatieconventie van Einstein; met streep / zonder streep | | spacetime-geometric-viewpoint, basis-vectors-metric-four-momentum |
| dotted equals sign; line up the indices; identity (matrix) | het gelijkteken met een punt erop; "laat de indices kloppen"; de eenheidsmatrix | | basis-vectors-metric-four-momentum |
| invariant interval; metric signature; metric tensor; curvilinear coordinates; Cartesian-like coordinates; normalisation | het invariante interval; de signatuur (van de metriek); de metrische tensor; kromlijnige coördinaten; coördinaten van cartesisch type; de normering | | basis-vectors-metric-four-momentum |
| centre-of-momentum frame; launch frame; tensor of type (0, N); Einstein field equation; gravitational waves | het massamiddelpuntsstelsel (Account A's 8.033 row); het lanceerstelsel; de tensor van type (0, N), de (0, 2)-tensor; de veldvergelijking van Einstein; zwaartekrachtgolven | | both |
| outer product; slot (of a tensor); basis one-form; gradient one-form; dual vector | het tensorproduct (never "uitproduct", which is the cross product; "het uitproduct" stays for the cross product); de gleuf / de gleuven ("de machine met gleuven"; never "de plaats", which is position); de basis-één-vorm; de gradiënt-één-vorm (main-list "?" settled); de duale vector | review finding (outer product: error) | tensors-one-forms-index-gymnastics, volumes-conservation-laws |
| rectilinear coordinates; frame-independent; mapping; level surface / level curve / contour lines; tensor field; curved spacetime; 3-space | de rechtlijnige coördinaten; stelselonafhankelijk; de afbeelding; het niveauoppervlak / de niveaulijn / de hoogtelijnen; het tensorveld; de gekromde ruimtetijd; de 3-ruimte (three-space) | | tensors-one-forms-index-gymnastics |
| boost | *boost* in italics, explained at first use as in 8.033 | | tensors-one-forms-index-gymnastics |
| number density; dust; number-flux 4-vector; charge-current 4-vector / current 4-vector | de aantaldichtheid (as 8.902; "deeltjesdichtheid" only for "particle density"); het stof, het stofdeeltje; de deeltjesstroom-4-vector; de ladingsstroom-4-vector / de stroom-4-vector (as the English words it) | | volumes-conservation-laws |
| face; edge; edge vector; parallelepiped; triple product; oriented area; 3-volume / 4-volume / 4-area | het zijvlak; de ribbe; de ribvector; het parallellepipedum; het gemengd product (as 18.02); de georiënteerde oppervlakte; het 3-volume / het 4-volume / de 4-oppervlakte | | volumes-conservation-laws |
| four-dimensional Gauss theorem; integral conservation law; spacetime divergence; (electromagnetic) field tensor; cyclic sum; comoving volume | de stelling van Gauss in vier dimensies; de behoudswet in integraalvorm; de ruimtetijddivergentie; de (elektromagnetische) veldtensor; de cyclische som; het meebewegend volume | | volumes-conservation-laws |
| stress-energy tensor; rest energy density; energy flux / momentum density / momentum flux / stress; 4-momentum component | de energie-impulstensor; de rustenergiedichtheid; de energiestroom / de impulsdichtheid / de impulsstroom / de spanning (8.902 row); de 4-impulscomponent (four-momentum component) | | stress-energy-tensor |
| divergence-free; Lagrangian density; field theory; lateral stresses; "dry water" | divergentievrij; de lagrangiaandichtheid (main-list "?" settled); de veldentheorie; de zijdelingse spanningen; "droog water" | | stress-energy-tensor |
| torque; moment of inertia; binary; Dirac delta; Faraday tensor; Maxwell stress tensor; parallel-plate capacitor; tension (a stress) | het krachtmoment; het traagheidsmoment; het dubbelsysteem; de deltafunctie van Dirac; de Faradaytensor; de spanningstensor van Maxwell; de plaatcondensator; de trekspanning (never "spankracht", which is a force) | | stress-energy-tensor |
| plane polar coordinates; angular basis vector; fluid equation; Friedmann acceleration equation; coordinate transformation | vlakke poolcoördinaten; de hoekbasisvector; de vloeistofvergelijking; de versnellingsvergelijking van Friedmann; de coördinatentransformatie (one form) | | stress-energy-tensor |
| 4-vector, scalar | no English bracket (same word in Dutch) | review finding | stress-energy-tensor |
| dot product / scalar product | het inproduct where the English says "dot product"; het scalair product where it says "scalar product" (same operation; follow the English word) | | covariant-derivative-christoffel-metric |
| coordinate differentials; tensor equation; global / local inertial frame; sanity check; hand-waving; perpetual motion machine | de coördinaatdifferentialen; de tensorvergelijking (ze/haar); het globale / het lokale inertiaalstelsel; de plausibiliteitscontrole; "niet streng (hand-waving)"; het perpetuum mobile | | covariant-derivative-christoffel-metric |
| Pound–Rebka experiment; Leibniz rule; Christoffel symbol; covariant derivative; parallel transport; gravitational redshift | het experiment van Pound en Rebka; de regel van Leibniz; het Christoffelsymbool (het/zijn); de covariante afgeleide; het parallel transport; de gravitationele roodverschuiving | | covariant-derivative-christoffel-metric |
| tangent space; tangent plane; tangent vectors | de raakruimte (mv. raakruimten); het raakvlak; de raakvectoren | | equivalence-principle-local-lorentz-frames |
| Riemann curvature tensor; curvature tensor; Riemann curvature; Riemann tensor | de Riemannkrommingstensor; de krommingstensor; de Riemannkromming; de Riemanntensor (follow the English word) | | equivalence-principle-local-lorentz-frames |
| curvature scale; Lorentz group; Lie transport | de krommingsschaal; de Lorentzgroep; het Lietransport (no hyphen, decision 1; "via Lietransport overgebracht", never "Lie-getransporteerd") | | equivalence-principle-local-lorentz-frames |
| parallel axiom; uniform acceleration; uniform gravity; geostationary orbit | het parallellenaxioma (the main list's parallellenpostulaat where the English says "postulate"); de eenparige versnelling; homogene zwaartekracht; de geostationaire baan | | equivalence-principle-local-lorentz-frames |
| constraints; degrees of freedom / freedoms; gravitational energy; patchwork | de voorwaarden; de vrijheidsgraden / de vrijheden; de gravitatie-energie; de lappendeken (no bracket) | | equivalence-principle-local-lorentz-frames |
| no single frame; reduce to (laws of physics) | "niet één stelsel voor alles" (never "geen enkel stelsel"); "overgaan in" (never "teruggaan tot") | review error | equivalence-principle-local-lorentz-frames |
| boost | *boost* in italics in the body, explained at first use (as 8.033); plain in quiz and flashcards | | equivalence-principle-local-lorentz-frames |
| weight (of a tensor density); Jacobian; mixed tensor; symmetrised covariant derivative | het gewicht (weight; not decision 24's force), bracket straight after "gewicht"; de jacobiaan; de gemengde tensor; de gesymmetriseerde covariante afgeleide | | parallel-transport-lie-derivative-killing |
| counting argument; adapted coordinates; flow velocity; fluid dynamics; script L; constant of the motion | de telredenering; aangepaste coördinaten; de stroomsnelheid; de stromingsleer; een schrijfletter L (no bracket); de bewegingsconstante | | parallel-transport-lie-derivative-killing |
| sphere / ball; unit speed; converse; generates (a field that generates rotations) | de bol for both (context decides); eenheidssnelheid; de omkering; voortbrengen | | parallel-transport-lie-derivative-killing |
| (a parameter) runs evenly along (a curve); the offending term | "loopt gelijkmatig langs de kromme op" (never "telt af"); "de storende term" | review finding | parallel-transport-lie-derivative-killing |
| party trick; Jacobian determinant; connection terms; promoted (partial to covariant; local to global law) | het feesttrucje; de jacobiaandeterminant / de jacobiaan; de connectietermen; opgewaardeerd | | geodesic-equation-tensor-densities |
| almost tensors; both sides (of an equation); Levi-Civita tensor; covariant four-volume element; contracted Christoffel symbol | bijna-tensoren; beide leden; de Levi-Civitatensor; het covariante viervolume-element; het gecontraheerde Christoffelsymbool | | geodesic-equation-tensor-densities |
| inverse-square field; leading description; reparameterisation; (affine parameters) tick uniformly; extremal aging | het omgekeerd kwadratische veld (no hyphen, no bracket); de beschrijving in eerste benadering; de herparametrisering; lopen gelijkmatig op; de extremale veroudering | | geodesic-equation-tensor-densities |
| null paths; massive particle; qibla; advanced books | lichtachtige paden; een deeltje met massa; "de richting naar Mekka (de qibla)"; boeken op een hoger niveau | | geodesic-equation-tensor-densities |
| (transport) depends on the path because of curvature | "hangt van het pad af, vanwege de kromming" (never "vanwege de kromming van het pad") | review error | geodesic-equation-tensor-densities |
| clarification sheet; "with c restored"; "the dots are matrix products"; Lorentz boost | het verduidelijkingsblad; "met $c$ weer ingevoerd"; "De puntjes in de formule staan voor matrixproducten"; de Lorentz-*boost* (Lorentz boost) at first use, then plain boost(s) | | 8-962-problem-set-1 |
| timelike unit 4-vector; number-flux vector; corners (of a matrix); off-diagonal entries; sense of rotation | tijdachtige eenheids-4-vector; de deeltjesstroomvector; de hoekelementen; de elementen buiten de diagonaal; de draaizin | | 8-962-problem-set-1 |
| cutoff; GZK cutoff; threshold condition; blob; showers; recoil; half-angle formulas; cross product | de afsnijding; "de afsnijding van Greisen, Zatsepin en Kuzmin (de GZK-afsnijding)"; de drempelvoorwaarde; de klont; de deeltjeslawines; de terugslag; de halvehoekformules; het uitproduct (cross product only; outer product stays het tensorproduct) | | 8-962-problem-set-1 |
| keep (components); before the collision; the same argument; for any two vectors | behouden; "vóór de botsing" (accent, never "voor"); "Dezelfde redenering"; "voor willekeurige vectoren" | review finding | 8-962-problem-set-1 |
| degrees (Answer unit) | unit="graden", as on the Dutch 8.03, 8.033 and 8.04 sets | | 8-962-problem-set-1 |
| conserved momenta; momentum form; time–time term; smaller by factors of v/c; coordinate time; weak-field limit | behouden impulsen; de impulsvorm; de tijd-tijdterm; "met factoren $v/c$ onderdrukt"; de coördinatentijd (the 2026-12-01 row; never "coördinaattijd"); de limiet van een zwak veld | | conserved-momenta-riemann-tensor |
| angle excess; geodesic triangle; Gauss–Bonnet theorem; turning angle; coordinate parallelogram; non-tensorial; nonlinearity | het hoekoverschot; de geodetische driehoek; de stelling van Gauss en Bonnet; de draaihoek; het coördinatenparallellogram; niet-tensorieel; de niet-lineariteit | | conserved-momenta-riemann-tensor |
| review article; future PhD supervisor; first edition; pedant; bulge; precession of the equinoxes | het overzichtsartikel; zijn latere promotor; de eerste druk; de muggenzifter; de uitstulping; de precessie van de equinoxen | | conserved-momenta-riemann-tensor |
| radius of curvature; spatial sections; Robertson–Walker universe; three-sphere | de kromtestraal; de ruimtelijke doorsneden; "een heelal met de metriek van Robertson en Walker"; de driesfeer where the English spells "three" (3-sfeer where it has the digit) | | conserved-momenta-riemann-tensor |
| survives the limit; world line; contractions | "blijft … geldig in de limiet" (never "overleeft"); de wereldlijn (world line) and de contractie (contraction) keep their first-use brackets on every page | review finding | conserved-momenta-riemann-tensor |
| matter current; rest-mass density; continuous substance; fourth-moment identity; current 4-vector | de materiestroom; de rustmassadichtheid; een continu medium; de identiteit voor het vierde moment; de stroom-4-vector | | 8-962-problem-set-2 |
| gauge; gauge transformation; gauge condition; gauge function; retarded potential | de ijk; de ijktransformatie; de ijkvoorwaarde; de ijkfunctie; de vertraagde potentiaal | | 8-962-problem-set-2 |
| coordinate-stationary observer (CSO); initial inertial frame; surface of simultaneity; rigid rod | de coördinaatstationaire waarnemer (CSO's); het begininertiaalstelsel; het gelijktijdigheidsoppervlak; de starre staaf | | 8-962-problem-set-2 |
| carries over; the other way round; smaller by a factor of order; fixed by | "neem je ongewijzigd over"; "zijn verwisseld"; "zijn kleiner …, met een factor van de orde" (never drop "kleiner"); "wordt bepaald door" (never "ligt vast door") | review finding | 8-962-problem-set-2 |
| geodesic deviation; geodesic deviation equation; geodesic displacement vector | de geodetische deviatie (settles the main-list "?" row); de vergelijking van de geodetische deviatie; de geodetische verplaatsingsvector | | riemann-symmetries-geodesic-deviation |
| trace; traceless; trace parts; curvature scalar; Ricci curvature; index pair; reverse holonomy | het spoor; spoorloos; de spoordelen; de krommingsscalar; de Riccikromming; het indexpaar; de omgekeerde holonomie | | riemann-symmetries-geodesic-deviation |
| tidal rate; tidal stresses; gravitational-wave detector; test masses; extended body; conformal transformations | de getijdensterkte; de getijdenspanningen; de zwaartekrachtgolfdetector; de testmassa's; een uitgebreid lichaam; conforme transformaties | | riemann-symmetries-geodesic-deviation |
| caught (an index error); moved teaching online; the one (curvature component) | "zag een indexfout"; "overstapte op online onderwijs"; "de enige" (never "de ene") | review finding | riemann-symmetries-geodesic-deviation |
| trace-reversed; trace-reverse (verb) | "met omgekeerd spoor" (settles the main-list "?" row; never "spoor-omgekeerd"); "het spoor omkeren" | | einstein-field-equation |
| action principle; Einstein–Hilbert action; minimal coupling (principle); Laplace operator | het werkingsprincipe; de werking van Einstein en Hilbert (decision 2 form); (het principe van) minimale koppeling; de laplaciaan (Laplace operator) | | einstein-field-equation |
| inertial coordinates; coordinate-invariant; tensorial; tensor law; acceleration operator; tidal effect | inertiaalcoördinaten; coördinaatinvariant; tensorieel; de tensorwet; de versnellingsoperator; het getijdeneffect / de getijdenwerking van de zwaartekracht | | einstein-field-equation |
| stress-energy (as a noun); conversion factors; metric signature; derivative index | "energie en impuls" (never "energie-impuls" alone; "energie-impulstensor" for the tensor); omrekeningsfactoren; de signatuur van de metriek; de afgeleide-index | | einstein-field-equation |
| a divergence-free stress-energy tensor; the situations that shaped Newton's theory | "een energie-impulstensor met divergentie nul" (never "… die nul is" after the tensor); "waarop de theorie van Newton is gebouwd" | review error / finding | einstein-field-equation |
| Lagrangian; Lagrange density; scalar density; proper volume (element); field configuration; boundary term | de lagrangiaan (hij); de lagrangiaandichtheid; de scalaire dichtheid; het eigenvolume(-element); de veldconfiguratie; de randterm | | einstein-hilbert-action |
| Euler–Lagrange equations; massive Klein–Gordon equation; wave operator; variational principle; vacuum Einstein equation | de vergelijkingen van Euler en Lagrange; de vergelijking van Klein en Gordon met massa; de golfoperator; het variatieprincipe; de vacuümvergelijking van Einstein | | einstein-hilbert-action |
| metric compatible; torsion-free; Christoffel connection; Palatini variation; extrinsic curvature; slice; Gibbons–Hawking–York term | metriekcompatibel (settles the main-list "?" row); torsievrij; de Christoffelconnectie; de Palatinivariatie; de extrinsieke kromming; de doorsnede; de term van Gibbons, Hawking en York | | einstein-hilbert-action |
| modified gravity; scalar-tensor theories; quantum gravity; Planck length / curvature; effective theory; numerical relativity | gewijzigde zwaartekracht (as Ferreras; never "gemodificeerde"); scalair-tensortheorieën; de quantumzwaartekracht; de Plancklengte / Planckkromming; de effectieve theorie; de numerieke relativiteit | | einstein-hilbert-action |
| (a frame) cannot remove the curvature; collaborators; tension; knob; glib | "zo'n stelsel kan de kromming niet wegwerken" (review error: the order was reversed); coauteurs; de trekspanning; de instelknop; "te gemakkelijk" | review error / finding | einstein-hilbert-action |

## Additions (Account A, 2026-12-05, 8.09 Sections 3.1 and 3.2)

| English | Dutch | Note |
|---|---|---|
| normal mode frequency | de eigenfrequentie | as on the Dutch 8.03 pages |
| mode shape | de trillingsvorm | see the 8.03 row "de vorm (van de eigentrilling)" |
| kinetic matrix / potential matrix | de kinetische matrix / de potentiaalmatrix | T and V of small oscillations; not Chapter 1's "snelheidsmatrix" |
| mode vector / mode matrix | de modevector / de modematrix | |
| generalised eigenvalue problem | het gegeneraliseerde eigenwaardeprobleem | |
| weight (of an inner product) | het gewicht | maths, not decision 24's force |
| orthogonality relation | de orthogonaliteitsrelatie | |
| normalised / normalisation | genormeerd / de normering | |
| displacement (about a minimum) | de uitwijking | as on 8.03 and 8.08 |
| unit matrix | de eenheidsmatrix | bracket "(unit matrix)" where the English says so; 18.06 has "identity matrix" |
| symmetric / antisymmetric stretch | de symmetrische / antisymmetrische strektrilling | as on Dutch 8.06 Set 5 |
| bending mode / bending stiffness | de buigtrilling / de buigstijfheid | |
| bond length / bond angle | de bindingslengte / de bindingshoek | |
| reflection symmetry | de spiegelsymmetrie | |
| quartic term | de vierdemachtsterm | as for Ginzburg-Landau |
| slip (in the notes) | de verschrijving | not "vergissing" |
| in step (oscillations) | in fase | never "in de pas" (8.03 row) |

## Additions (Account A, 2026-12-05, 8.09 Sections 4.1 and 4.2 and Problem Set 4)

| English | Dutch | Note |
|---|---|---|
| extended / restricted canonical (transformation) | uitgebreid kanoniek / beperkt kanoniek | |
| identity transformation | de identieke transformatie | |
| total time derivative | de totale tijdafgeleide | |
| canonical quantization | de kanonieke quantisatie | |
| fundamental Poisson brackets | de fundamentele Poissonhaakjes | |
| Jacobi identity | de identiteit van Jacobi | already on many Dutch pages |
| Jacobian determinant | de jacobiaandeterminant | |
| subscript (variable label of a bracket) | de onderindex | benedenindex stays for tensor indices |
| canonical invariants | kanonieke invarianten | |
| if and only if | dan en slechts dan als | |
| at the steady rate ω | met de constante hoeksnelheid ω (or "met de constante snelheid ω" when ω is not an angular velocity) | a rate, so not "eenparig"; never "tempo" (owner decision 2026-12-05) |
| steady precession | de eenparige precessie | |
| heavy symmetric top | de zware symmetrische tol | |
| tip (of a top) | de punt | |
| leading term (of a polynomial) | de hoogstegraadsterm | "de hoofdterm" is the dominant term of an expansion |
| simple pendulum | de mathematische slinger | as in TERMEN and 8.09 Set 1, never "enkelvoudige slinger" |
| pattern matrix | de patroonmatrix | |
| joint (double pendulum) | het scharnier | |
| bounce / swing / rock (modes) | op en neer veren / zwaaien / wippen (de wipbeweging) | |
| T̂ as weight (orthogonality) | met T̂ als gewichtsmatrix | avoids "gewicht" = weight (decision 24) |

## Additions (Account A, 2026-12-05, 8.09 Sections 2.5, 4.3 and 4.4)

| English | Dutch | Note |
|---|---|---|
| wavy precession / loops / cusps | de golvende precessie / de lussen / de spitsen | |
| prolate / oblate | langgerekt / afgeplat | |
| instantaneous rotation axis | de momentane draaias | |
| nodding (nutation) | het knikken | |
| rate of turning (φ̇, ψ̇, Ω) | de hoeksnelheid, "met een constante hoeksnelheid" | never a bare "snelheid"; never "tempo" (owner decision 2026-12-05) |
| wobble | de schommelbeweging | as on euler-equations-rigid-body |
| observable | de observabele | the main-list row, never "waarneembare grootheid" |
| explicit time dependence | de expliciete tijdafhankelijkheid | |
| H-J equation | de HJ-vergelijking, after "(kort: de HJ-vergelijking)" | |
| complete solution (H-J) | de volledige oplossing | |
| leading term (WKB) | de hoofdterm | |
| test case | het proefgeval | |
| branch | de tak | |
| "in its own right" | zelfstandig | not "op zichzelf" |

## Additions (Account A, 2026-12-05, 8.09 Problem Set 5)

| English | Dutch | Note |
|---|---|---|
| Laplace-Runge-Lenz vector | de Laplace-Runge-Lenzvector | |
| range (of a projectile) | de worpafstand | "dracht" stays for the range of a potential |
| launch point / launch height | het lanceerpunt / de lanceerhoogte | |
| commutation rule / relation | de commutatierelatie | |
| warm-up | de opwarmoefening ("als opwarmoefening") | existing row |
| partial fractions | breuksplitsing | |
| a common slip (by a student) | een veelgemaakte fout | "verschrijving" is for slips in the notes |

## Additions (Account A, 2026-12-05, 8.09 Sections 4.5 and 4.6)

| English | Dutch | Note |
|---|---|---|
| two-body problem (classical) | het tweelichamenprobleem | "tweedeeltjesprobleem" is the quantum wording |
| perigee / apogee | het perigeum / het apogeum | |
| conic section | de kegelsnede | |
| inverse-square force | de omgekeerd kwadratische kracht / de kracht die omgekeerd evenredig is met het kwadraat van de afstand | never "de potentiaal met het omgekeerde kwadraat" |
| libration / to librate | de libratie / libreren | |
| action-angle constants | de werking-hoekconstanten | |
| drift (of orbital constants) | langzaam verschuiven | never "verlopen" |
| period (general periodic motion) | de periode | "trillingstijd" only for a pure oscillation |
| pure number | een zuiver getal | not "onbenoemd getal" |
| dashed (curve) | gestreept | never "gestippeld" (that is dotted) |

## Additions (Account A, 2026-12-05, 8.09 Section 5.1 and Problem Set 6)

| English | Dutch | Note |
|---|---|---|
| polar action (J_θ) | de werking van de poolhoek | as on the Kepler page; not "polaire werking" |
| additive constant | de additieve constante | not "optelconstante" |
| signed distance | een afstand met teken | |
| cyclotron frequency | de cyclotronfrequentie | |
| rosette (orbit) | de rozet | |
| key observation | het belangrijkste inzicht | |
| variation of constants | variatie van constanten | existing row |
| partial sums | de partiële sommen | |
| celestial mechanics | de hemelmechanica | |
| period τ = dJ/dE (non-harmonic) | de periode | "trillingstijd" only for a harmonic oscillation |

### Additions (Account A, 2026-12-05, 8.09 Sections 5.2 and 5.3)

| English | Dutch | Note |
|---|---|---|
| periodic / secular perturbation | de periodieke / seculiere storing | also "verandering", "effect" |
| quartic correction | de vierdemachtscorrectie | never "kwartisch" |
| net increment (signed) | de netto verandering | not "toename" when it may be a decrease |
| to precess | precesseren | never "precederen" |
| precession rate | de precessiesnelheid | not "precessietempo" |
| centrifugal term | de centrifugaalterm | |
| massive particle | een deeltje met massa | "massief" means solid |
| aside, digression (a short section) | de uitweiding | "de kanttekening" is a caveat |

### Additions (Account A, 2026-12-05, 8.09 Sections 6.1 and 6.2)

| English | Dutch | Note |
|---|---|---|
| fluid (in general) | het fluïdum | "vloeistof" for liquids; the main-list rows "het vloeistofelement" and "de ideale vloeistof" stay |
| Lagrangian / Eulerian (description) | lagrangiaans / euleriaans | lower case |
| strain | de rek | |
| local rotation (of a fluid element) | de plaatselijke draaiing | "de rotatie" is kept for curl |
| surface terms | de randtermen | |
| convective time derivative | de convectieve tijdafgeleide | |
| momentum flux tensor | de impulsstroomtensor | |
| pressure force | de drukkracht | |
| fractional rate of volume growth | de relatieve volumetoename per tijdseenheid; uitzetten | never "opzwellen" |
| physical distance | de fysische afstand | not "fysieke" |
| Jeans instability | de Jeansinstabiliteit | |

### Additions (Account A, 2026-12-05, 8.09 Section 6.3 and Problem Set 7)

| English | Dutch | Note |
|---|---|---|
| flux tensor (of a conservation law) | de fluxtensor | the English pages say "flux tensor"; the 6.1/6.2 row "impulsstroomtensor" is not used on the pages |
| angular momentum flux tensor | de fluxtensor van het impulsmoment | |
| source term | de bronterm | |
| path line | de baanlijn | |
| hydrostatics | de hydrostatica | |
| siphon | de hevel | |
| exit speed (of a siphon or tube) | de uitstroomsnelheid | owner decision 2026-12-05: allowed for any exit speed of a fluid, besides the rocket's exhaust speed; never for a rate of outflow (volume per time: "de volumestroom") |
| volume flux | de volumestroom | |
| angular momentum density | de impulsmomentdichtheid | |
| torque density | de krachtmomentdichtheid | |
| wind tunnel | de windtunnel | |
| very nearly incompressible | vrijwel onsamendrukbaar | |

### Additions (Account A, 2026-12-05, 8.09 Sections 6.4 to 6.6)

| English | Dutch | Note |
|---|---|---|
| rigid rotation (on a page that also has curl) | de starre draaiing | "de rotatie" is then kept for curl; elsewhere "de starre rotatie" stays |
| velocity potential | de snelheidspotentiaal | |
| d'Alembert's paradox | de paradox van d'Alembert | |
| disturbance (flow, sound) | de verstoring | |
| Mach cone | de Machkegel | |
| shock cone | de schokkegel | |
| half-angle of a cone | de halve tophoek | |
| shear rate | de afschuifsnelheid | |
| traceless / trace | spoorloos / het spoor | as in Dutch 8.07 |
| internal friction | de inwendige wrijving | |
| entropy production | de entropieproductie | |
| photon-baryon fluid | de vloeistof van fotonen en baryonen | as on the Dutch 8.902 pages |
| wake(s) | het zog | |
| random walk | de toevalsbeweging | |

### Additions (Account A, 2026-12-05, 8.09 Sections 6.7 and 6.8 and Problem Set 8)

| English | Dutch | Note |
|---|---|---|
| Poiseuille profile | het Poiseuilleprofiel | |
| parabolic profile | het paraboolvormige profiel | |
| scale model | het schaalmodel | |
| similarity (of flows) | de gelijkvormigheid | |
| Stokes' drag / formula | de weerstandskracht van Stokes / de formule van Stokes | |
| Stokes flow | de Stokesstroming | |
| Stokes regime | het Stokesgebied | |
| vortex shedding | het loslaten van vortices | |
| stream function | de stroomfunctie | |
| vector Laplacian | de vectorlaplaciaan | |
| buoyancy | de opwaartse kracht | |
| spin rate / spin ratio | de draaisnelheid / de spinverhouding | |
| Strouhal number | het getal van Strouhal | as "het getal van Reynolds" |
| downstream | stroomafwaarts | not "de buis af" |
| golf drive | de afslag bij golf | "golfslag" is the beating of waves |

### Additions (Account A, 2026-12-05, 8.09 Sections 7.1 to 7.3)

| English | Dutch | Note |
|---|---|---|
| unstable fixed point / branch | labiel | the fixed compounds "instabiele knoop", "instabiele spiraal", "instabiele variëteit" stay |
| half-stable | halfstabiel | |
| degenerate node | de ontaarde knoop | |
| star (fixed point) | de ster | |
| centre (fixed point) | het centrum | |
| phase portrait | het fasebeeld | as Dutch 18.03 |
| trace–determinant diagram | het spoor-determinantdiagram | |
| normal form | de normaalvorm | |
| Jacobian matrix | de Jacobimatrix | |
| growth rate | de groeisnelheid | as Dutch 18.03 |
| phase lag | de faseachterstand | |
| transient | het inschakelverschijnsel | as Dutch 8.03 |
| topological mixing | de topologische menging | |
| damped driven pendulum | de gedempte, aangedreven slinger | |
| bead on a spinning hoop | de kraal op een ronddraaiende hoepel | |
| predator–prey | roofdier en prooi | |
| forecast horizon | de voorspellingshorizon | |
| \text{} in a subscript or limit of Formula tex | stays English | content:check fails otherwise |

### Additions (Account A, 2026-12-05, 8.09 Sections 7.4 and 7.5 and Problem Set 10)

| English | Dutch | Note |
|---|---|---|
| unstable node / spiral | de instabiele knoop / spiraal | fixed compounds; never "labiele knoop/spiraal" |
| unstable direction (at a saddle) | de instabiele richting | as "instabiele variëteit" |
| trapping region | het vanggebied | |
| multiplier (of a map) | de vermenigvuldigingsfactor | |
| flip / period-doubling bifurcation | de flipbifurcatie / de periodeverdubbelingsbifurcatie | |
| Poincaré map | de Poincaréafbeelding | |
| periodic window | het periodieke venster | |
| n-cycle | de 2-cyclus, 3-cyclus | no English bracket (parity counts the digit) |
| stretching and folding | uitrekken en vouwen | |
| difference equation | de differentievergelijking | |
| Jacobi integral | de integraal van Jacobi | |
| quasi-periodic | quasi-periodiek | |
| control parameter | de regelparameter | |
| run (of a computation) | de berekening | not English "run" |
| Lyapunov exponent | de Lyapunovexponent (hij) | |
## Additions (Account B, 2026-12-05, 8.962 Problem Sets 3 to 5)

8.962 Problem Sets 3 to 5. Translator and reviewer choices, binding for later 8.962 pages, together with "Additions (Account B, 2026-12-04, 8.962)" above.

| English | Nederlands | Note | Pages |
|---|---|---|---|
| wedge product; Hodge dual; box (□, where the English says "box") | het wigproduct (never "uitproduct", which is the cross product); de Hodge-duale; de box ("de d'alembertiaan" only where the English says "d'Alembertian") | | 8-962-problem-set-3 |
| unit sphere (the surface) | het boloppervlak met straal één (never "eenheidsbol", which is the solid ball) | review finding | 8-962-problem-set-3 |
| rotation (the motion) on a page that also uses curl | de draaiing, de draaiingsmatrix; "de rotatie" only for curl there; rigid rotation = de starre draaiing | review finding | 8-962-problem-set-3 |
| light travel time; arrival time; flash; null line | de reistijd van het licht (never "looptijd"); de aankomsttijd; de lichtflits; de lichtachtige lijn | review finding | 8-962-problem-set-3 |
| Rindler horizon; causally disconnected; isotropic stress; even permutation | de Rindlerhorizon; causaal losgekoppeld; de isotrope spanning; de even permutatie | | 8-962-problem-set-3 |
| (a field) grows by a factor γ | "wordt een factor γ groter" (never "groeit met γ", which reads as an amount) | review finding | 8-962-problem-set-3 |
| Rindler spacetime; Rindler metric; Rindler coordinates | de Rindlerruimtetijd; de Rindlermetriek; Rindlercoördinaten (decision 1) | | 8-962-problem-set-4 |
| relativistic Euler equation; fluid element; pressure gradient; density profile; equation of equilibrium; scale height; power law | de relativistische vergelijking van Euler; het vloeistofelement; de drukgradiënt; het dichtheidsprofiel; de evenwichtsvergelijking; de schaalhoogte; de machtswet | | 8-962-problem-set-4 |
| stiff / stiffer (fluid, equation of state) | stijf / stijver ("een stijvere vloeistof"; never "stug") | review finding | 8-962-problem-set-4 |
| hint sheet; pure number; mean molecular weight; atomic mass constant; sign convention | het hintblad; een onbenoemd getal; het gemiddelde molecuulgewicht; de atomaire massaconstante; de tekenafspraak | | 8-962-problem-set-4 |
| Killing vector field; time translation; force law; angular rates; inertia term | het Killingvectorveld; de tijdtranslatie; de krachtwet; hoeksnelheden; de traagheidsterm | | 8-962-problem-set-4 |
| "the comparison" (as a step title) | "Het vergelijken" (avoids "de vergelijking", the equation) | | 8-962-problem-set-4 |
| (the equation of motion) stays the same | "blijft ongewijzigd" (never "blijft behouden" on a page about conservation) | review finding | 8-962-problem-set-4 |
| "(transcript of Lecture N, p. M)" on a set that cites several lectures | "(transcript van college N, pagina M)" | | 8-962-problem-set-4 |
| space garbage; bag of garbage; space shuttle; orbital frequency | het ruimteafval; de zak afval; de spaceshuttle / de shuttle; de baanfrequentie | | 8-962-problem-set-5 |
| tide; tidal equations; stretching/squeezing rate (tidal) | de getijdenwerking (never "het getij" for the effect); de getijdenvergelijkingen; de sterkte (van de uitrekking), as "de getijdensterkte" | | 8-962-problem-set-5 |
| sideways kick; kicks; bending angle; bending of light; eclipse | de zijwaartse duw; de duwtjes; de afbuigingshoek; de afbuiging van licht; de zonsverduistering | | 8-962-problem-set-5 |
| cap; loop; turning angle; three-term symmetry; simply connected | de bolkap; de lus; de draaihoek; de symmetrie met drie termen; enkelvoudig samenhangend | | 8-962-problem-set-5 |
| sense (of rotation or of a loop) | de draairichting (every use, as the 2026-12-04 decision; never "zin" or "draaizin") | review finding | 8-962-problem-set-5 |
| rotation on a page without curl | "de rotatie" is fine; "de draaiing" only where the page also uses curl, or for "turn" | | 8-962-problem-set-5 |
| wedge (geometry); proper acceleration; uniformly accelerated observers; connection coefficients | de wig; de eigenversnelling; eenparig versnelde waarnemers; de connectiecoëfficiënten ("De connectiecoëfficiënten, ofwel Christoffelsymbolen (Christoffel symbols)") | | 8-962-problem-set-5 |
| only (two kinds, a few terms) | "slechts" (never "maar" where it can read as "but") | review finding | 8-962-problem-set-5 |
| tedious | omslachtig (never "langdradig", which is long-winded) | review finding (twice) | linearized-gravity-static-limit |
| metric perturbation; trace-reversed perturbation; nearly Lorentz coordinates; nearly flat | de storing (van de metriek); de storing met omgekeerd spoor; de bijna-Lorentzcoördinaten; bijna vlak | | linearized-gravity-static-limit |
| pure gauge; gauge generators; infinitesimal coordinate shift; Lorenz gauge (Hughes: "Lorentz gauge") | zuiver ijk / een zuivere ijk; de ijkgeneratoren; de infinitesimale coördinatenverschuiving; de Lorenzijk (de Lorentzijk where Hughes says it) | | linearized-gravity-static-limit |
| weak-field metric; retarded Green's function; grazing ray; gravito-electric / gravitomagnetic | de metriek van een zwak veld; de vertraagde Greenfunctie; een scherende lichtstraal; gravito-elektrisch / gravitomagnetisch | | linearized-gravity-static-limit |
| spherical-like coordinates; (a geodesic) feels | coördinaten van het type bolcoördinaten; "voelt" (never "merkt") | review finding | linearized-gravity-static-limit |
| radiative / non-radiative; retarded (radiative) Green's function | stralend / niet-stralend (hyphen only before a noun); de vertraagde (stralende) Greenfunctie | | linearized-gravity-dynamic-sources |
| (the delta function) collapses the integral; integrating against | "maakt de integraal triviaal" (never "valt weg", which says it is zero); "met … vermenigvuldigen en integreren" | review error | linearized-gravity-dynamic-sources |
| blip; source point; field point; scalar-vector-tensor split; transverse-traceless | de piek ("één enkele piek"); het bronpunt; het veldpunt; de opsplitsing in scalars, vectoren en tensoren; transversaal-spoorloos | | linearized-gravity-dynamic-sources |
| anisotropic stress; isotropic pressure; gauge-dependent; trace condition; divergence condition; conservation of pain | de anisotrope spanning; de isotrope druk; ijkafhankelijk; de spoorvoorwaarde; de divergentievoorwaarde; behoud van pijn | | linearized-gravity-dynamic-sources |
| evaluated at (a time) | "geëvalueerd bij $t - r/c$" (STIJL §4, never "op") | review finding | linearized-gravity-dynamic-sources |
| constraint(s), constraint equation (initial-value sense); evolution equation; starting data | de nevenvoorwaarde(n) (never "dwangvoorwaarde" here); de evolutievergelijking; de begingegevens | | 8-962-problem-set-6 |
| tetrad; conformally flat; conformal transformation; geometrized units; four-force | de tetrade; conform vlak; de conforme transformatie; geometrische eenheden (decided 2026-12-05, see the decisions row below); de 4-kracht | | 8-962-problem-set-6 |
| coordinate velocity; inverse area; boundary term; three sets of basis vectors | de coördinaatsnelheid; één gedeeld door een oppervlakte; de randterm; "drie keuzes van basisvectoren" (never "stelsels", which are reference frames) | review finding | 8-962-problem-set-6 |
| Gaussian units (8.962) | Gausseenheden, as the main list, Account A's 8.033 row and the Dutch 8.962 pages (decided 2026-12-05; B's 8.05, 8.06 and 8.902 pages changed to match) | | 8-962-problem-set-6 |
| "No" answering a negative question ("Do they then do nothing? No: …") | "Jawel: …" (never "Nee", which agrees with the negative question) | review error | gravitational-waves-quadrupole-formula |
| plus / cross polarization; plane gravitational wave; ring of test masses; round-trip time | de pluspolarisatie / de kruispolarisatie; de vlakke zwaartekrachtgolf; de ring van testmassa's; de reistijd heen en terug | | gravitational-waves-quadrupole-formula |
| trace-free part (beside "traceless"); tracelessness; transverse condition; leading multipole; prefactor | het spoorvrije deel; de spoorloosheid; de transversaliteitsvoorwaarde; de leidende multipool; de voorfactor | | gravitational-waves-quadrupole-formula |
| host galaxy; face-on; distance ladder; neutron-star merger; waveform templates; Easter egg; "in his LIGO hat" | het moederstelsel (never "gaststelsel" where "stelsel" is also a reference frame); recht van voren gezien; de afstandsladder; de samensmelting van (twee) neutronensterren; sjablonen van golfvormen; het "paasei"; "met zijn LIGO-pet op" | review finding | gravitational-waves-quadrupole-formula |
| separation of scales; averaging; curvature coupling; curvature length; proper four-volume; weighting function | de scheiding van schalen; het middelen / uitmiddelen; de krommingskoppeling; de krommingslengte; het eigenviervolume; de weegfunctie | | gravitational-wave-energy-isaacson |
| curved / vacuum background; generalized gauge freedom; generalized Lorenz gauge; covariant wave operator | de gekromde achtergrond / de vacuümachtergrond (hij: "zijn Riemanntensor"); de gegeneraliseerde ijkvrijheid; de gegeneraliseerde Lorenzijk; de covariante golfoperator | review finding (pronoun) | gravitational-wave-energy-isaacson |
| Isaacson stress-energy tensor; trace-free quadrupole moment; chirp mass; binary inspirals; merger; machinery | de energie-impulstensor van Isaacson (de Isaacsontensor); het spoorvrije quadrupoolmoment; de chirpmassa; dubbelsystemen die naar elkaar toe spiralen; de samensmelting; die techniek (never "dat apparaat") | | gravitational-wave-energy-isaacson |
| chirp | *chirp* in italics with the gloss "Engels voor 'getjilp': een signaal waarvan de frequentie steeds sneller oploopt" at its first use in the body (decision 21); plain elsewhere | | gravitational-wave-energy-isaacson |
| curl equation; Lorenz gauge condition; spin angular momentum; trace reversal; trace function | de rotatievergelijking; de voorwaarde van de Lorenzijk; het spinimpulsmoment; het omkeren van het spoor (its own bracket beside "het spoor (trace)"); de spoorfunctie | | 8-962-problem-set-7 |
| three-vectors; mass current; source points; second moment; test body | drievectoren (3-vector where the English has the digit); de massastroom; de bronpunten; het tweede moment; het testdeeltje | | 8-962-problem-set-7 |
| (indices) go up and down with η | "worden met η verhoogd en verlaagd" | review finding | 8-962-problem-set-7 |
| antipode; species; dipole anisotropy; growth laws; local energy conservation; observables | het tegenoverliggende punt (never "tegenpunt", which reads as counterpoint); de soort (deeltjessoort); de dipoolanisotropie; de groeiwetten; het lokale energiebehoud; de waarneembare grootheden | review finding | frw-cosmology-from-symmetry |
| pressure gravitates; the jury is still out; bookkeeping device; Virgo Cluster; flowing along (Killing directions) | "druk wekt zwaartekracht op"; "het oordeel is nog niet geveld"; het boekhoudkundig hulpmiddel; de Virgocluster; "meestromen langs die richtingen" | | frw-cosmology-from-symmetry |
| 3-sphere (English digit) | de 3-sfeer with the bracket "(three-sphere)" (parity counts the digit, as for four-vector) | | frw-cosmology-from-symmetry |
| observable stand-ins; dilution law; instantaneous physical distance; Hubble flow; isotropic emitter; peak brightness | waarneembare plaatsvervangers; de verdunningswet; de momentane fysische afstand; de Hubblestroming; de isotrope bron; de maximale helderheid | | frw-redshift-distances |
| standardisable; gravitational-wave luminosity; knobs; smoking gun; set of measure zero; light curve | *standaardiseerbaar*; de lichtkracht in zwaartekrachtgolven; de instelknoppen; het doorslaggevende bewijs; een verzameling van maat nul; de lichtcurve (it "daalt", never "dooft uit") | | frw-redshift-distances |
| equivalent to | gelijkwaardig aan (never "met") | review finding | frw-redshift-distances |
| (energy) reduced by the factor a (a < 1, i.e. multiplied) | "een energie die a keer zo groot is"; never "met de factor a verlaagd" (reads as a subtraction or division) | review finding (English reworded too) | frw-redshift-distances |
| radiation era; matter era | het stralingstijdperk; het materietijdperk (brackets at first use on 8.962 pages too) | | frw-redshift-distances |
| traceless quadrupole tensor; multipole order; spin weight; circularly polarized; pair symmetry; cyclic identity | de spoorloze quadrupooltensor; de multipoolorde; het spingewicht; circulair gepolariseerd; de paarsymmetrie; de cyclische identiteit | | 8-962-problem-set-8 |
| past light cone; nearly inertial coordinates; TT gauge; two-body problem; pure plus / cross wave; random coefficients | de lichtkegel naar het verleden; bijna-inertiaalcoördinaten; de TT-ijk; het tweelichamenprobleem; de zuivere plusgolf / kruisgolf; willekeurig gekozen coëfficiënten (never "toevallig") | review finding | 8-962-problem-set-8 |
| leading order | "(van) laagste orde" on the problem sets; "leidende orde" stays where a lesson already has it | | 8-962-problem-set-8 |
| both sides (of an equation); only (weakly) | in beide leden (never "aan beide kanten"); slechts | review finding | 8-962-problem-set-8 |
| Einstein angle; angular radius; lens equation; images; microlensing event | de Einsteinhoek (θ_E; "de Einsteinstraal" only where the English says "radius"); de hoekstraal; de lensvergelijking; de beelden; de microlensgebeurtenis | | 8-962-problem-set-9 |
| comoving particle horizon; comoving length; starting conditions; vacuum energy density; grand unified theories; inflationary universe | de meebewegende deeltjeshorizon; de meebewegende lengte; de beginvoorwaarden; de vacuümenergiedichtheid; grote geünificeerde theorieën; het inflatoire heelal | | 8-962-problem-set-9 |
| light curve | de lichtkromme (decided 2026-12-05; the 8.962 pages changed to match) | | 8-962-problem-set-9 |
| inverse seconds squared (in words); sheet page outside quotes | "per seconde in het kwadraat"; "(pagina 3 van het blad)" (keeps sheet pages apart from transcript pages) | | 8-962-problem-set-9 |
| Tolman–Oppenheimer–Volkoff equations; areal radius; gravitating mass; local conservation of energy and momentum; vanishing of the Ricci tensor; baryonic mass; metric potential; radial pulsations; Buchdahl limit | de vergelijkingen van Tolman, Oppenheimer en Volkoff (short: de TOV-vergelijkingen; change request for A: main-list row `tov-equations` reads "de Tolman-Oppenheimer-Volkoffvergelijkingen"); de oppervlaktestraal (main list "? geen vaste term": for A to settle); de massa die zwaartekracht opwekt; het lokale behoud van energie en impuls; het nul zijn van de Riccitensor; de baryonische massa; de metrische potentiaal; radiale pulsaties; de limiet van Buchdahl | | schwarzschild-birkhoff-tov |
| slider (Plot curve label); halos (8.962) | "(schuifregelaar)", never "schuif"; "halo's" without a bracket, as on the Dutch 8.902 pages | review finding | buchdahl-equations-of-state-schwarzschild |
| solar mass parameter; softness (of an equation of state); grid; bounded minimiser; turns over; marginally stable star; compactness; Lane–Emden function/equation; binding fraction; collapse | de zonsmassaparameter; de zachtheid; het rooster; de begrensde minimalisatieroutine; gaat door een maximum; de marginaal stabiele ster; de compactheid; de functie/vergelijking van Lane en Emden (change request for A: main-list row `lane-emden-equation`); de bindingsfractie; ineenstorten / de ineenstorting (not "instorten") | review finding | 8-962-problem-set-10 |
| geometric units; null coordinates; future-directed; infinite redshift; static observer; tidal singularity; Coulomb electric field; Kerr hypothesis; outer/inner horizon; Kruskal–Szekeres coordinates; Boyer–Lindquist coordinates; no-hair theorem | geometrische eenheden (also for "geometrized units", decided 2026-12-05); de lichtachtige coördinaten; naar de toekomst gericht; de oneindige roodverschuiving; de statische waarnemer; de getijdensingulariteit; het elektrische Coulombveld; de Kerrhypothese; de buitenste/binnenste horizon (Plot labels: buitenhorizon/binnenhorizon); de Kruskal-Szekerescoördinaten; de Boyer-Lindquistcoördinaten; het no-hairtheorema (change request for A: drop the "?" on main-list row `no-hair-theorem`, used on Dutch 8.033 and 8.962) | | event-horizons-kruskal-kerr |
| angular-momentum barrier; photon potential; photon ring; capture; Keplerian; innermost stable orbit (without "circular"); impact parameter | de impulsmomentbarrière ("centrifugaalbarrière" stays for "centrifugal barrier"); de fotonpotentiaal; de fotonring; invangen / de invangst; keplers(e), lower case; de binnenste stabiele baan ("binnenste stabiele cirkelbaan" where the English says "circular"); de botsingsparameter (change request for A: drop the "?" on the main-list row, now used on 8.902, 8.962 Set 5 and Lecture 23) | | schwarzschild-orbits-photon-ring |
| the crunch; departure parameter; horizon generator; fly-by; plunge; null surface; periapsis; quadratic (equation); centrifugal term; Schwarzschild spacetime; proper size | de totale ineenstorting ("de Big Crunch" only for "the big crunch" of a closed universe); de vertrekparameter; de horizongenerator; de scheervlucht (decided 2026-12-05, as on the Dutch 8.01 pages and in Dutch space news); de val in het gat; het lichtachtig oppervlak; het periastron where the lesson has it (general: het pericentrum); de kwadratische vergelijking (never "vierkantsvergelijking"); de centrifugaalterm; de Schwarzschildruimtetijd; de eigengrootte | review finding | 8-962-problem-set-11 |
| DECISIONS (Account B, 2026-12-05, asked by the owner to decide after research) | (1) Gaussian units = "de Gausseenheden" (most used on the site, 26 pages against 16; one word, no hyphen since s and e do not clash; "Gaussisch" stays for a Gaussian function or pulse). (2) light curve = "de lichtkromme" (Dutch astronomy sources: sterrenkunde.nl, Infoversum; most used on the site). (3) geometrized units and geometric units = "geometrische eenheden" (the only form in Dutch sources found; "gegeometriseerd" was not found). (4) fly-by = "de scheervlucht" (Dutch space news, Scientias; the Dutch 8.01 pages). (5) period: "de trillingstijd" for an oscillation or a wave (STIJL §5a), "de omlooptijd" for an orbit, "de periode" for a function or a general periodic motion; the 8.962 wave pages changed to match. | | site-wide |

### Additions (Account A, 2026-12-05, 8.09 Section 7.6 and Problem Set 9)

| English | Dutch | Note |
|---|---|---|
| map (dynamical) | de afbeelding | bracket "(maps)" at the first use |
| growing / decaying mode | de groeiende / afnemende mode | main list; never "modus" |
| period quadrupling | de periodeverviervoudiging | |
| convection roll | de convectierol | |
| capacity dimension | de capaciteitsdimensie | |
| Hausdorff dimension | de Hausdorffdimensie | |
| box counting | het tellen van hokjes | |
| Koch snowflake | de sneeuwvlok van Koch | |
| uncountable | overaftelbaar | |
| dissipation scale | de dissipatieschaal | |
| energy flux (Kolmogorov ε) | de energiestroom | |
| butterfly effect | het vlindereffect | |
| to contract onto a point | zich tot een punt samentrekken | never "ineenkrimpen" |
| at late times | na lange tijd | not "op late tijden" |
| at the strobe times | bij de stroboscooptijden | |
| Bell state; spin-½ in compounds (glossary 8.05) | de Belltoestand; "spin ½" in prose, "spin-½-" in compounds (spin-½-deeltje, spin-½-toestand); change request for A: main-list row `spin-half` to read "spin ½; spin-½- in samenstellingen", as line "spin ½ (prose); spin-½ (adjective)" | review finding | glossary 8.05 |
| Lorentzian; Gibbs free energy; Johnson noise; diathermic (glossary 8.044) | de Lorentzverdeling (ook: Cauchyverdeling; "Lorentzkromme" only for the curve's shape); de vrije enthalpie van Gibbs (ook: de Gibbspotentiaal (Wen, 8.08), de Gibbsfunctie); de Johnsonruis (ook: de ruis van Johnson en Nyquist; "thermische ruis" is used on the pages but is not this glossary word); diatherm(e) (decided 2026-12-05, as the pages; not "diathermaan"). Change request for A: main-list rows `lorentzian`, `gibbs-free-energy` (drop "de Gibbs-energie", used on no page), `johnson-noise` and `diathermic` (drop the "?") to match | review finding | glossary 8.044 |
| branching ratio; Landau–Zener formula/Hamiltonian/problem; anyon (glossary 8.06) | de vertakkingsverhouding; de formule / de hamiltoniaan / het probleem van Landau en Zener (the transition itself stays "de Landau-Zenerovergang", an exception to decision 2, as on the 8.06 pages); de anyons (plural, as on the pages; change request for A: main-list row `anyon` to name the plural). Note for the 8.08 glossary file: give "vergelijking van Van der Waals" and "toestandsvergelijking van Van der Waals" as forms of `van-der-waals-equation`, so the longer match wins over the 8.06 word "van der Waals" | review finding | glossary 8.06 |
| centre-of-momentum frame; Kerr–Newman metric; Reissner–Nordström metric; test body (18.02 sense) (glossary 8.962) | het stelsel met totale impuls nul ("massamiddelpuntsstelsel" and "CM-stelsel" belong to the centre-of-mass frame, Account A's 8.01 glossary word; this replaces the earlier B row that gave "massamiddelpuntsstelsel" for the relativistic frame); de metriek van Kerr en Newman (decision 2; "Kerr-Newman" as a prefix); de Reissner-Nordströmmetriek (kept, as on the pages); het testvoorwerp. Change requests for A: main-list rows for centre-of-momentum frame, `kerr-newman` and `reissner-nordstrom` (drop the "?") to match | review finding | glossary 8.962 |
| feedback; AQUAL; periodic boundaries (glossary Ferreras) | *feedback* (terugkoppeling), per decision 21; AQUAL = "aquadratic Lagrangian": een niet-kwadratische lagrangiaan; de periodieke randen (Ferreras; "periodieke randvoorwaarden" stays the 8.06 word periodic boundary conditions). Change requests for A: main-list rows `feedback` and `aqual` to match | review finding | glossary Ferreras |
| flat (curvature); cosmological no-hair; frozen out (glossary 8.286) | glossary word for `flat`: "de vlakheid", forms "vlakke", "vlakker" (bare "vlak" also means "vlak na/bij" and "het vlak", a plane, so it is not a glossary form; on the pages "vlak" stays the adjective); `cosmological-no-hair`: "het kosmologisch no-hairvermoeden", as on the 8.286 page (the main-list "no-hairtheorema" occurs on no page); "uitgevroren" stays the 8.286 word `frozen-out` (a mode not excited), its English meaning is now scoped to 8.03, 8.044, 8.08 and 8.286 so 8.902 and Ferreras freeze-out uses are not marked with it. Change requests for A: main-list rows `flat` and `cosmological-no-hair` to match | review finding | glossary 8.286 |
| turnaround; freeze out; coeval; short-ward; Press–Schechter (glossary 8.902) | het keerpunt (glossary meaning scoped to the collapse pages: 8.902 spherical-collapse, Problem Sets 5 and 6, 8.286 Problem Set 4; elsewhere "keerpunt" is an orbit's turning point and stays unmarked); uitvriezen, active forms only ("uitgevroren" is the 8.286 word frozen out; scoped to the courses that use freeze out in English, so "uitvriezen" of modes on 8.08 is not marked); de kern (halo or galaxy core, scoped to the ten 8.902 and Ferreras pages that use "core" in English, so "kern" as nucleus is not marked there); de even oude populatie (bare "even oud" is everyday Dutch elsewhere); aan de kortegolfkant (as on the pages; the main list's "kortgolvig" occurs on no page); de methode van Press en Schechter, het uitgebreide Press-Schechterformalisme (as on the pages). Change requests for A: main-list rows `coeval` and `short-ward` to match | review finding | glossary 8.902 |
| Gaussian; stationary state; square well; Breit–Wigner (glossary 8.04, Account B) | de Gaussische functie (229 uses on the pages against 4 for "Gaussfunctie"; forms Gaussfunctie(s), Gaussische, Gaussisch); `stationary-state` (de stationaire toestand) is scoped in English to 8.04, 8.05 and 8.06, because "stationaire toestand" also translates "steady state" on about 70 other pages; de eindig / oneindig diepe put; de kromme van Breit en Wigner. "behoud van kans" removed from 8.05 Set 1 and 8.06 phase-shifts-integral-scattering-equation (row `probability-current`). Change request for A: main-list row `gaussian` to "de Gaussische functie" | review finding | glossary 8.04 |
| four-current; null; strong/weak equivalence principle; transverse Doppler effect (glossary 8.033, Account B) | de stroom-4-vector (as on the 8.033 pages; forms 4-stroom, 4-stromen); `null` keeps the term "null" with "mark": false ("lichtachtig" belongs to 8.286 `lightlike`, which marks the "lichtachtig (null)" uses; bare "null" mostly means a null space on the pages); het sterk / zwak equivalentieprincipe and het transversaal Dopplereffect as terms (uninflected without article), the inflected page spellings as forms; de Lorenzijk (after Ludvig Lorenz). Change requests for A: main-list row `four-current` to "de stroom-4-vector"; the 8.033 lesson that writes "Lorentzijk" (4 times) to "Lorenzijk" | review finding | glossary 8.033 |
| monopole; scatter; renormalization; traceless symmetric part (glossary 8.07, Account B) | de monopool (multipole sense; English `monopole` now skips 8.07 Problem Sets 7 and 10, where it means a magnetic monopole); verstrooien, verstrooit (no participles, as the English forms); renormalisatie with the form "opnieuw genormeerde" only ("opnieuw genormeerd" caught 8.04 Set 7); het spoorloze symmetrische deel. Change request for A: on 8.03 electromagnetic-waves, hs-6 magnetic-fields-and-force and 8.07 magnetic-dipole-force-torque-maxwell write "magnetische monopool" where a magnetic monopole is meant (the English pages do not use "monopole" there, so the glossary cannot skip them) | review finding | glossary 8.07 |
| Gross–Pitaevskii equation; Einstein relation; effective mass; Euler's equation (fluid); energy band (glossary 8.08, Account B) | de vergelijking van Gross en Pitaevskii (as on the pages); English scopes (texts and keys unchanged): `einstein-relation` to 8.08 ("relatie van Einstein" is the A/B relation on 8.06), `effective-mass` to 8.044 and 8.08, `eulers-equation-fluid` to 8.08 ("vergelijking van Euler" is mostly the rigid-body or Euler–Lagrange equation elsewhere; the 8.09 fluid pages stay unmarked); de band for an energy band (as on the 8.08 pages, forms energieband(en)); de vergelijking van Van der Waals. Change request for A: main-list rows `gross-pitaevskii-equation` and `energy-band` to match | review finding | glossary 8.08 |
| Euler's equation(s); spiral; Bernoulli; isotherm; mass flux density (glossary 8.09, Account B) | de vergelijking van Euler (fluid, 8.09 `euler-equation`, marked) and de vergelijkingen van Euler (rigid body, 8.09 `eulers-equations`, scoped in English to the four rigid-body pages); 8.08's `eulers-equation-fluid` gave up both forms ("mark": false); the 8.09 spiral words and "wet van Bernoulli" are "mark": false because Account A's 18.03 words own "stabiele/instabiele spiraal" and "vergelijking van Bernoulli"; English scopes: 8.044 `isotherm` to the pages that use the curve, `principal-axes` to 8.09 and 8.044, `mass-flux-density` to 8.08, 8.09 and 8.962; English mass-flux-density long text corrected (the divergence equals the rate at which density falls). Change request for A: scope the English 18.03 `bernoulli-equation` meaning (e.g. `pages: ["substitution-methods"]`), it marks 9 fluid uses on 8.09 | review finding | glossary 8.09 |
| steady state (8.03) vs stationary state (8.04) | de stationaire toestand (8.03 `steady-state`) vs de stationaire quantumtoestand (8.04 `stationary-state`, "mark": false) | English `steady-state` general meaning scoped to the courses whose pages use the classical sense, so quantum pages are not given it; main-list rows above aligned with the glossary terms (issues #3, #4, #5) | Account B, 2026-12-05 | glossary 8.03 / 8.04 |

## Additions (Account B, 2026-12-05, course texts)

Terms chosen for the Dutch course and year texts (`content-nl/<year>/<course>/_course.json`, `content-nl/<year>/_year.json`), after the course-text reviews in `reviews-nl/courses/`.

| English | Dutch | note | where |
|---|---|---|---|
| Problem Solving Session N (MIT 8.02) | Werkcollege N | as "recitation" (het werkcollege) | 8.02 syllabus |
| Quiz N (an MIT exam) | Tussentoets N | as "midterm" (de tussentoets); "Quiz N review" is "Herhaling voor tussentoets N" | 8.033, 18.06 syllabus |
| Exam review; Exam N review | Herhaling voor het tentamen; Herhaling voor tentamen N | | 18.01, 18.02, 8.02 and other syllabi |
| Final review | Herhaling voor het eindtentamen | "(cont.)" gives "(vervolg)" | 18.01, 18.02 and other syllabi |
| (cont.) | (vervolg) | in every syllabus title | all courses |
| lecture notes | het collegedictaat (typed notes of a course); de collegeaantekeningen (handwritten notes) | "aantekeningen 12" for one numbered notes file | 8.05, 8.07, 8.08 notes |
| Single Variable Calculus; Multivariable Calculus | Analyse in één variabele; Analyse in meer variabelen | course titles 18.01 and 18.02; "calculus" is "analyse" | 18.01, 18.02, years 1 and 4 |
| course names | Klassieke mechanica (III); Elektriciteit en magnetisme; Elektromagnetisme II; Natuurkunde III: trillingen en golven; Differentiaalvergelijkingen; Lineaire algebra; Relativiteitstheorie; Quantumfysica I, II, III; Statistische fysica I, II; Het vroege heelal; Astrofysica II; Algemene relativiteitstheorie | the Ferreras course keeps the book's English title *Fundamentals of Dark Matter* (a source title, STIJL §3) | every course title |
| special / general relativity | de speciale / algemene relativiteitstheorie | in full everywhere, also in titles (decision 2026-12-05); only a year `short` that would pass 40 characters keeps "relativiteit" (years 2 and 5) | all course and year texts |
| transient phenomena | de inschakelverschijnselen | as the main-list row `transient` (8.03 circuits) | 8.03 syllabus 9 |
| compatible observables | de verenigbare observabelen | | 8.05 notes, syllabus 10 and 11 |
| core–cusp problem | het kern-piekprobleem | the earlier rows' spelling "kern-pieprobleem" was a typo, corrected 2026-12-05 | Ferreras syllabus 3.4 |
| halo occupation distribution | de halobezettingsverdeling (HOD) | | Ferreras syllabus 4.6 |
| abundance matching | de abundantiekoppeling | | Ferreras syllabus 4.7 |
| Hubble friction | de Hubblewrijving | as the main-list row `hubble-drag` | 8.09 cosmologyNeeds |
| Lyman-alpha forest | het Lyman-α-woud | as the main-list row, also in course texts (never "Lyman-alfawoud") | 8.902 syllabus 21, theme 4 |
| CMB in titles | "CMB" where the English title writes CMB; "de kosmische achtergrondstraling" where the English title spells it out | titles = course, syllabus, chapter and theme titles; prose fields (description, cosmologyNeeds, notes, blurbs) may spell it out | 8.902, 8.286, hs-8 |
| before university; pre-university | vóór de universiteit (title); ter voorbereiding op de universiteit (description) | never "voor de universiteit", which reads as "for university" | year 0 |
