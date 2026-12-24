"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { primaryNavigation } from "@/data/navigation";
import { credentials } from "@/data/credentials";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const closeOnWideScreen = () => {
      if (window.innerWidth > 760) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("resize", closeOnWideScreen);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("resize", closeOnWideScreen);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container header-content">
        <Logo />
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="primary-navigation"
          className={open ? "primary-navigation is-open" : "primary-navigation"}
          aria-label="Primary navigation"
        >
          {primaryNavigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          {credentials.length > 0 && (
            <Link href="/credentials" onClick={() => setOpen(false)}>Credentials</Link>
          )}
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </nav>
        <ButtonLink className="header-cta" href="/contact">
          Talk to our team
        </ButtonLink>
      </div>
    </header>
  );
}
