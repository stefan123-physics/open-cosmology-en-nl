"use client";
import { useEffect, useState } from "react";
import { loadManifest, noteSaved, offlineSupported, removePages, savedPaths, savePages, type OfflineCourse } from "@/lib/offline";
import { useLang } from "@/lib/i18n/use-lang";
import { dictionary, fill } from "@/lib/i18n/dict";

/** "Save this course for offline" on a course page. Hidden where offline saving is not available. */
export function SaveCourse({ courseId }: { courseId: string }) {
  const [course, setCourse] = useState<OfflineCourse | null>(null);
  const [shared, setShared] = useState<{ files: string[]; mb: number; version: string }>({ files: [], mb: 0, version: "" });
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [progress, setProgress] = useState<[number, number]>([0, 0]);
  const [message, setMessage] = useState("");
  // On a Dutch course page the Dutch addresses are saved (docs/DUTCH-PLAN.md §3.9).
  const lang = useLang();
  const t = dictionary(lang);
  /** 37.6 in English, 37,6 in Dutch. */
  const decimal = (x: number) => (lang === "nl" ? String(x).replace(".", ",") : String(x));
  const urlsOf = (c: OfflineCourse) => (lang === "nl" && c.urlsNl ? c.urlsNl : c.urls);

  // On a first visit the service worker takes control a moment after the page loads: check again then.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const on = () => setReady(true);
    navigator.serviceWorker.addEventListener("controllerchange", on);
    return () => navigator.serviceWorker.removeEventListener("controllerchange", on);
  }, []);

  useEffect(() => {
    if (!offlineSupported()) return;
    let alive = true;
    (async () => {
      try {
        const m = await loadManifest();
        const c = m.courses.find((x) => x.id === courseId) ?? null;
        if (!alive || !c) return;
        setCourse(c);
        setShared({ files: m.assets, mb: m.sharedMb, version: m.version });
        const saved = await savedPaths();
        if (alive && urlsOf(c).every((u) => saved.has(u))) setState("saved");
      } catch {
        /* stay hidden */
      }
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, ready, lang]);

  if (!course) return null;

  const save = async () => {
    setState("saving");
    setMessage("");
    const { failed } = await savePages(urlsOf(course), course.phet, shared.files, (d, n) => setProgress([d, n]));
    if (failed.length) {
      setState("error");
      setMessage(fill(t["offline.failed"], { n: failed.length }));
    } else {
      await noteSaved(shared.version);
      setState("saved");
      setMessage(t["offline.saved"]);
    }
  };
  const remove = async () => {
    await removePages(urlsOf(course));
    setState("idle");
    setMessage(t["offline.removed"]);
  };

  return (
    <div className="offline-save" data-noread>
      {state === "saved" ? (
        <>
          <span className="offline-status">{t["offline.savedStatus"]}</span>
          <button type="button" className="secondary small" onClick={save}>
            {t["offline.update"]}
          </button>
          <button type="button" className="secondary small" onClick={remove}>
            {t["offline.remove"]}
          </button>
        </>
      ) : (
        <button type="button" className="secondary small" onClick={save} disabled={state === "saving"}>
          {state === "saving"
            ? fill(t["offline.saving"], { done: progress[0], total: progress[1] })
            : fill(t[course.phet.length ? "offline.saveWithSims" : "offline.save"], { mb: decimal(Math.round((course.mb + shared.mb) * 10) / 10) })}
        </button>
      )}
      <span className="offline-message" role="status" aria-live="polite">
        {state === "saving" ? t["offline.keepOpen"] : message}
      </span>
    </div>
  );
}
