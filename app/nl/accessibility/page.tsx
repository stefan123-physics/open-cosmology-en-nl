import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import { shareMetadata } from "@/lib/share";

const DESCRIPTION =
  "Hoe Open Cosmology werkt met schermlezers, het toetsenbord, voorlezen, de focusmodus, grafieken die je kunt horen, uitleg bij symbolen en flitskaarten met gespreid herhalen, en hoe je elk ervan uitzet.";

export const metadata: Metadata = {
  title: "Toegankelijkheid",
  description: DESCRIPTION,
  alternates: { languages: { en: "/accessibility", nl: "/nl/accessibility" } },
  ...shareMetadata("Toegankelijkheid", DESCRIPTION, "website"),
};

/**
 * The Accessibility page in Dutch (Account A's translation, for Account B to check: docs/DUTCH-PLAN.md §7.5). It says
 * the same as app/accessibility/page.tsx, section by section with the same ids: change both together. Button names
 * are quoted as lib/i18n/nl.ts has them; the spoken examples follow lib/speech-nl.ts (Account B).
 */
export default function DutchAccessibility() {
  return (
    <div className="page-narrow prose">
      <h1>Toegankelijkheid</h1>
      <p className="lead">
        De site wil voldoen aan de Web Content Accessibility Guidelines (WCAG) 2.2 op niveau AA, en waar het kan verder gaan.
        Alles hieronder werkt ook offline zodra een vak is bewaard, en niets ervan stuurt iets naar buiten.
      </p>

      <h2 id="reading-options">Leesopties</h2>
      <p>
        De knop &ldquo;Aa&rdquo; boven aan elke pagina opent de leesopties: tekstgrootte van 90% tot 200%, ruimere regel- of
        letterafstand, een goed leesbaar lettertype (Atkinson Hyperlegible) of een lettertype voor dyslexie (Lexend), hoog
        contrast, kortere regels, gemarkeerde links, alle animaties stoppen, de focusmodus en sneltoetsen met één toets. Je
        keuzes worden in deze browser onthouden; &ldquo;Alles terugzetten&rdquo; maakt ze ongedaan. <kbd>Alt</kbd> +{" "}
        <kbd>+</kbd> en <kbd>Alt</kbd> + <kbd>−</kbd> veranderen de tekstgrootte vanaf elke plek.
      </p>

      <h2 id="focus-mode">Focusmodus</h2>
      <p>
        Om zonder afleiding te lezen. Zet hem aan met de knop <strong>Focus</strong> naast &ldquo;Luister naar deze
        pagina&rdquo; in een les, of onder &ldquo;Focus en toetsenbord&rdquo; in de leesopties; als je terug omhoog scrolt,
        schuift bovenaan een smalle balk met zoeken en de leesopties (&ldquo;Aa&rdquo;) in beeld, zodat ze altijd binnen bereik
        zijn. Op elke pagina verdwijnen de menu&apos;s, zijbalken en voettekst, wordt je lichte of donkere thema iets rustiger
        en beweegt er niets; een balk onderaan heeft <strong>Focus uit</strong>. Op lessen en op leespagina&apos;s zoals deze
        wordt één deel tegelijk getoond (elke sectie, en in een les ook de quiz en de flitskaarten), en de balk krijgt{" "}
        <strong>Vorige</strong>, <strong>Volgende</strong> en een lijst van alle delen; met sneltoetsen met één toets aan gaan{" "}
        <kbd>j</kbd> en <kbd>k</kbd> naar het volgende en vorige deel.
      </p>
      <ul>
        <li>Links naar een sectie, en voorlezen dat doorgaat naar de volgende sectie, tonen het juiste deel.</li>
        <li>
          <strong>Zoeken op de pagina</strong> van de browser doorzoekt in Chrome, Edge en recente versies van Firefox nog
          steeds de hele les en springt naar het deel waarin het iets vindt. In andere browsers doorzoekt het alleen het getoonde
          deel; de balk zegt dat.
        </li>
        <li>Afdrukken drukt altijd de hele les af.</li>
      </ul>

      <h2 id="keyboard">Toetsenbord</h2>
      <p>
        Alles werkt zonder muis, met een zichtbare focusrand en een link &ldquo;Naar de inhoud&rdquo;. Druk op <kbd>?</kbd> voor
        de lijst met sneltoetsen: <kbd>/</kbd> of <kbd>Ctrl</kbd> + <kbd>K</kbd> om te zoeken, <kbd>n</kbd> en <kbd>p</kbd> voor
        de volgende of vorige les, <kbd>j</kbd> en <kbd>k</kbd> in de focusmodus, <kbd>w</kbd> en <kbd>Shift</kbd> +{" "}
        <kbd>W</kbd> voor het volgende of vorige gemarkeerde woord, <kbd>Esc</kbd> om een paneel te sluiten of het voorlezen te
        stoppen.
      </p>
      <p>
        <strong>Sneltoetsen met één toets</strong> (<kbd>?</kbd> <kbd>/</kbd> <kbd>n</kbd> <kbd>p</kbd> <kbd>j</kbd>{" "}
        <kbd>k</kbd> <kbd>w</kbd>) kunnen botsen met opdrachten van een schermlezer of met spraakinvoer. Zet ze uit onder
        &ldquo;Focus en toetsenbord&rdquo; in de leesopties; <kbd>Ctrl</kbd> + <kbd>K</kbd>, <kbd>Esc</kbd> en de knoppen blijven
        werken. Ze doen nooit iets terwijl je in een tekstveld typt.
      </p>
      <p>
        <strong>Terug naar boven:</strong> als je meer dan anderhalf scherm naar beneden hebt gescrold, verschijnt rechtsonder
        een ronde knop met een pijl. Die brengt je terug naar boven (zonder vloeiend scrollen als je om minder beweging hebt
        gevraagd) en zet de toetsenbordfocus op de titel van de pagina. In de focusmodus is hij verborgen, en hij staat boven
        de voorleesspeler.
      </p>
      <p>
        <strong>Bevestigingen</strong> (voortgang importeren, flitskaarten terugzetten, je voortgang wissen) openen het eigen
        venster van de site, nooit een pop-up van de browser. De focus gaat naar &ldquo;Annuleren&rdquo;, de veilige keuze, en
        blijft in het venster; <kbd>Esc</kbd> of &ldquo;Annuleren&rdquo; sluit het en brengt je terug naar de knop die je
        indrukte. Handelingen die iets verwijderen hebben een rode knop. Een korte melding bevestigt wat er is gedaan, en
        schermlezers lezen die voor.
      </p>

      <h2 id="maths">Wiskunde die je kunt horen</h2>
      <ul>
        <li>
          <strong>Schermlezers</strong>: elke formule staat er ook als MathML, die NVDA (met MathCAT), JAWS, VoiceOver en Orca
          kunnen voorlezen en stukje voor stukje laten verkennen.
        </li>
        <li>
          <strong>Voorlezen</strong>: de luisterknoppen lezen een hele pagina, een sectie, een uitgewerkt voorbeeld of
          geselecteerde tekst voor met de stemmen van je browser, en zeggen formules in woorden, niet als symbolen. Elke formule
          heeft ook een paneel &ldquo;In woorden&rdquo; met dezelfde formulering.
        </li>
        <li>
          <strong>Haakjes worden uitgesproken</strong>: (A + B) + C klinkt als &ldquo;de grootheid A plus B, alles plus
          C&rdquo; en A + (B + C) als &ldquo;A plus de grootheid B plus C&rdquo;, zodat de twee nooit hetzelfde klinken. Breuken,
          wortels en machten met meer dan één term worden op dezelfde manier afgesloten (&ldquo;…, alles gedeeld door
          c&rdquo;, &ldquo;…, einde wortel&rdquo;, &ldquo;…, einde macht&rdquo;). De site controleert elke formule hierop
          wanneer ze wordt gebouwd.
        </li>
        <li>
          <strong>Symbolen worden bij hun naam genoemd</strong>, dezelfde als in hun uitleg: H₀ is &ldquo;H nul&rdquo;, ȧ
          &ldquo;a punt&rdquo;. Gebruikt een pagina zowel een hoofdletter als een kleine letter, dan is de hoofdletter
          &ldquo;hoofdletter R&rdquo;, en een symbool zoals m wordt nooit voorgelezen als de eenheid meter.
        </li>
        <li>
          De site controleert zichzelf: elk deel van een formule dat voorlezen nog niet in woorden kan zeggen, wordt gemeld
          wanneer de site wordt gebouwd, zodat het kan worden verbeterd.
        </li>
        <li>
          <strong>In het Nederlands</strong>: op de Nederlandse pagina&apos;s (de knop NL), en op een pagina die je browser
          heeft vertaald, volgt voorlezen de taal van de pagina: het kiest een Nederlandse stem en zegt formules in het
          Nederlands. Je apparaat heeft daarvoor een Nederlandse stem nodig (de meeste telefoons en computers hebben er een; voeg
          er anders een toe in de spraakinstellingen van het apparaat). Lessen die nog niet vertaald zijn, worden in het Engels
          voorgelezen. Een vertaling door de browser verandert formules nooit.
        </li>
        <li>
          <strong>Zinnen in andere talen</strong>, zoals de Franse naam van de SI-eenheden (<span lang="fr">Système
          international d&apos;unités</span>), zijn gemarkeerd met hun taal, zodat schermlezers en voorlezen ze in die taal
          uitspreken. Voorlezen gebruikt een stem van die taal als je apparaat er een heeft, en anders de stem van de tekst eromheen.
        </li>
      </ul>

      <h2 id="graphs">Grafieken</h2>
      <p>Elke grafiek is getekend vanuit haar formule, en bij elke grafiek hoort:</p>
      <ul>
        <li>een kort label voor schermlezers met haar assen en krommen, en het bijschrift als beschrijving;</li>
        <li>
          <strong>Toon de waarden als tabel</strong>: de krommen op gelijke afstanden, als gegevenstabel, met de huidige stand
          van de schuifjes;
        </li>
        <li>
          <strong>Luister naar deze grafiek</strong>: de kromme drie seconden lang als geluid, met een hogere toon voor grotere
          waarden en stilte waar de kromme geen waarde heeft. Bij meerdere krommen kies je welke. Het speelt alleen als je op de
          knop drukt, kan op elk moment worden gestopt, en stopt als je de pagina verlaat;
        </li>
        <li>schuifjes die met de pijltjestoetsen werken en hun waarde laten voorlezen.</li>
      </ul>
      <p>
        Labels bij grafieken en diagrammen groeien mee met je tekstgrootte en worden zo geplaatst dat ze binnen de grafiek
        blijven, vrij van de lijnen en van elkaar, op elk scherm. Een label dat iets van zijn punt af staat, is er met een dun
        lijntje mee verbonden. Op een smal scherm met grote tekst past een lang label bij een gemarkeerd punt soms niet naast
        het punt: het punt krijgt dan een klein nummer, en het label staat onder de grafiek.
      </p>

      <h2 id="symbols">Symbolen uitgelegd</h2>
      <p>
        Tik of klik op een symbool in een formule, of geef het de focus, om te zien wat het <em>op die pagina</em> betekent (een
        letter kan in verschillende lessen iets anders betekenen), de eenheid als het er een heeft, en hoe je het uitspreekt,
        met een link naar de volledige lijst <Link href="/nl/symbols">symbolen en notatie</Link>. <kbd>Esc</kbd> sluit de uitleg.
        Elke les noemt haar symbolen ook aan het eind, onder &ldquo;Symbolen op deze pagina&rdquo;.
      </p>

      <h2 id="difficult-words">Moeilijke woorden uitgelegd</h2>
      <p>
        In een les heeft een woord met een dunne <strong>gestippelde onderstreping</strong> een uitleg: tik of klik erop (of druk
        op <kbd>Enter</kbd> of <kbd>Spatie</kbd>) om te zien wat het <em>in die les</em> betekent, hoe je het uitspreekt, met een
        luisterknop, en waar het begrip voor het eerst wordt uitgelegd. Links zien er anders uit: ze hebben de accentkleur en
        een doorgetrokken onderstreping. Er opent niets als je alleen naar een woord wijst. Op een telefoon schuift de uitleg van
        onderen omhoog en blijft het woord erboven in beeld; op een breder scherm opent hij naast het woord. <kbd>Esc</kbd>, de
        sluitknop of een tik ergens anders sluit hem, en de toetsenbordfocus gaat terug naar het woord.
      </p>
      <p>
        De gemarkeerde woorden zitten niet in de <kbd>Tab</kbd>-volgorde, dus een alinea vol termen kost niet veel toetsaanslagen:
        druk op <kbd>w</kbd> voor het volgende gemarkeerde woord en <kbd>Shift</kbd> + <kbd>W</kbd> voor het vorige, en dan op{" "}
        <kbd>Enter</kbd>. Elke les noemt haar woorden ook aan het eind, onder &ldquo;Woorden op deze pagina&rdquo;, met een eigen
        luisterknop; het voorlezen van een pagina stopt nooit om definities voor te lezen. Schermlezers vinden dezelfde woorden
        als links naar de <Link href="/nl/glossary">woordenlijst</Link>, waar elk woord een definitie is met al zijn
        betekenissen.
      </p>
      <p>
        <strong>Uitzetten</strong>: kies onder &ldquo;Moeilijke woorden uitleggen&rdquo; in de leesopties het eerste gebruik op
        elke pagina (de standaard), elk gebruik, alleen woorden van academisch Engels, of <strong>Uit</strong>. Met Uit worden
        geen woorden gemarkeerd; &ldquo;Woorden op deze pagina&rdquo; blijft. Druk op ☆ om een woord bij &ldquo;Mijn woorden&rdquo; te
        bewaren: bewaarde woorden komen terug als flitskaarten op <Link href="/nl/review">Herhalen</Link> en blijven alleen in
        deze browser.
      </p>

      <h2 id="flashcards">Flitskaarten met gespreid herhalen</h2>
      <p>
        Aan het eind van elke les, en op <Link href="/nl/review">Herhalen</Link> voor alle lessen samen, helpen flitskaarten je
        om dingen te onthouden. Beoordeel een kaart nadat je hem hebt omgedraaid: <strong>Opnieuw</strong> brengt hem later
        vandaag terug, en <strong>Moeilijk</strong>, <strong>Goed</strong> en <strong>Makkelijk</strong> na een groeiend aantal
        dagen.
        Kaarten die aan de beurt zijn, komen eerst. Op Herhalen kun je je voortgang naar een bestand exporteren en weer
        importeren (voor een andere browser of een ander apparaat), of terugzetten.
      </p>

      <h2 id="answer-boxes">Antwoordvakken bij opgavensets</h2>
      <p>
        Een opgavenset heeft vakken die je antwoord controleren: een getal, een formule in gewone tekst zoals{" "}
        <code>(a + b)/c</code>, of een keuze. Elk vak heeft een zichtbaar label en noemt de namen die je mag typen. Terwijl je
        een formule typt, laat de site zien wat hij als wiskunde heeft begrepen en hoe die <strong>in woorden</strong> klinkt,
        zodat je hem kunt horen voordat je op Controleren drukt. De uitslag staat er als tekst met een teken (niet alleen met
        kleur) en wordt rustig door een schermlezer voorgelezen. Er is geen tijdslimiet. Hints en uitwerkingen zijn gewone
        uitklapblokken: ze openen met Enter of Spatie, werken met zoeken op de pagina, en voorlezen leest ze pas als je ze hebt
        geopend. Waar een onderdeel geen vak heeft, beoordeel je je eigen werk na het lezen van de uitwerking: Goed, Deels of
        Nog niet. Zonder JavaScript staat er in plaats van de vakken een regel die naar de uitwerking verwijst.
      </p>

      <h2 id="contrast">Kleur, contrast en beweging</h2>
      <ul>
        <li>
          Tekst haalt de contrastnorm van 4,5:1 in lichte en donkere weergave, bedieningselementen hebben een zichtbare rand van
          3:1, en informatie wordt nooit alleen met kleur getoond. Een optie voor hoog contrast en de modus voor hoog contrast
          van Windows worden ondersteund.
        </li>
        <li>
          De eigen instellingen van je browser worden gevolgd: zoomen, donkere weergave en &ldquo;minder beweging&rdquo;.
          &ldquo;Animaties stoppen&rdquo; in de leesopties doet hetzelfde op elk apparaat.
        </li>
      </ul>

      <h2 id="privacy">Wat er wordt opgeslagen</h2>
      <p>
        Leesopties (ook de focusmodus en de sneltoetsen), studievoortgang en voortgang met flitskaarten worden alleen in deze
        browser bewaard. Er wordt niets verstuurd; zie <Link href="/nl/privacy">Privacy</Link> voor de volledige lijst en hoe je
        alles verwijdert.
      </p>

      <h2 id="feedback">Werkt iets niet?</h2>
      <p>
        De site wordt getest met alleen het toetsenbord, in lichte en donkere weergave, met minder beweging en op schermen vanaf
        320 pixels breed, en er is een controlelijst om met de schermlezers NVDA en Orca te testen. Is iets voor jou moeilijk te
        gebruiken, meld het dan als issue op{" "}
        <a href="https://github.com/stefan123-physics/open-cosmology-en-nl/issues">GitHub</a>, zodat het kan worden verbeterd.
      </p>
    </div>
  );
}
