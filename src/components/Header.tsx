"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { brand, contact, nav, whatsappUrl } from "@/content/site";
import { WhatsAppIcon } from "./icons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu ao trocar de página
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;

    const firstLink = panelRef.current?.querySelector<HTMLElement>("a");
    const t = window.setTimeout(() => firstLink?.focus({ preventScroll: true }), 350);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const focusables = [
          toggleRef.current,
          ...panelRef.current.querySelectorAll<HTMLElement>("a, button"),
        ].filter(Boolean) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const state = open ? "is-open" : scrolled ? "is-solid" : "is-clear";

  return (
    <header className={`site-header ${state}`}>
      <div className="site-header__bar container">
        <Link href="/" className="brand" aria-label={`${brand.name} — Início`}>
          <span className="brand__name">{brand.name}</span>
          <span className="brand__id">{brand.identification}</span>
        </Link>

        <nav className="nav" aria-label="Principal">
          <ul>
            {nav.slice(1).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="nav__link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="header-cta"
          aria-label={`${brand.headerButton} — ${contact.whatsappAriaLabel}`}
        >
          {brand.headerButton}
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle__line" />
          <span className="menu-toggle__line" />
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className="mobile-menu"
        data-open={open}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-menu__inner">
          <nav aria-label="Menu móvel">
            <ol className="mobile-menu__list">
              {nav.map((item, i) => (
                <li key={item.href} style={{ ["--i" as string]: i }}>
                  <Link
                    href={item.href}
                    className="mobile-menu__link"
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mobile-menu__foot" style={{ ["--i" as string]: nav.length }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--light"
              aria-label={`${brand.headerButton} — ${contact.whatsappAriaLabel}`}
            >
              <WhatsAppIcon size={18} />
              <span>{brand.headerButton}</span>
            </a>
            <p className="mobile-menu__meta">
              {contact.whatsappDisplay}
              <br />
              {contact.email}
            </p>
            <p className="mobile-menu__meta">{brand.identification}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
