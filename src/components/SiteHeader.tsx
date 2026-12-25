"use client";

import Link from "next/link";
import { useState } from "react";
import { hasPhone, navLinks, siteConfig } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        backdropFilter: "blur(14px)",
        background: "rgba(247, 242, 234, 0.9)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 74, gap: "1rem" }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", flexDirection: "column" }}>
          <span className="display" style={{ fontSize: "1.15rem", lineHeight: 1.1 }}>
            {siteConfig.shortName}
          </span>
          <span className="muted" style={{ fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            West Orange County
          </span>
        </Link>

        <nav className="desktop-nav" style={{ display: "none", gap: "1rem", alignItems: "center" }}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} style={{ textDecoration: "none", fontSize: "0.92rem", color: "var(--slate)" }}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
          {hasPhone() ? (
            <a className="btn btn-secondary" href={`tel:${siteConfig.phoneTel}`} style={{ padding: "0.65rem 0.95rem" }}>
              {siteConfig.phoneDisplay}
            </a>
          ) : null}
          <Link className="btn btn-primary header-cta" href="/contact#estimate" style={{ padding: "0.65rem 0.95rem", whiteSpace: "nowrap" }}>
            Free Estimate
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
            style={{
              border: "1px solid var(--line)",
              background: "#fff",
              borderRadius: 999,
              width: 42,
              height: 42,
            }}
          >
            ☰
          </button>
        </div>
      </div>

      {open ? (
        <div className="wrap" style={{ paddingBottom: "1rem", display: "grid", gap: "0.65rem" }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ textDecoration: "none", padding: "0.4rem 0" }}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/areas/winter-garden" onClick={() => setOpen(false)}>Winter Garden</Link>
          <Link href="/areas/oakland" onClick={() => setOpen(false)}>Oakland, FL</Link>
          <Link href="/areas/horizon-west" onClick={() => setOpen(false)}>Horizon West</Link>
          <Link href="/areas/windermere" onClick={() => setOpen(false)}>Windermere & Ocoee</Link>
        </div>
      ) : null}

      <style>{`
        @media (min-width: 980px) {
          .desktop-nav { display: flex !important; }
          .menu-toggle { display: none !important; }
        }
      `}</style>
    </header>
  );
}
