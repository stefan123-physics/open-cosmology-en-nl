/**
 * The site's interface texts in English (docs/DUTCH-PLAN.md §3.6). The Dutch file (nl.ts) must have exactly these
 * keys: its type is `Dict`, so a missing or extra key fails the type check. Lesson text is not here (content-nl/).
 * Keys are grouped by where the text appears. No imports: server and client code both use this file.
 */
export const en = {
  // Root layout
  "skip.content": "Skip to content",
  "band.beta": "Beta",
  "band.betaTitle": "The site is new: mistakes can remain. Corrections are welcome.",
  "band.free": "Free courseware",
  "band.rewritten": "Rewritten from MIT OpenCourseWare",

  // Header and phone menu (components/SiteHeader.tsx)
  "brand.home": "Open Cosmology, home",
  "brand.motto": "Physics & cosmology, from high school to a graduate year",
  "brand.mottoHighSchool": "The High School: physics from the very first step",
  "nav.main": "Main",
  "nav.menu": "Menu",
  "nav.home": "Home",
  "nav.programme": "Programme",
  "nav.cosmology": "Cosmology",
  "nav.symbols": "Symbols",
  "nav.glossary": "Glossary",
  "nav.review": "Review",
  "nav.about": "About",
  "nav.wonder": "Wonder",
  "nav.accessibility": "Accessibility",
  "tool.reading": "Reading",
  "tool.search": "Search",
  "tool.listen": "Listen",
  "tool.theme": "Theme",

  // Years (lib/roman.ts yearName). "High School" and the year names in Dutch wait for the owner (STIJL.md, open questions).
  "year.highSchool": "High School",
  "year.prefix": "Year",

  // The language button (docs/DUTCH-PLAN.md §3.2): it names the *other* language, in that language.
  "lang.other": "NL",
  "lang.otherName": "Nederlands",
  "lang.otherLabel": "Deze pagina in het Nederlands",

  // Footer
  "footer.about":
    "A free, non-commercial programme in physics leading to cosmology: a High School course for beginners, four undergraduate years and a graduate year, the university years rewritten from the lectures of MIT OpenCourseWare.",
  "footer.programme": "The Programme",
  "footer.information": "Information",
  "footer.aboutProgramme": "About the programme",
  "footer.symbols": "Symbols and notation",
  "footer.glossary": "Glossary of difficult words",
  "footer.wonder": "Wonder",
  "footer.sources": "Sources & review",
  "footer.licence": "Licence",
  "footer.privacy": "Privacy",
  "footer.accessibility": "Accessibility",
  "footer.colophonBefore": "Site content licensed",
  "footer.colophonMiddle": ". Course material rewritten from",
  "footer.colophonAfter": "; MIT does not endorse this site.",
  "footer.beta":
    "Open Cosmology is in beta. Every page is checked against its source and its numbers are recomputed, but mistakes can remain. If you find one, please use “Report a mistake” at the end of the lesson.",
  "footer.betaLink": "How pages are checked",
  "footer.version": "Version",
  "footer.versionLocal": "Version: local build",

  // Lesson page (components/lesson/LessonPage.tsx). {placeholders} are filled by fill() in lib/i18n/dict.ts.
  "lesson.breadcrumb": "Breadcrumb",
  "lesson.sourceHighSchool": "Main source of lesson {n}",
  "lesson.sourceTextbook": "Follows {book}, {unit} {n}",
  "lesson.sourceMit": "Follows MIT {course} {unit} {n}",
  "lesson.sourceSubHighSchool": "Every source is listed at the end of the page",
  "lesson.sourceSubTextbook": "Open textbook by {authors} ({publisher}, {year}), free to read",
  "lesson.sourceSubMit": "On MIT OpenCourseWare: the lecture and its readings",
  "lesson.draft": "Draft · awaiting review",
  "lesson.draftTitle": "Not yet confirmed by the review against its source",
  "lesson.prereqs": "You need this first",
  "lesson.planned": "{where} · coming, not written yet",
  "lesson.fullPath": "Full reading path ({n} pages)",
  "lesson.leadsTo": "Where this leads",
  "lesson.inCosmology": "In cosmology",
  "lesson.moreCosmology": "{n} more cosmology pages that build on this",
  "lesson.pagePlannedWhy": "Page planned · {why}",
  "lesson.pagePlanned": "Page planned: goes to the course overview",
  "lesson.buildOn": "Pages that build on this",
  "lesson.practise": "Practise",
  "lesson.practiseSet": "Practise: {set}",
  "lesson.prevNext": "Previous and next page",
  "lesson.prev": "Previous lesson",
  "lesson.prevSet": "Previous: problem set",
  "lesson.next": "Next lesson",
  "lesson.nextSet": "Next: problem set",
  "lesson.report": "Report a mistake on this page",
  "lesson.reportSub": "Opens a new issue on GitHub with this page already named (needs a GitHub account; issues are public)",
  "set.name": "Problem Set {n}",

  // Course units (_course.json "unit"), as a word in running text
  "unit.Lecture": "Lecture",
  "unit.Lesson": "Lesson",
  "unit.Section": "Section",
  "unit.Chapter": "Chapter",
  "unit.Session": "Session",
} as const;

export type DictKey = keyof typeof en;
export type Dict = Record<DictKey, string>;
