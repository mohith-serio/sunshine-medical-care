"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getContactEnquiryHref } from "@/lib/enquiry";

export function StickyMobileCTA() {
  const pathname = usePathname();
  const [heroPassed, setHeroPassed] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    if (pathname === "/contact") return;

    const hero = document.querySelector("#hero");
    const contact = document.querySelector("#contact");
    const footer = document.querySelector("#footer");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const heroObserver = new IntersectionObserver(
        ([entry]) => setHeroPassed(!entry.isIntersecting),
        { threshold: 0.05 },
      );
      heroObserver.observe(hero);
      observers.push(heroObserver);
    }

    const blockedElements = [contact, footer].filter((element): element is Element => Boolean(element));
    let blockedByContact = false;
    let blockedByFooter = false;
    for (const element of blockedElements) {
      const observer = new IntersectionObserver(([entry]) => {
        if (element === contact) blockedByContact = entry.isIntersecting;
        if (element === footer) blockedByFooter = entry.isIntersecting;
        setBlocked(blockedByContact || blockedByFooter);
      }, { threshold: 0 });
      observer.observe(element);
      observers.push(observer);
    }

    return () => observers.forEach((observer) => observer.disconnect());
  }, [pathname]);

  if (pathname === "/contact") return null;
  const visible = heroPassed && !blocked;

  return (
    <a
      className={visible ? "sticky-mobile-cta is-visible" : "sticky-mobile-cta"}
      href={getContactEnquiryHref()}
    >
      Talk to our team
    </a>
  );
}
