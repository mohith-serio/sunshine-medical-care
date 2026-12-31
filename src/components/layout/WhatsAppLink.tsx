"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/** A site-wide WhatsApp link that opens the blood donation message on the RedBoon page. */
export function WhatsAppLink({
  className,
  href,
  redBoonHref,
  children,
}: {
  className: string;
  href: string;
  redBoonHref: string;
  children: ReactNode;
}) {
  const isRedBoon = usePathname() === "/redboon";

  return (
    <a
      className={className}
      href={isRedBoon ? redBoonHref : href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sunshine Medical Care on WhatsApp (opens in a new tab)"
    >
      {children}
    </a>
  );
}
