"use client";

import { useEffect, useState } from "react";
import { getContactEnquiryHref } from "@/lib/enquiry";

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("#hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      className={visible ? "sticky-mobile-cta is-visible" : "sticky-mobile-cta"}
      href={getContactEnquiryHref()}
    >
      Talk to our team
    </a>
  );
}
