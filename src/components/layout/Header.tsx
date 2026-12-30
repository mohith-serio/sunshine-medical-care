"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { RedBoonIcon } from "@/components/ui/RedBoonIcon";
import { ButtonLink } from "@/components/ui/Button";
import { primaryNavigation } from "@/data/navigation";
import { credentials } from "@/data/credentials";
import { getContactEnquiryHref } from "@/lib/enquiry";

type HeaderProps = {
  services: { slug: string; name: string }[];
};

export function Header({ services }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const closeOnWideScreen = () => {
      if (window.innerWidth > 860) {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (servicesOpen) {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      } else if (open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      const target = event.target;
      const header = headerRef.current;
      if (!(target instanceof Element) || !header) return;

      if (
        !header.contains(target) ||
        (!target.closest("#primary-navigation") && !target.closest(".menu-button"))
      ) {
        setOpen(false);
        setServicesOpen(false);
      }
    };

    window.addEventListener("resize", closeOnWideScreen);
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => {
      window.removeEventListener("resize", closeOnWideScreen);
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [open, servicesOpen]);

  useEffect(() => {
    const updateScrollState = () => {
      const header = headerRef.current;
      if (header) {
        header.toggleAttribute("data-scrolled", window.scrollY > 8);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const closeNavigation = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <header ref={headerRef} className="site-header">
      <div className="container header-content">
        <Logo
          onNavigate={(event) => {
            closeNavigation();
            if (pathname === "/") {
              event.preventDefault();
              const root = document.documentElement;
              const previousScrollBehavior = root.style.scrollBehavior;
              root.style.scrollBehavior = "auto";
              document.documentElement.scrollTop = 0;
              document.body.scrollTop = 0;
              window.scrollTo(0, 0);
              window.setTimeout(() => {
                root.style.scrollBehavior = previousScrollBehavior;
              }, 50);
            }
          }}
        />
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => {
            setOpen((value) => !value);
            setServicesOpen(false);
          }}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="primary-navigation"
          className={open ? "primary-navigation is-open" : "primary-navigation"}
          aria-label="Primary navigation"
        >
          {primaryNavigation.map((item) => {
            if (item.href === "/redboon") {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  className="redboon-nav-item"
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={closeNavigation}
                >
                  <RedBoonIcon size={20} />
                  {item.label}
                </Link>
              );
            }
            if (item.href === "/services") {
              const servicesActive = pathname.startsWith("/services");
              return (
                <div
                  className={[
                    "services-navigation-item",
                    servicesOpen ? "is-open" : "",
                  ].filter(Boolean).join(" ")}
                  key={item.href}
                >
                  <button
                    ref={servicesButtonRef}
                    className="services-trigger"
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-navigation-menu"
                    aria-current={servicesActive ? "page" : undefined}
                    onClick={() => setServicesOpen((value) => !value)}
                  >
                    {item.label}
                    <ChevronDown aria-hidden="true" size={16} />
                  </button>
                  <div
                    id="services-navigation-menu"
                    className="services-dropdown"
                  >
                    <Link
                      className="services-dropdown-link services-all-link"
                      href="/services"
                      onClick={closeNavigation}
                    >
                      All services
                    </Link>
                    {services.map((service) => (
                      <Link
                        className="services-dropdown-link"
                        href={`/services/${service.slug}`}
                        key={service.slug}
                        onClick={closeNavigation}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={(event) => {
                  closeNavigation();
                  if (item.href === "/" && pathname === "/") {
                    event.preventDefault();
                    const root = document.documentElement;
                    const previousScrollBehavior = root.style.scrollBehavior;
                    root.style.scrollBehavior = "auto";
                    document.documentElement.scrollTop = 0;
                    document.body.scrollTop = 0;
                    window.scrollTo(0, 0);
                    window.setTimeout(() => {
                      root.style.scrollBehavior = previousScrollBehavior;
                    }, 50);
                  }
                }}
              >
                {item.label}
              </Link>
            );
          })}
          {credentials.length > 0 && (
            <Link
              href="/credentials"
              aria-current={pathname === "/credentials" ? "page" : undefined}
              onClick={closeNavigation}
            >
              Credentials
            </Link>
          )}
          <Link
            href={getContactEnquiryHref()}
            aria-current={pathname === "/contact" ? "page" : undefined}
            onClick={closeNavigation}
          >
            Contact
          </Link>
          <div className="mobile-nav-action">
            <ButtonLink
              className="mobile-nav-cta"
              href={getContactEnquiryHref()}
              onClick={closeNavigation}
            >
              <Users aria-hidden="true" size={18} />
              Talk to our team
            </ButtonLink>
          </div>
        </nav>
        <ButtonLink className="header-cta" href={getContactEnquiryHref()}>
          <Users aria-hidden="true" size={18} />
          Talk to our team
        </ButtonLink>
      </div>
    </header>
  );
}
