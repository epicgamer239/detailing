"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business } from "@/data/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

function isCurrent(pathname: string, href: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className={`site-header${pathname === "/" || pathname === "/services" || pathname === "/about" || pathname === "/contact" ? " site-header--transparent" : ""}`} id="site-header">
        <div className="header__inner">
          <Link href="/" className="header__logo" aria-label="AJ Car Detailing home">
            <img src="/images/aj-car-detailing-logo.png" alt="" width={180} height={64} />
          </Link>
          <nav className="header__nav" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="header__link"
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="header__actions">
            <a href={`tel:${business.phoneTel}`} className="header__phone">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              <span>{business.phoneDisplay}</span>
            </a>
            <Link href="/contact" className="btn btn--accent header__quote">
              Get a Free Quote
            </Link>
          </div>
          <button
            className={`header__burger${open ? " active" : ""}`}
            id="burger"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="header__burger-line" />
            <span className="header__burger-line" />
            <span className="header__burger-line" />
          </button>
        </div>
      </header>
      <div className={`mobile-menu${open ? " active" : ""}`} id="mobile-menu" aria-hidden={!open}>
        <div className="mobile-menu__inner">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mobile-menu__link"
              aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn--accent btn--large btn--full mobile-menu__cta" onClick={() => setOpen(false)}>
            Get a Free Quote
          </Link>
          <div className="mobile-menu__contact">
            <a href={`tel:${business.phoneTel}`} className="mobile-menu__phone">
              {business.phoneDisplay}
            </a>
            <a href={`mailto:${business.email}`} className="mobile-menu__email">
              {business.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
