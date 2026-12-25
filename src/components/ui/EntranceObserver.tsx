"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

const localTargetSelector = "[data-entrance], .section-heading";
const animationName = "entrance-reveal";
const animationDuration = 550;
const maximumStagger = 180;
const staggerInterval = 45;

export function EntranceObserver({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const stylesheetRef = useRef<HTMLStyleElement>(null);
  const [readyPathname, setReadyPathname] = useState<string | null>(null);

  useEffect(() => {
    let fallbackTimer: number | undefined;
    const setupTimer = window.setTimeout(initialize, 100);
    let observer: IntersectionObserver | undefined;
    const pendingTargets = new Set<HTMLElement>();
    const targetSelectors = new Map<HTMLElement, string>();
    const targetDelays = new Map<HTMLElement, number>();
    const targetRules = new Map<HTMLElement, CSSStyleRule>();
    const targetTimers = new Map<HTMLElement, number>();
    const targetListeners = new Map<HTMLElement, (event: AnimationEvent) => void>();
    const styleSheet = stylesheetRef.current?.sheet;

    function initialize() {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        typeof window.IntersectionObserver !== "function" ||
        !styleSheet
      ) {
        return;
      }

      const root = rootRef.current;
      if (!root) return;

      const targets = Array.from(
        root.querySelectorAll<HTMLElement>(localTargetSelector),
      );

      if (targets.length === 0) return;

      const observedTargets = new Set(targets);
      let observerResponded = false;
      for (let index = styleSheet.cssRules.length - 1; index >= 0; index -= 1) {
        styleSheet.deleteRule(index);
      }

      const selectorFor = (target: HTMLElement) => {
        const path: string[] = [];
        let current: HTMLElement | null = target;

        while (current && current !== root) {
          const parent: HTMLElement | null = current.parentElement;
          if (!parent) return null;
          const index = Array.from(parent.children).indexOf(current) + 1;
          path.unshift(`${current.tagName.toLowerCase()}:nth-child(${index})`);
          current = parent;
        }

        return current === root
          ? `#main-content[data-entrance-ready="true"] > ${path.join(" > ")}`
          : null;
      };

      const reveal = (target: HTMLElement, animate: boolean) => {
        if (!pendingTargets.delete(target)) return;
        observer?.unobserve(target);

        const selector = targetSelectors.get(target);
        if (!selector) return;
        if (pendingTargets.size === 0) observer?.disconnect();

        const delay = targetDelays.get(target) ?? 0;
        const ruleIndex = styleSheet.insertRule(
          animate
            ? `${selector} { animation: ${animationName} ${animationDuration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms both; }`
            : `${selector} { opacity: 1; translate: none; animation: none; }`,
          styleSheet.cssRules.length,
        );
        const rule = styleSheet.cssRules[ruleIndex];
        if (!(rule instanceof CSSStyleRule)) return;
        targetRules.set(target, rule);

        if (!animate) return;

        const finish = (event?: AnimationEvent) => {
          if (event && event.animationName !== animationName) return;

          rule.style.setProperty("opacity", "1");
          rule.style.setProperty("translate", "none");
          rule.style.setProperty("animation", "none");
          const timer = targetTimers.get(target);
          if (timer !== undefined) window.clearTimeout(timer);
          targetTimers.delete(target);

          const listener = targetListeners.get(target);
          if (listener) {
            target.removeEventListener("animationend", listener);
            target.removeEventListener("animationcancel", listener);
          }
          targetListeners.delete(target);
        };

        const listener = (event: AnimationEvent) => finish(event);
        targetListeners.set(target, listener);
        target.addEventListener("animationend", listener);
        target.addEventListener("animationcancel", listener);
        targetTimers.set(
          target,
          window.setTimeout(finish, animationDuration + delay + 100),
        );
      };

      observer = new IntersectionObserver(
        (entries) => {
          if (entries.length > 0 && !observerResponded) {
            observerResponded = true;
            if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
          }

          for (const entry of entries) {
            const target = entry.target;
            if (
              !entry.isIntersecting ||
              !(target instanceof HTMLElement) ||
              !pendingTargets.has(target)
            ) {
              continue;
            }

            reveal(target, true);
          }
        },
        { rootMargin: "0px 0px -32px 0px", threshold: 0 },
      );

      const groupTargets = new Map<HTMLElement, HTMLElement[]>();
      for (const target of targets) {
        const group = target.closest<HTMLElement>("[data-entrance-group]");
        if (!group) continue;

        let groupedTargets = groupTargets.get(group);
        if (!groupedTargets) {
          groupedTargets = Array.from(
            group.querySelectorAll<HTMLElement>(localTargetSelector),
          ).filter((groupedTarget) => observedTargets.has(groupedTarget));
          groupTargets.set(group, groupedTargets);
        }

        const index = groupedTargets.indexOf(target);
        const delay = Math.min(index * staggerInterval, maximumStagger);
        targetDelays.set(target, delay);
      }

      for (const target of targets) {
        const selector = selectorFor(target);
        if (!selector) continue;
        targetSelectors.set(target, selector);
        pendingTargets.add(target);
        observer.observe(target);
      }

      setReadyPathname(pathname);
      const onFocusIn = (event: FocusEvent) => {
        if (!(event.target instanceof Element)) return;
        const target = event.target.closest<HTMLElement>(localTargetSelector);
        if (target && observedTargets.has(target)) reveal(target, false);
      };
      root.addEventListener("focusin", onFocusIn);

      for (const target of targets) {
        if (target.matches(":focus-within")) reveal(target, false);
      }

      fallbackTimer = window.setTimeout(() => {
        if (!observerResponded) {
          pendingTargets.clear();
          observer?.disconnect();
          cleanupFocusListener();
          setReadyPathname(null);
        }
      }, 2500);

      cleanupFocusListener = () => root.removeEventListener("focusin", onFocusIn);
    }

    let cleanupFocusListener = () => {};

    return () => {
      window.clearTimeout(setupTimer);
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
      observer?.disconnect();
      cleanupFocusListener();

      for (const target of targetRules.keys()) {
        const timer = targetTimers.get(target);
        if (timer !== undefined) window.clearTimeout(timer);

        const listener = targetListeners.get(target);
        if (listener) {
          target.removeEventListener("animationend", listener);
          target.removeEventListener("animationcancel", listener);
        }
      }

      for (let index = styleSheet?.cssRules.length ?? 0; index > 0; index -= 1) {
        styleSheet?.deleteRule(index - 1);
      }
    };
  }, [pathname]);

  return (
    <div
      id="main-content"
      data-entrance-ready={readyPathname === pathname ? "true" : undefined}
      ref={rootRef}
    >
      {children}
      <style ref={stylesheetRef} />
    </div>
  );
}
