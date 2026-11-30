"use client";
import { useLang } from "@/lib/i18n/use-lang";
import { dictionary, fill } from "@/lib/i18n/dict";
import { useCallback, useEffect, useState } from "react";
import {
  loadManifest,
  noteSaved,
  offlineSupported,
  readMeta,
  refreshSaved,
  removeAll,
  savedPaths,
  savePages,
  storageUsedMb,
  type OfflineManifest,
  type OfflineMeta,
} from "@/lib/offline";

/** The "Offline" part of the Reading options panel: what is saved and from which version, save the whole site,
 *  update or remove the offline copies. */
export function OfflinePanel() {
  const [supported, setSupported] = useState(false);
  const lang = useLang();
  const t = dictionary(lang);
  const [manifest, setManifest] = useState<OfflineManifest | null>(null);
  const [meta, setMeta] = useState<OfflineMeta | null>(null);
  const [savedCount, setSavedCount] = useState(0);
  const [used, setUsed] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<[number, number]>([0, 0]);
  const [message, setMessage] = useState("");

  const refreshStatus = useCallback(async () => {
    setMeta(await readMeta());
    setSavedCount((await savedPaths()).size);
    setUsed(await storageUsedMb());
  }, []);

  useEffect(() => {
    if (!offlineSupported()) return;
    setSupported(true);
    loadManifest(navigator.onLine).then(setManifest).catch(() => {});
    refreshStatus();
    // The background refresh (components/offline/UpdateNotice.tsx) reports here.
    const on = (e: Event) => {
      const d = (e as CustomEvent).detail as { state: string; failed?: string[] };
      if (d.state === "start") setMessage(t["op.updating"]);
      else if (d.state === "done")
        setMessage(d.failed?.length ? t["op.updatePartly"] : t["op.updated"]);
      else setMessage(t["op.updateFailed"]);
      if (d.state !== "start") refreshStatus();
    };
    window.addEventListener("oc-offline-refresh", on);
    return () => window.removeEventListener("oc-offline-refresh", on);
  }, [refreshStatus]);

  if (!supported) {
    return (
      <p className="ro-note">
        Offline saving is available on the published site in browsers that support it. Pages you have opened may still be
        in your browser&apos;s cache.
      </p>
    );
  }

  const outdated = !!(meta && manifest && meta.version !== manifest.version);
  const savedOn = meta ? new Date(meta.savedAt).toLocaleDateString(lang === "nl" ? "nl-NL" : "en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

  const saveAll = async () => {
    if (!manifest) return;
    setBusy(true);
    setMessage("");
    // In the reader's language: on a Dutch page the /nl pages (docs/DUTCH-PLAN.md §3.9).
    const urls = [...new Set(lang === "nl" ? [...(manifest.shellNl ?? manifest.shell), ...manifest.courses.flatMap((c) => c.urlsNl ?? c.urls)] : [...manifest.shell, ...manifest.courses.flatMap((c) => c.urls)])];
    const phet = [...new Set(manifest.courses.flatMap((c) => c.phet))];
    const { failed } = await savePages(urls, phet, manifest.assets, (d, n) => setProgress([d, n]));
    if (!failed.length) await noteSaved(manifest.version);
    setBusy(false);
    await refreshStatus();
    setMessage(failed.length ? fill(t["op.saveFailed"], { n: failed.length }) : t["op.siteSaved"]);
  };
  const update = async () => {
    if (!manifest) return;
    setBusy(true);
    setMessage("");
    const { failed } = await refreshSaved(manifest, (d, t) => setProgress([d, t]));
    setBusy(false);
    await refreshStatus();
    setMessage(failed.length ? fill(t["op.refreshFailed"], { n: failed.length }) : t["op.upToDate"]);
  };
  const clear = async () => {
    await removeAll();
    await refreshStatus();
    setMessage(t["op.removed"]);
  };

  return (
    <div className="ro-offline">
      <p className="ro-note">
        {savedCount
          ? `${savedCount === 1 ? t["op.savedOne"] : fill(t["op.savedMany"], { n: savedCount })}${savedOn ? ` (${savedOn})` : ""}${
              outdated ? t["op.older"] : manifest ? t["op.current"] : ""
            }.`
          : t["op.oneAtATime"]}{" "}
        {t["op.deviceOnly"]}
        {used != null && fill(t["op.stored"], { mb: lang === "nl" ? String(used).replace(".", ",") : used })}
      </p>
      <div className="ro-offline-buttons">
        {outdated && (
          <button type="button" className="secondary small" onClick={update} disabled={busy}>
            {busy ? fill(t["op.updatingN"], { done: progress[0], total: progress[1] }) : t["op.update"]}
          </button>
        )}
        <button type="button" className="secondary small" onClick={saveAll} disabled={busy || !manifest}>
          {busy && !outdated ? fill(t["op.savingN"], { done: progress[0], total: progress[1] }) : manifest ? fill(t["op.saveAllMb"], { mb: lang === "nl" ? String(manifest.totalMb).replace(".", ",") : manifest.totalMb }) : t["op.saveAll"]}
        </button>
        <button type="button" className="secondary small" onClick={clear} disabled={busy}>
          {t["op.remove"]}
        </button>
      </div>
      <p className="ro-note">
        {t["op.voices"]}
      </p>
      <p className="ro-note" role="status" aria-live="polite">
        {busy ? t["offline.keepOpen"] : message}
      </p>
    </div>
  );
}
