"use client";
import { useCallback, useRef, useState } from "react";
import { SpeakerIcon, useSpeech, VoicePanel } from "./SpeechProvider";
import { useDocumentLang } from "@/lib/i18n/use-document-lang";
import { useT } from "@/lib/i18n/use-lang";
import { fill } from "@/lib/i18n/dict";

/** "Listen to this page" with a quick voice switch and a settings popover. Used in page headers. */
export function ReadPageControls() {
  const s = useSpeech();
  const t = useT();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const lang = useDocumentLang();
  if (!s?.supported) return null;
  const reading = s.session?.scope === "page";
  const [a, b] = s.bothGenders ? [t["read.female"], t["read.male"]] : [t["read.higher"], t["read.lower"]];
  return (
    <div className="read-controls" data-noread>
      {reading ? (
        <button onClick={s.playing ? s.pause : s.resume}>{s.playing ? t["read.pause"] : t["read.resume"]}</button>
      ) : (
        <button onClick={s.readPage}>
          <SpeakerIcon /> {t["read.listenPage"]}
        </button>
      )}
      <div className="seg small" role="radiogroup" aria-label={t["read.voice"]}>
        <button role="radio" aria-checked={s.settings.style === "a"} className={s.settings.style === "a" ? "on" : ""} onClick={() => s.setSettings({ style: "a" })}>
          {a}
        </button>
        <button role="radio" aria-checked={s.settings.style === "b"} className={s.settings.style === "b" ? "on" : ""} onClick={() => s.setSettings({ style: "b" })}>
          {b}
        </button>
      </div>
      <button ref={toggleRef} className="secondary small" aria-expanded={open} onClick={() => setOpen(!open)}>
        {t["read.voiceSpeed"]}
      </button>
      {open && <VoicePanel ctx={s} lang={lang} onClose={close} toggleRef={toggleRef} />}
      <span className="read-hint muted small">{t["read.tip"]}</span>
    </div>
  );
}

/** Small ▶ button that reads the nearest section, worked example or callout. */
export function ReadSectionButton({ scope = "section, .worked-example, .callout", label }: { scope?: string; label?: string }) {
  const s = useSpeech();
  const t = useT();
  const ref = useRef<HTMLButtonElement>(null);
  if (!s?.supported) return null;
  return (
    <button
      ref={ref}
      type="button"
      className="read-section"
      data-noread
      aria-label={label ? fill(t["read.aloud"], { label }) : t["read.part"]}
      title={t["read.part"]}
      onClick={() => {
        const root = ref.current?.closest(scope);
        if (root) s.readRegion(root, label);
      }}
    >
      <SpeakerIcon />
    </button>
  );
}

/** Read "Symbols on this page": opens the list (it is folded away by default, and hidden text is not read), then
 *  reads each symbol's name, meaning and unit. "Listen to this page" leaves the list out. */
export function ReadSymbolsButton() {
  const s = useSpeech();
  const t = useT();
  const ref = useRef<HTMLButtonElement>(null);
  if (!s?.supported) return null;
  return (
    <button
      ref={ref}
      type="button"
      className="read-section"
      data-noread
      aria-label={fill(t["read.aloud"], { label: t["symbols.title"] })}
      title={t["read.symbols"]}
      onClick={() => {
        const root = ref.current?.closest(".page-symbols");
        if (!root) return;
        const details = root.querySelector("details");
        if (details) details.open = true;
        s.readRegion(root, t["symbols.title"]);
      }}
    >
      <SpeakerIcon />
    </button>
  );
}

/** Read "Words on this page" (components/PageTerms.tsx): opens the list, then reads each word and its meaning here.
 *  "Listen to this page" leaves the list out, and never reads definitions in the middle of the text. */
export function ReadTermsButton() {
  const s = useSpeech();
  const t = useT();
  const ref = useRef<HTMLButtonElement>(null);
  if (!s?.supported) return null;
  return (
    <button
      ref={ref}
      type="button"
      className="read-section"
      data-noread
      aria-label={fill(t["read.aloud"], { label: t["read.wordsTitle"] })}
      title={t["read.words"]}
      onClick={() => {
        const root = ref.current?.closest(".page-terms");
        if (!root) return;
        const details = root.querySelector("details");
        if (details) details.open = true;
        s.readRegion(root, t["read.wordsTitle"]);
      }}
    >
      <SpeakerIcon />
    </button>
  );
}

/** Header button: read the current page (any page on the site). */
export function HeaderListenButton() {
  const s = useSpeech();
  const t = useT();
  if (!s?.supported) return null;
  const active = !!s.session;
  return (
    <button
      className={`header-listen ${active ? "on" : ""}`}
      onClick={() => (active ? s.stop() : s.readPage())}
      aria-label={active ? t["read.stopLabel"] : t["read.pageLabel"]}
      title={active ? t["read.stopTitle"] : t["read.pageLabel"]}
    >
      <SpeakerIcon />
      <span className="hide-sm">{active ? t["read.stop"] : t["read.listen"]}</span>
    </button>
  );
}
