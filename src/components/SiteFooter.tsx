import Link from "next/link";
import { hasEmail, hasPhone, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer style={{ borderTop: "1px solid var(--line)", padding: "3rem 0 2rem", background: "#efe6d8" }}>
      <div className="wrap" style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div>
          <p className="display" style={{ fontSize: "1.3rem", marginTop: 0 }}>{siteConfig.name}</p>
          <p className="muted" style={{ lineHeight: 1.6 }}>
            A local estimate-request service for homeowners in Winter Garden, Oakland, Horizon West,
            Windermere, and nearby West Orange County. Request a free on-site measurement and get
            matched with a vetted paver professional.
          </p>
        </div>
        <div>
          <p style={{ fontWeight: 700, marginTop: 0 }}>Services</p>
          <div style={{ display: "grid", gap: "0.4rem" }}>
            <Link href="/services/driveway-pavers">Driveway pavers</Link>
            <Link href="/services/pool-deck-pavers">Pool deck & travertine</Link>
            <Link href="/services/patio-lanai-pavers">Patio, courtyard & lanai</Link>
            <Link href="/services/paver-sealing-repair">Sealing, re-sanding & repair</Link>
            <Link href="/pricing">2026 cost guide</Link>
            <Link href="/gallery">Paver project gallery</Link>
          </div>
        </div>
        <div>
          <p style={{ fontWeight: 700, marginTop: 0 }}>Service area</p>
          <div style={{ display: "grid", gap: "0.4rem" }}>
            <Link href="/areas/winter-garden">Winter Garden, FL</Link>
            <Link href="/areas/oakland">Oakland, FL</Link>
            <Link href="/areas/horizon-west">Horizon West</Link>
            <Link href="/areas/windermere">Windermere & Ocoee</Link>
            <Link href="/about">About this service</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p style={{ fontWeight: 700, marginTop: 0 }}>Request an estimate</p>
          <p className="muted">No street office is listed on this site. Estimates are scheduled at the home.</p>
          {hasPhone() ? <p><a href={`tel:${siteConfig.phoneTel}`}>{siteConfig.phoneDisplay}</a></p> : <p className="muted">Use the free estimate form and a local pro can follow up to schedule the on-site visit.</p>}
          {hasEmail() ? <p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p> : null}
          <Link className="btn btn-primary" href="/contact#estimate">Get matched with a local pro</Link>
        </div>
      </div>
      <div className="wrap muted" style={{ marginTop: "2rem", fontSize: "0.85rem" }}>
        © {new Date().getFullYear()} {siteConfig.name}. Planning ranges are not contractor quotes.
        Serving Winter Garden, Oakland FL, Horizon West, Windermere, and Ocoee.
      </div>
    </footer>
  );
}
