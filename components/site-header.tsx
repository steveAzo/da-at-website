"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";
import { ButtonLink } from "./ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={`site-header ${solid ? "is-solid" : ""}`}>
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label={`${site.name} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/newlogo.png" alt={site.name} />
          </Link>

          <nav className="main-nav" aria-label="Primary navigation">
            {[
              { label: "About", href: "/about" },
              { label: "Programmes", href: "/programmes" },
              { label: "Journal", href: "/journal" },
              { label: "Contact", href: "/contact" },
            ].map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link key={item.href} href={item.href} className={`nav-link ${active ? "is-active" : ""}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.5 15.5L21 21" />
              </svg>
            </button>
            <Link href="/portal" className="header-portal" style={{ fontFamily: "var(--font-kumbh), sans-serif", fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>
              Portal
            </Link>
            <ButtonLink href="/giving" className="btn-sm">
              Give Now
            </ButtonLink>
            <button
              type="button"
              className="icon-btn burger"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`search-overlay ${searchOpen ? "open" : ""}`}
        role="dialog"
        aria-label="Search"
        aria-hidden={!searchOpen}
      >
        <button type="button" className="search-close" aria-label="Close search" onClick={() => setSearchOpen(false)}>
          ×
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/newlogo.png" alt={site.name} />
        <form action="/journal" method="get" onSubmit={() => setSearchOpen(false)}>
          <input className="search-field" type="search" name="q" placeholder="Type words and hit enter" aria-label="Search" />
          <p className="search-hint">SEARCH OUR COMMUNITY</p>
        </form>
      </div>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/newlogo.png" alt={site.name} />
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {nav.map((item) => (
            <div key={item.label}>
              <Link href={item.href}>{item.label}</Link>
              {item.children && (
                <div style={{ paddingLeft: 18 }}>
                  {item.children.map((child) => (
                    <Link key={child.label} href={child.href} style={{ fontSize: 15, padding: "8px 0" }}>
                      — {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/portal" style={{ marginTop: 10 }}>Portal</Link>
          <ButtonLink href="/giving" className="btn-gold" style={{ marginTop: 30 }}>
            Give Now
          </ButtonLink>
        </nav>
      </div>
    </>
  );
}
