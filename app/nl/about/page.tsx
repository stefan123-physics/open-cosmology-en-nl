import type { Metadata } from "next";
import Link from "@/components/ui/Link";

export const metadata: Metadata = {
  title: "Over de site en licentie",
  alternates: { languages: { en: "/about", nl: "/nl/about" } },
};

/**
 * The About page in Dutch (Account A's translation, for Account B to check: docs/DUTCH-PLAN.md §7.5). It says the same
 * as app/about/page.tsx, section by section with the same ids: change both together. "High School" and "Jaar I" are
 * provisional until the owner decides (STIJL.md, open questions).
 */
export default function DutchAbout() {
  return (
    <div className="page-narrow prose">
      <h1>Over Open Cosmology</h1>
      <p>
        Open Cosmology is een gratis, niet-commercieel en volledig universitair programma in de natuurkunde dat naar de
        kosmologie leidt: een kern van vier bachelorjaren en een vijfde jaar op masterniveau, met daarvoor een High
        School-cursus voor wie bij nul begint. Elk college van elk vak komt aan bod, volgens het natuurkundecurriculum van MIT
        voor de bachelor (en in Jaar V twee mastervakken van MIT: 8.902 Astrophysics II en 8.962 General Relativity) en binnen
        elk vak in de volgorde van de colleges van MIT. Kosmologie is het doel en het grootste deel, en de eerdere vakken laten
        zien waar elk idee in de kosmologie wordt gebruikt.
      </p>
      <p className="personal-note">
        De persoonlijke overwegingen van de eigenaar van de site over geloof en het begin, los van het lesmateriaal (in het
        Engels): <Link href="/wonder">Wonder</Link>.
      </p>

      <h2 id="highschool">De High School</h2>
      <p>
        Vóór Jaar I komt de <Link href="/nl/highschool">High School</Link>: een cursus natuurkunde vóór de universiteit, op
        ongeveer het niveau van de bovenbouw van het vwo, voor wie helemaal bij nul begint. De negen blokken lopen van een
        wiskundige gereedschapskist tot de oerknal, de kosmische achtergrondstraling en donkere materie, en elk blok eindigt met
        &ldquo;Op weg naar het heelal&rdquo;. De pagina&apos;s hebben eigen kleuren (een schoolschrift in de lichte weergave,
        aubergine in de donkere), zodat je ziet in welk deel van de site je bent; al het andere, ook je voortgang en
        instellingen, deel je met de universitaire jaren.
      </p>
      <p>
        De eerste lessen van de High School waren gebaseerd op studieboeken van OpenStax; die zijn op 20 november 2026 offline
        gehaald, omdat OpenStax niet toestaat dat AI-hulpmiddelen zijn boeken lezen zonder zijn toestemming. Alle lessen zijn
        daarna opnieuw geschreven vanuit andere open bronnen, die elke les noemt.
      </p>

      <h2 id="sources">Bronnen</h2>
      <ul>
        <li>
          De pagina&apos;s zijn in eigen woorden herschreven naar colleges en dictaten van{" "}
          <a href="https://ocw.mit.edu">MIT OpenCourseWare</a>, die MIT publiceert onder{" "}
          <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.nl">CC BY-NC-SA 4.0</a>. Elke pagina vermeldt het vak,
          de docenten en het college dat ze volgt, en elke losse formule linkt naar haar bron.
        </li>
        <li>
          Het vak over donkere materie in Jaar V volgt een open studieboek in plaats van een vak van MIT: Ignacio Ferreras,{" "}
          <a href="https://doi.org/10.14324/111.9781800084704">
            <em>Fundamentals of Dark Matter</em>
          </a>{" "}
          (UCL Press, 2025), met de licentie{" "}
          <a href="https://creativecommons.org/licenses/by-nc/4.0/deed.nl">CC BY-NC 4.0</a>. De pagina&apos;s zijn in eigen
          woorden herschreven en vermelden het boek; figuren die het boek van andere rechthebbenden overneemt, worden niet
          hergebruikt. Delen die de vakken van MIT al behandelen, linken naar die pagina&apos;s in plaats van ze te herhalen.
        </li>
        <li>
          Materiaal waar MIT &ldquo;All rights reserved&rdquo; bij zet, wordt nooit hergebruikt; we tekenen dan onze eigen
          diagrammen. Vermeldingen &ldquo;Courtesy of …&rdquo; blijven staan waar naar zulk materiaal wordt verwezen.
        </li>
        <li>
          De dictaten van David Tong en de Feynman Lectures on Physics worden alleen gebruikt om feiten te controleren, nooit
          overgenomen. Inhoud van OpenStax en LibreTexts wordt niet gebruikt.
        </li>
        <li>
          De interactieve simulaties op de vroege pagina&apos;s zijn van{" "}
          <a href="https://phet.colorado.edu">PhET Interactive Simulations</a>, University of Colorado Boulder, met de licentie
          CC BY-NC 4.0 (alleen niet-commercieel gebruik), en worden vermeld waar ze staan. Ze draaien vanaf deze site als
          onveranderde kopieën van de eigen bestanden van PhET, met de versie bij elke simulatie.
        </li>
        <li>
          De portretten op de pagina <Link href="/nl/people">Mensen</Link> zijn afbeeldingen uit Wikimedia Commons die publiek
          domein zijn of een open licentie hebben, elk gecontroleerd op de eigen bestandspagina en onder de afbeelding vermeld
          met hun licentie. Levende mensen staan er met een initiaal in plaats van een foto. De korte levensbeschrijvingen daar
          zijn van onszelf.
        </li>
      </ul>

      <h2 id="offline">Offline gebruiken</h2>
      <p>
        Vakken kun je op je apparaat bewaren en zonder internetverbinding lezen: gebruik &ldquo;Bewaar dit vak voor offline
        gebruik&rdquo; op de pagina van een vak, of &ldquo;De hele site opslaan&rdquo; in Leesopties (de knop &ldquo;Aa&rdquo;).
        Pagina&apos;s die je hebt geopend, worden ook bewaard om offline te lezen. Alles blijft op je apparaat; met &ldquo;Offline
        kopieën verwijderen&rdquo; in Leesopties wis je het.
      </p>

      <h2 id="review">Hoe de pagina&apos;s worden gemaakt en gecontroleerd</h2>
      <p>
        De pagina&apos;s worden geschreven met hulp van een AI-assistent (Claude van Anthropic), op basis van de transcripten,
        dia&apos;s en dictaten van MIT. Daarna wordt elke pagina in een aparte controleronde vergeleken met de dictaten, dia&apos;s
        en het transcript van het college van MIT; elk verschil komt in een reviewbestand, en de pagina wordt pas gepubliceerd
        als alle bevindingen zijn opgelost. Daarnaast wordt elk getal in een uitgewerkt voorbeeld, bijschrift of quizantwoord
        automatisch nagerekend, en worden de belangrijkste formules rechtstreeks getest. De Nederlandse pagina&apos;s zijn
        vertalingen van de Engelse, ook met hulp van Claude, en worden naast het Engels gecontroleerd. Toch kunnen er fouten
        doorheen glippen: vind je er een, gebruik dan de link &ldquo;Meld een fout op deze pagina&rdquo; onderaan de les.
      </p>
      <p>
        Opgavensets hebben antwoordvakken die je werk in je eigen browser controleren. De site heeft geen server die de
        antwoorden geheim kan houden, dus ze staan in de code van de pagina voor wie gaat kijken. Voor zelfstudie is dat geen
        probleem: de score is alleen voor jou, en een set heeft het meeste nut als je elke opgave probeert voordat je de
        uitwerking opent. Voor sommige opgavensets publiceert MIT geen uitwerkingen; daar zijn de hints en uitwerkingen van
        onszelf, en ze worden gecontroleerd door elke opgave een tweede keer op te lossen zonder ernaar te kijken.
      </p>

      <h2 id="accessibility">Toegankelijkheid</h2>
      <p>
        De site wil voldoen aan de Web Content Accessibility Guidelines (WCAG) 2.2 op niveau AA, en waar het kan verder gaan. In
        het kort (de volledige beschrijving, met de focusmodus, grafieken die je kunt horen en flitskaarten met gespreid
        herhalen, staat op de <Link href="/nl/accessibility">pagina over toegankelijkheid</Link>):
      </p>
      <ul>
        <li>
          <strong>Leesopties</strong> (de knop &ldquo;Aa&rdquo; boven aan elke pagina): tekstgrootte van 90% tot 200%, ruimere
          regel- of letterafstand, een goed leesbaar lettertype (Atkinson Hyperlegible) of een lettertype voor dyslexie (Lexend),
          hoog contrast, kortere regels, gemarkeerde links en alle animaties stoppen. Je keuzes worden in deze browser onthouden.
        </li>
        <li>
          <strong>Luisteren</strong>: elke pagina, sectie, uitgewerkt voorbeeld of geselecteerde tekst kan worden voorgelezen,
          wiskunde inbegrepen, met een keuze uit stemmen en snelheden.
        </li>
        <li>
          <strong>Toetsenbord</strong>: alles werkt zonder muis, met een zichtbare focusrand. Druk op <kbd>?</kbd> voor de
          sneltoetsen, zoals <kbd>/</kbd> om te zoeken en <kbd>n</kbd> / <kbd>p</kbd> voor de volgende of vorige les.
        </li>
        <li>
          <strong>Moeilijke woorden</strong>: in lessen legt een woord met een gestippelde onderstreping zichzelf uit als je erop
          tikt, in eenvoudige taal en met de betekenis die het in die les heeft. Elk woord staat ook in de <Link href="/nl/glossary">woordenlijst</Link>. In de leesopties kun je
          minder woorden laten markeren of de markering uitzetten.
        </li>
        <li>
          <strong>Schermlezers</strong>: pagina&apos;s hebben echte koppen en oriëntatiepunten, formules staan er ook als
          MathML, en elke grafiek heeft een knop &ldquo;Toon de waarden als tabel&rdquo; die haar getallen als gegevenstabel
          geeft.
        </li>
        <li>
          <strong>Kleur en contrast</strong>: tekst haalt de contrastnorm van 4,5:1 in lichte en donkere weergave,
          bedieningselementen hebben een zichtbare rand van 3:1, en informatie wordt nooit alleen met kleur getoond.
        </li>
        <li>
          <strong>De eigen instellingen van je browser</strong> worden gevolgd: zoomen, donkere weergave en &ldquo;minder
          beweging&rdquo;.
        </li>
      </ul>
      <p>
        Is iets voor jou moeilijk te gebruiken, meld het dan als issue op{" "}
        <a href="https://github.com/stefan123-physics/open-cosmology-en-nl/issues">GitHub</a>, zodat het kan worden verbeterd.
      </p>

      <h2 id="privacy">Privacy</h2>
      <p>
        Geen accounts, cookies, advertenties of tracking: wat de site voor je onthoudt, blijft in je browser. Meer op de{" "}
        <Link href="/nl/privacy">pagina over privacy</Link>.
      </p>

      <h2 id="licence">Licentie</h2>
      <p>
        De inhoud van de site (de lessen, quizzen, diagrammen, de lijst met symbolen en de reviewbestanden) wordt uitgegeven
        onder{" "}
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.nl">
          Creative Commons Naamsvermelding-NietCommercieel-GelijkDelen 4.0
        </a>
        , zoals de licentie van MIT vereist. Je mag de inhoud delen en bewerken voor niet-commerciële doeleinden, met
        naamsvermelding en onder dezelfde licentie. De software die de site bouwt, wordt uitgegeven onder de{" "}
        <a href="https://github.com/stefan123-physics/open-cosmology-en-nl/blob/main/LICENSE">MIT License</a>, zodat iedereen haar
        mag hergebruiken. Er zijn geen betaalde functies bij inhoud die op MIT is gebaseerd. MIT en de docenten van de vakken
        onderschrijven deze site niet.
      </p>
      <p>
        Ander materiaal met een eigen licentie: de PhET-simulaties (CC BY-NC 4.0, zie Bronnen hierboven) , het open studieboek
        voor het vak over donkere materie (CC BY-NC 4.0, zie Bronnen hierboven) en de pictogrammen van de wereldbol, LinkedIn, X en GitHub in de
        voettekst, getekend naar <a href="https://fontawesome.com">Font Awesome</a> Free 6 van Fonticons, Inc., met de licentie{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> en opgenomen als inline SVG.
      </p>
      <p>
        <Link href="/nl/courses">Naar het programma →</Link>
      </p>
    </div>
  );
}
