import type { Dict } from "./en";

/**
 * The interface texts in Dutch (docs/DUTCH-PLAN.md §3.6). Typed as `Dict`: a key missing here, or one that en.ts does
 * not have, fails the type check. First drafts by Account A (2026-11-30); Account B checks and translates this file
 * (DUTCH-PLAN.md §7.5), following docs/nl/STIJL.md ("je", no abbreviations, no em dashes).
 */
export const nl: Dict = {
  "skip.content": "Naar de inhoud",
  "band.beta": "Bèta",
  "band.betaTitle": "De site is nieuw: er kunnen nog fouten in staan. Verbeteringen zijn welkom.",
  "band.free": "Gratis lesmateriaal",
  "band.rewritten": "Herschreven naar MIT OpenCourseWare",

  "brand.home": "Open Cosmology, startpagina",
  "brand.motto": "Natuurkunde en kosmologie, van de middelbare school tot een masterjaar",
  "brand.mottoHighSchool": "De High School: natuurkunde vanaf de allereerste stap",
  "nav.main": "Hoofdmenu",
  "nav.menu": "Menu",
  "nav.home": "Start",
  "nav.programme": "Programma",
  "nav.cosmology": "Kosmologie",
  "nav.symbols": "Symbolen",
  "nav.glossary": "Woordenlijst",
  "nav.review": "Herhalen",
  "nav.about": "Over",
  "nav.wonder": "Wonder", // the page has no Dutch version (D13): its English name, marked lang="en"
  "nav.accessibility": "Toegankelijkheid",
  "tool.reading": "Lezen",
  "tool.search": "Zoeken",
  "tool.listen": "Luisteren",
  "tool.theme": "Thema",

  // Provisional until the owner decides (STIJL.md, open questions): "High School" kept, "Jaar I" … "Jaar V".
  "year.highSchool": "High School",
  "year.prefix": "Jaar",

  "lang.other": "EN",
  "lang.otherName": "English",
  "lang.otherLabel": "This page in English",

  "footer.about":
    "Een gratis programma zonder winstoogmerk in natuurkunde, op weg naar kosmologie: een High School-cursus voor beginners, vier bachelorjaren en een masterjaar, de universitaire jaren herschreven naar de colleges van MIT OpenCourseWare.",
  "footer.programme": "Het programma",
  "footer.information": "Informatie",
  "footer.aboutProgramme": "Over het programma",
  "footer.symbols": "Symbolen en notatie",
  "footer.glossary": "Woordenlijst met moeilijke woorden",
  "footer.wonder": "Wonder (Engelstalig)",
  "footer.sources": "Bronnen en controle",
  "footer.licence": "Licentie",
  "footer.privacy": "Privacy",
  "footer.accessibility": "Toegankelijkheid",
  "footer.colophonBefore": "De inhoud van de site valt onder",
  "footer.colophonMiddle": ". Het lesmateriaal is herschreven naar",
  "footer.colophonAfter": "; MIT steunt deze site niet officieel.",
  "footer.beta":
    "Open Cosmology is een bètaversie. Elke pagina wordt vergeleken met haar bron en de getallen worden nagerekend, maar er kunnen nog fouten in staan. Vind je er een, gebruik dan “Meld een fout” onderaan de les.",
  "footer.betaLink": "Hoe pagina's worden gecontroleerd",
  "footer.version": "Versie",
  "footer.versionLocal": "Versie: lokale build",

  "lesson.breadcrumb": "Kruimelpad",
  "lesson.sourceHighSchool": "Hoofdbron van les {n}",
  "lesson.sourceTextbook": "Volgt {book}, {unit} {n}",
  "lesson.sourceMit": "Volgt MIT {course}, {unit} {n}",
  "lesson.sourceSubHighSchool": "Alle bronnen staan onderaan de pagina",
  "lesson.sourceSubTextbook": "Open studieboek van {authors} ({publisher}, {year}), gratis te lezen (Engelstalig)",
  "lesson.sourceSubMit": "Op MIT OpenCourseWare (Engelstalig): het college en de teksten erbij",
  "lesson.draft": "Concept · wacht op controle",
  "lesson.draftTitle": "Nog niet bevestigd door de controle tegen de bron",
  "lesson.prereqs": "Dit heb je eerst nodig",
  "lesson.planned": "{where} · komt nog, nog niet geschreven",
  "lesson.fullPath": "Volledig leespad ({n} pagina's)",
  "lesson.leadsTo": "Waar dit naartoe leidt",
  "lesson.inCosmology": "In de kosmologie",
  "lesson.moreCosmology": "Nog {n} kosmologiepagina's die hierop voortbouwen",
  "lesson.pagePlannedWhy": "Pagina gepland · {why}",
  "lesson.pagePlanned": "Pagina gepland: gaat naar het vakoverzicht",
  "lesson.buildOn": "Pagina's die hierop voortbouwen",
  "lesson.practise": "Oefenen",
  "lesson.practiseSet": "Oefenen: {set}",
  "lesson.prevNext": "Vorige en volgende pagina",
  "lesson.prev": "Vorige les",
  "lesson.prevSet": "Vorige: opgavenset",
  "lesson.next": "Volgende les",
  "lesson.nextSet": "Volgende: opgavenset",
  "lesson.report": "Meld een fout op deze pagina",
  "lesson.reportSub": "Opent een nieuwe melding op GitHub met deze pagina al ingevuld (je hebt een GitHub-account nodig; meldingen zijn openbaar)",
  "set.name": "Opgavenset {n}",

  "unit.Lecture": "college",
  "unit.Lesson": "les",
  "unit.Section": "paragraaf",
  "unit.Chapter": "hoofdstuk",
  "unit.Session": "sessie",
};
