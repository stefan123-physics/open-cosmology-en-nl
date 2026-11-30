"use client";

import { useSyncExternalStore } from "react";

/**
 * The language of the page as `<html lang>` says it now ("en-US", "nl", …), kept up to date when it changes: a
 * browser translator (Chrome, Edge, Safari) sets it after translating, and the /nl head script sets it on Dutch
 * addresses. Read-aloud uses it for the utterance language and the voice (docs/DUTCH-PLAN.md §3.7).
 */
const read = () => document.documentElement.lang || "en-US";

function subscribe(onChange: () => void) {
  const obs = new MutationObserver(onChange);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => obs.disconnect();
}

export function useDocumentLang(): string {
  return useSyncExternalStore(subscribe, read, () => "en-US");
}
