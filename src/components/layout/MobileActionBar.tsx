"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** The phone-only bar. On the homepage it steps aside while the hero buttons are on screen. */
export function MobileActionBar({ children }: { children: ReactNode }) {
  const isHomepage = usePathname() === "/";

  // Remounting forgets the last scroll position when the visitor returns to the homepage.
  return isHomepage ? (
    <HomepageBar key="homepage">{children}</HomepageBar>
  ) : (
    <div className="mobile-action-bar" role="group" aria-label="Quick actions">
      {children}
    </div>
  );
}

function HomepageBar({ children }: { children: ReactNode }) {
  // "initial" hides the bar only when JavaScript is available to show it again.
  const [hidden, setHidden] = useState<"initial" | "true" | "false">("initial");

  useEffect(() => {
    const heroActions = document.querySelector("[data-hero-actions]");
    if (!heroActions) return;

    // Buttons behind the sticky header count as scrolled out of view.
    const headerHeight = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
    const observer = new IntersectionObserver(
      (entries) => setHidden(entries[entries.length - 1].isIntersecting ? "true" : "false"),
      { rootMargin: `-${headerHeight}px 0px 0px 0px` },
    );
    observer.observe(heroActions);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="mobile-action-bar"
      role="group"
      aria-label="Quick actions"
      data-hidden={hidden}
    >
      {children}
    </div>
  );
}
