"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Module scope, so the animation plays once per page load, not once per visit. */
let hasPlayed = false;

/**
 * A list whose CSS animation starts when it scrolls into view. `data-state` is
 * unset until the browser confirms it can observe the list, so the items stay
 * visible without JavaScript: "waiting" hides them, "playing" animates them.
 */
export function PlayOnceList({
  children,
  className,
  labelledBy,
}: {
  children: ReactNode;
  className: string;
  labelledBy: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [state, setState] = useState<"waiting" | "playing">();

  useEffect(() => {
    const list = listRef.current;
    if (
      !list ||
      hasPlayed ||
      typeof window.IntersectionObserver !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.3) {
          setState("waiting");
          return;
        }
        hasPlayed = true;
        setState("playing");
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(list);
    return () => {
      observer.disconnect();
      // Next.js keeps a page it navigates away from. Without this, the browser
      // would restart the animation when the visitor comes back.
      setState(undefined);
    };
  }, []);

  return (
    <ul ref={listRef} className={className} data-state={state} aria-labelledby={labelledBy}>
      {children}
    </ul>
  );
}
