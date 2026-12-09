import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, EB_Garamond, Lexend, Source_Serif_4 } from "next/font/google";
import localFont from "next/font/local";
import "katex/dist/katex.min.css";
import "./globals.css";
// The High School's colours, only under html[data-site="highschool"] (/highschool pages); after globals.css on purpose.
import "./theme-highschool.css";
import { SiteSection } from "@/components/SiteSection";
import { SITE_SECTION_SCRIPT } from "@/lib/site-section";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SpeechProvider } from "@/components/speech/SpeechProvider";
import { HeaderListenButton } from "@/components/speech/ReadButtons";
import { Search } from "@/components/Search";
import { SITE_URL } from "@/lib/site-url";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter, SiteTopBand } from "@/components/SiteChrome";
import { RegisterSW } from "@/components/offline/RegisterSW";
import { UpdateNotice } from "@/components/offline/UpdateNotice";
import { getSite, yearHref } from "@/lib/content";
import { localYear } from "@/lib/course-nl";
import { ReadingOptions } from "@/components/a11y/ReadingOptions";
import { READING_OPTIONS_SCRIPT } from "@/lib/reading-options";
import { Shortcuts } from "@/components/a11y/Shortcuts";
import { ScrollReset } from "@/components/ScrollReset";
import { FocusMode } from "@/components/a11y/FocusMode";
import { SlimBar } from "@/components/SlimBar";
import { BackToTop } from "@/components/BackToTop";
import { Toaster } from "@/components/ui/Toast";

// Classical typefaces, self-hosted by Next.js at build time (no requests to Google from visitors).
const display = EB_Garamond({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Source_Serif_4({ subsets: ["latin"], variable: "--font-body", display: "swap" });
// Reading-option fonts: only downloaded when a reader chooses them.
const hyperlegible = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-hyperlegible", display: "swap", preload: false });
const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend", display: "swap", preload: false });
// Fallback for maths symbols in plain text (⟨ ⟩ ∇ ⊗ ∫ …) that the text fonts lack, so they never show as boxes on
// systems without a symbol font. Noto Sans Math (SIL OFL 1.1, app/fonts/README.md), limited by unicode-range to the
// maths blocks so that ordinary text and arrows such as → keep their usual fonts and the file is only downloaded on
// pages that use such a symbol. Listed after the text fonts in globals.css (--font-math-fallback).
const mathFallback = localFont({
  src: "./fonts/NotoSansMath-Regular.woff2",
  variable: "--font-math-fallback",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+2200-22FF, U+27C0-27EF, U+2980-29FF, U+2A00-2AFF" }],
});
// Superscripts and subscripts typed in text (m·s⁻¹, 10⁻¹⁸, H₀): Google serves Source Serif 4 only up to U+206F, so
// these came from a fallback font beside Source Serif's own ¹ ² ³. OC Superscripts is Source Serif 4's U+2070-209F
// block, variable 200-900, with ⁺ ⁻ ⁼ ₊ ₋ ₌ (which the font lacks) derived from its own + − =; built by
// scripts/build-superscript-font.py (app/fonts/README.md). Listed right after the serif text fonts in globals.css.
const superscripts = localFont({
  src: "./fonts/OCSuperscripts.woff2",
  variable: "--font-superscripts",
  weight: "200 900",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+2070-209F" }],
});
// The same for the sans reading fonts: Atkinson Hyperlegible has only ¹ ² ³ ⁴ and Lexend no ⁺ ⁻ ⁼, brackets or
// letters, and Google's "latin" files leave out U+2070-209F. Each keeps its own superscripts where it has them; the
// rest are drawn from its own full-size glyphs, matched in size and weight to its ¹ ² ³ ⁴. Built by
// scripts/build-sans-superscripts.py; listed right after each reading font in globals.css.
const superscriptsLegible = localFont({
  src: [
    { path: "./fonts/OCSuperscriptsLegible-400.woff2", weight: "400" },
    { path: "./fonts/OCSuperscriptsLegible-700.woff2", weight: "700" },
  ],
  variable: "--font-superscripts-legible",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+2070-209F" }],
});
const superscriptsDyslexia = localFont({
  src: [
    { path: "./fonts/OCSuperscriptsDyslexia-400.woff2", weight: "400" },
    { path: "./fonts/OCSuperscriptsDyslexia-700.woff2", weight: "700" },
  ],
  variable: "--font-superscripts-dyslexia",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+2070-209F" }],
});

const description =
  "A free, open path to modern cosmology, from a High School course for beginners through a university programme rewritten from MIT OpenCourseWare: from vectors and motion to the expanding universe, the CMB, inflation, dark matter and dark energy.";

// Icons (app/favicon.ico, icon.svg, apple-icon.png) and share images (app/opengraph-image.png,
// twitter-image.png) are picked up from the app folder automatically; regenerate them with `npm run icons`.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Open Cosmology", template: "%s · Open Cosmology" },
  description,
  applicationName: "Open Cosmology",
  appleWebApp: { capable: true, title: "Cosmology", statusBarStyle: "black-translucent" },
  openGraph: {
    type: "website",
    siteName: "Open Cosmology",
    title: "Open Cosmology",
    description,
    locale: "en",
  },
  twitter: { card: "summary_large_image", title: "Open Cosmology", description },
};

export const viewport: Viewport = {
  // Lets the page use the whole screen so the safe-area insets are known (globals.css "Installed on an iPhone").
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f3ea" },
    { media: "(prefers-color-scheme: dark)", color: "#10141d" },
  ],
};

// Applies a saved theme before paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const site = getSite();
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hyperlegible.variable} ${lexend.variable} ${mathFallback.variable} ${superscripts.variable} ${superscriptsLegible.variable} ${superscriptsDyslexia.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + SITE_SECTION_SCRIPT + READING_OPTIONS_SCRIPT }} />
      </head>
      <body>
        <SpeechProvider>
          <SiteTopBand />
          <SiteHeader
            years={site.years.map((y) => ({
              number: y.number,
              short: y.short ?? y.title,
              // The Dutch subtitle where it is translated (lib/course-nl.ts); the header picks by the page's address.
              shortNl: (() => {
                const nl = localYear(y, "nl");
                const lang = y.short !== undefined ? nl.textLang.short : nl.textLang.title;
                return lang === "nl" ? (nl.short ?? nl.title) : undefined;
              })(),
              // A year with a single course (Year IV: 8.286) links straight to that course.
              href: y.courses.length === 1 ? y.courses[0].href : yearHref(y.number),
              rowHref: yearHref(y.number),
            }))}
            tools={[
              { id: "tool.reading", node: <ReadingOptions /> },
              { id: "tool.search", node: <Search /> },
              { id: "tool.listen", node: <HeaderListenButton /> },
              { id: "tool.theme", node: <ThemeToggle /> },
            ]}
          />
          <main id="main">{children}</main>
          <ScrollReset />
          <SiteSection />
          <FocusMode />
          <SlimBar />
          <BackToTop />
          <Toaster />
          <Shortcuts />
          <RegisterSW />
          <UpdateNotice />
          <SiteFooter
            years={site.years.map((y) => {
              const nl = localYear(y, "nl");
              return { number: y.number, title: y.title, titleNl: nl.textLang.title === "nl" ? nl.title : undefined, href: yearHref(y.number) };
            })}
          />
        </SpeechProvider>
      </body>
    </html>
  );
}
