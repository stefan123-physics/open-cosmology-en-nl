"use client";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { langOfPath, NL_PREFIX, otherLanguageHref, type Lang } from "@/lib/i18n/lang";
import { dictionary } from "@/lib/i18n/dict";

/** localStorage key of the reader's chosen language (listed on the Privacy page). */
export const LANGUAGE_KEY = "site-language";

/** The same page in the other language; /wonder has no Dutch page (D13), so its Dutch button goes to /nl. */
function targetOf(path: string, hash: string): string {
  if (path === "/wonder" || path.startsWith("/wonder/")) return NL_PREFIX;
  return otherLanguageHref(path) + hash;
}

/**
 * "NL / EN" (docs/DUTCH-PLAN.md §3.2): in the header link row, the phone menu and the slim bar. It names the other
 * language in that language, so a reader who cannot read this page still recognises it, and remembers the choice.
 */
export function LanguageButton({ className }: { className?: string }) {
  const pathname = usePathname() ?? "/";
  const lang = langOfPath(pathname);
  const other: Lang = lang === "nl" ? "en" : "nl";
  const t = dictionary(lang);
  // The #section is only known in the browser; the first render (and the server's) links to the page itself.
  const [hash, setHash] = useState("");
  useEffect(() => {
    const read = () => setHash(window.location.hash);
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [pathname]);

  const remember = () => {
    try {
      localStorage.setItem(LANGUAGE_KEY, other);
    } catch {}
  };

  return (
    <Link
      href={targetOf(pathname, hash)}
      className={["lang-button", className].filter(Boolean).join(" ")}
      lang={other}
      hrefLang={other}
      aria-label={t["lang.otherLabel"]}
      title={t["lang.otherLabel"]}
      onClick={remember}
    >
      <span aria-hidden="true">{t["lang.other"]}</span>
    </Link>
  );
}
