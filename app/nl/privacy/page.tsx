import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import { shareMetadata } from "@/lib/share";

const DESCRIPTION =
  "Wat Open Cosmology opslaat (alleen op je eigen apparaat), wat de host vastlegt, en de ene voorleesinstelling die tekst naar elders kan sturen.";

export const metadata: Metadata = {
  title: "Privacy",
  description: DESCRIPTION,
  alternates: { languages: { en: "/privacy", nl: "/nl/privacy" } },
  ...shareMetadata("Privacy", DESCRIPTION, "website"),
};

/**
 * The Privacy page in Dutch (Account A's translation, for Account B to check: docs/DUTCH-PLAN.md §7.5). It says the
 * same as app/privacy/page.tsx, section by section with the same ids: change both together, and keep both in step with
 * the code listed there.
 */
export default function DutchPrivacy() {
  return (
    <div className="page-narrow prose">
      <h1>Privacy</h1>
      <p className="lead">
        Open Cosmology heeft geen accounts, geen cookies, geen advertenties en geen tracking of bezoekersstatistieken. Wat de
        site voor je onthoudt, blijft in je eigen browser.
      </p>

      <h2 id="on-your-device">Wat er op je apparaat wordt opgeslagen</h2>
      <p>
        Dit wordt bewaard in de opslag die je browser voor deze site heeft. Het wordt nooit naar de site of naar iemand anders
        gestuurd.
      </p>
      <ul>
        <li>
          <strong>Je studievoortgang</strong>: welke lessen je als bestudeerd hebt gemarkeerd, je beste quizscores en de laatste
          les die je opende (voor &ldquo;Ga verder waar je gebleven was&rdquo;). Bij opgavensets houdt hetzelfde overzicht
          per antwoordvak ook bij hoe vaak je het probeerde, of je antwoord goed was, of je eerst de uitwerking opende en hoe je
          je eigen werk beoordeelde; samen geeft dat je score. De antwoorden die je typt, worden zelf niet bewaard.
        </li>
        <li>
          <strong>Je voortgang met flitskaarten</strong>: voor elke flitskaart die je hebt beoordeeld, wanneer hij weer aan de
          beurt is en hoe goed je hem kende (voor het gespreide herhalen op <Link href="/nl/review">Herhalen</Link>).
        </li>
        <li>
          <strong>Mijn woorden</strong>: de woorden uit de woordenlijst die je hebt bewaard met de ster ☆ (&ldquo;Save to
          my words&rdquo; in Engelse lessen), elk met de datum waarop je het bewaarde. Ze staan op de pagina{" "}
          <Link href="/nl/glossary">Woordenlijst</Link> en als flitskaarten op <Link href="/nl/review">Herhalen</Link>. Welke
          woorden je opzoekt, wordt nergens vastgelegd.
        </li>
        <li>
          <strong>Je leesopties</strong>: tekstgrootte, regelafstand, lettertype, contrast, regellengte, het markeren van
          links, animaties, focusmodus, of sneltoetsen van één toets aan staan, en welke moeilijke woorden in lessen gemarkeerd
          worden.
        </li>
        <li>
          <strong>Voorleesinstellingen</strong>: de stem, de snelheid en vergelijkbare keuzes.
        </li>
        <li>
          <strong>Lichte of donkere weergave</strong>, als je die met de themaknop hebt gekozen.
        </li>
        <li>
          <strong>Je taal</strong> (Engels of Nederlands), als je die met de knop NL / EN hebt gekozen (sleutel{" "}
          <code>site-language</code>). Het adres van de pagina zegt al in welke taal je leest; dit onthoudt alleen je keuze. Staat
          je browser op Nederlands en heb je nog niet gekozen, dan vraagt de Engelse startpagina één keer of je liever Nederlands
          leest; je antwoord wordt in dezelfde sleutel bewaard.
        </li>
        <li>
          <strong>Offline kopieën</strong>: vakken die je voor offline gebruik hebt bewaard, en kopieën van de laatste 60
          pagina&apos;s die je opende (die waren toch al gedownload, en zo kun je ze zonder verbinding teruglezen). Een klein
          script op de achtergrond (een service worker) toont ze als je offline bent en houdt bewaarde kopieën bij.
        </li>
        <li>
          Alleen voor de huidige browsersessie: of je de melding &ldquo;nieuwe versie beschikbaar&rdquo; hebt weggeklikt.
        </li>
      </ul>

      <h2 id="removing">Het verwijderen</h2>
      <ul>
        <li>
          Studievoortgang: &ldquo;Wis mijn voortgang&rdquo; op de <Link href="/nl">startpagina</Link>.
        </li>
        <li>
          Voortgang met flitskaarten: &ldquo;Voortgang van flitskaarten wissen&rdquo; op <Link href="/nl/review">Herhalen</Link>. Op dezelfde pagina kun je je voortgang naar een bestand exporteren en weer importeren; het bestand wordt in je browser
          gemaakt en gelezen en nooit geüpload.
        </li>
        <li>
          Mijn woorden: de verwijderknop naast elk woord onder &ldquo;Mijn woorden&rdquo; op de pagina{" "}
          <Link href="/nl/glossary">Woordenlijst</Link>, of de ★ naast een woord. Ze gaan mee als je je voortgang op Herhalen
          exporteert.
        </li>
        <li>Leesopties: &ldquo;Alles terugzetten&rdquo; in Leesopties (de knop &ldquo;Aa&rdquo;).</li>
        <li>Offline kopieën: &ldquo;Offline kopieën verwijderen&rdquo; in Leesopties.</li>
        <li>Alles tegelijk: wis de gegevens van deze site in de instellingen van je browser.</li>
      </ul>

      <h2 id="nothing-else">Niets van andere sites geladen</h2>
      <p>
        Lettertypen, formules, grafieken, zoeken, de PhET-simulaties en de portretten op de pagina Mensen komen allemaal van
        deze site zelf, dus het openen van een pagina neemt geen contact op met een ander bedrijf. De portretten zijn kopieën
        van afbeeldingen uit Wikimedia Commons die publiek domein zijn of een open licentie hebben, bewaard op deze site; de
        pagina linkt naar de bron van elke afbeelding, maar je browser gaat daar alleen heen als je klikt. Links naar andere sites (MIT OpenCourseWare, PhET, arXiv, GitHub, de profielen op LinkedIn, X en GitHub in de voettekst en
        andere) worden alleen gevolgd als je erop klikt, en ze openen in een nieuw tabblad zonder de andere site te vertellen
        van welke pagina je kwam; voor die sites gelden dan hun eigen privacyregels.
      </p>
      <p>
        Zoeken gebeurt helemaal in je browser. Als je zoekt, downloadt de browser kleine delen van de eigen zoekindex van deze
        site (uit <code>/pagefind-nl/</code> op Nederlandse pagina&apos;s, <code>/pagefind/</code> op Engelse) en doorzoekt ze op
        je apparaat. Wat je typt, wordt naar geen enkele server gestuurd; elk deel beslaat een reeks woorden, dus de host van
        deze site kan hooguit zien welk deel van de index nodig was. De gebruikte delen worden met de andere bestanden van de
        site in de cache van je browser bewaard, en als je de site voor offline gebruik bewaart, wordt de hele index bewaard
        zodat je ook offline kunt zoeken. &ldquo;Offline kopieën verwijderen&rdquo; wist ze.
      </p>

      <h2 id="read-aloud">Voorleesstemmen</h2>
      <p>
        Voorlezen gebruikt de stemmen van je eigen browser en apparaat. De meeste werken op het apparaat zelf, maar sommige
        onlinestemmen, zoals de &ldquo;Google&rdquo;-stemmen in Chrome en de &ldquo;Online&rdquo;-stemmen in Microsoft Edge,
        sturen de voorgelezen tekst naar Google of Microsoft om het geluid te maken. Wil je dat er geen tekst je apparaat
        verlaat, kies dan in de voorleesinstellingen een stem zonder &ldquo;Google&rdquo; of &ldquo;Online&rdquo; in de naam.
      </p>

      <h2 id="hosting">Hosting</h2>
      <p>
        De site wordt gehost door <a href="https://vercel.com">Vercel</a>. Zoals elke webhost legt Vercel technische gegevens
        over elk verzoek vast (zoals het IP-adres, de opgevraagde pagina, het tijdstip en de browser) om de site te leveren en
        tegen misbruik te beschermen. Open Cosmology gebruikt die gegevens niet om bezoekers te herkennen of te volgen. Zie{" "}
        <a href="https://vercel.com/legal/privacy-policy">het privacybeleid van Vercel</a> (Engels) voor hoe Vercel ermee omgaat.
      </p>

      <h2 id="feedback">Fouten melden en andere feedback</h2>
      <p>
        Fouten en suggesties worden verzameld als issues op{" "}
        <a href="https://github.com/stefan123-physics/open-cosmology-en-nl/issues">GitHub</a>. Issues daar zijn openbaar en vragen
        een GitHub-account; het privacybeleid van GitHub zelf is van toepassing. Zet alsjeblieft geen persoonlijke gegevens in
        een issue.
      </p>

      <h2 id="changes">Wijzigingen</h2>
      <p>
        Als de site ooit iets anders gaat opslaan of versturen, bijvoorbeeld bezoekersstatistieken zonder cookies, staat dat
        eerst op deze pagina. Laatst bijgewerkt op 19 november 2026.
      </p>
    </div>
  );
}
