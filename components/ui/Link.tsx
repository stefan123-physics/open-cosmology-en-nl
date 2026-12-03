"use client";
import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * next/link that prefetches a page only once the reader shows they may open it (pointer over the link, a touch, or
 * keyboard focus), not as soon as the link scrolls into view (docs/VERCEL-USAGE.md). Next's default fetched the full
 * payload of every lesson, course and year linked from the visible part of a page: a course page or the menu alone
 * starts dozens of downloads the reader never uses, and each one is a request to Vercel. This is Next's own
 * "hover-triggered prefetch" pattern (node_modules/next/dist/docs/01-app/02-guides/prefetching.md). Use this, never
 * next/link directly (content:check does not enforce it; `grep -rn '"next/link"' app components` should list only
 * this file).
 */
export default function Link({ prefetch, onMouseEnter, onTouchStart, onFocus, ...props }: ComponentProps<typeof NextLink>) {
  const [intent, setIntent] = useState(false);
  return (
    <NextLink
      {...props}
      // An explicit prefetch={false} stays off; otherwise Next's default (null) from the first sign of intent.
      prefetch={prefetch === false ? false : intent ? (prefetch ?? null) : false}
      onMouseEnter={(e) => {
        setIntent(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setIntent(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setIntent(true);
        onFocus?.(e);
      }}
    />
  );
}
