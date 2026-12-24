"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { primaryNavigation } from "@/data/navigation";
import { credentials } from "@/data/credentials";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnWideScreen = () => {
      if (window.innerWidth > 760) setOpen(false);
    };
    window.addEventListener("resize", closeOnWideScreen);
    return () => window.removeEventListener("resize", closeOnWideScreen);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-content">
        <Logo />
        <button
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
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          {credentials.length > 0 && (
            <a href="/credentials" onClick={() => setOpen(false)}>Credentials</a>
          )}
          <a href="/contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
        <ButtonLink className="header-cta" href="/contact">
          Talk to our team
        </ButtonLink>
      </div>
    </header>
  );
}
