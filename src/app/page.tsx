import Image from "next/image";
import Link from "next/link";
import { CostEstimator } from "@/components/CostEstimator";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ProjectGallery } from "@/components/ProjectGallery";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceGrid } from "@/components/ServiceGrid";
import { TrustBadges } from "@/components/TrustBadges";
import { homeFaqs } from "@/lib/faqs";
import { siteImages } from "@/lib/images";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Winter Garden FL Paver Installation | Free On-Site Estimates",
  description:
    "Winter Garden FL paver installation for driveways, pool decks, patios, and lanais. Free on-site estimates for Oakland, Horizon West, and Windermere homeowners.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <section className="hero-photo">
        <div className="hero-stage">
          <div className="hero-photo-layer">
            <Image
              className="hero-photo-bg"
              src={siteImages.heroDowntown.src}
              alt={siteImages.heroDowntown.alt}
              fill
              priority
              sizes="100vw"
            />
            <div className="hero-photo-overlay" />
          </div>
          <div className="wrap hero-grid" id="hero-grid">
            <div className="hero-main">
              <div className="hero-main-copy">
                <p className="kicker">West Orange County · Winter Garden, Oakland, Horizon West, Windermere</p>
                <h1 style={{ fontSize: "clamp(2.3rem, 5vw, 4.1rem)", lineHeight: 1.05, marginBottom: "0.8rem" }}>
                  Winter Garden FL paver installation, measured at your home.
                </h1>
                <p className="hero-copy" style={{ fontSize: "1.12rem", lineHeight: 1.7, maxWidth: 620 }}>
                  Get matched with a vetted Winter Garden paver pro for driveways, pool decks, patios, and lanais.
                  Free on-site measurements, Florida sandy-soil base prep, and HOA-friendly designs for West Orange County homeowners.
                </p>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", margin: "1.2rem 0 1.5rem" }}>
                  <a className="btn btn-primary" href="#estimate">Request a free estimate</a>
                  <Link className="btn btn-secondary" href="/pricing">See 2026 paver pricing</Link>
                </div>
                <div className="hero-badges-inline">
                  <TrustBadges />
                </div>
              </div>
            </div>
            <div className="hero-form">
              <QuoteForm heading="Free on-site paver estimate" />
            </div>
          </div>
        </div>
        <div className="wrap hero-badges-below">
          <TrustBadges />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">Core services</p>
          <h2>Paver work Winter Garden homeowners actually search for</h2>
          <p className="muted" style={{ maxWidth: 720 }}>
            Dedicated pages cover driveway pavers, pool decks, patio and lanai extensions, and sealing or repair.
            Each one includes local process notes, planning ranges, and the same estimate form.
          </p>
          <ServiceGrid />
        </div>
      </section>

      <section className="section stone-panel">
        <div className="wrap">
          <ProjectGallery />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <CostEstimator />
        </div>
      </section>

      <section className="section stone-panel">
        <div className="wrap prose">
          <p className="kicker">Why interlocking pavers here</p>
          <h2>Why Winter Garden and West Orange homeowners choose pavers</h2>
          <p>
            Central Florida does not get a true winter shutdown, so driveway and pool-deck work can be scheduled across most of the year.
            The harder local issues are sandy soil, heavy summer rain, and neighborhood design rules. Interlocking pavers handle those conditions
            when the base is built correctly: excavation, compacted crushed concrete or limerock, bedding sand, edge restraint, and a slope that
            moves water away from the house and pool.
          </p>
          <p>
            In Hamlin, Waterleigh, the Oakland Park neighborhood of Winter Garden, Stoneybrook West, and similar HOA communities, color and pattern often need architectural review
            before a crew arrives. Earth-tone concrete pavers and tumbled travertine are common starting points because they sit comfortably next
            to Florida stucco, stone accents, and lake-community landscaping. A sample board and a simple site sketch make that review easier.
          </p>
          <p>
            Pavers also stay serviceable. If a utility company trenches the drive or a downspout washes out a corner, individual units can be
            lifted and reset. That is different from a cracked concrete slab, which usually shows the repair forever.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h2>A transparent four-step process</h2>
          <ProcessSteps />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker">Neighborhoods</p>
          <h2>Service-area pages for nearby West Orange searches</h2>
          <div style={{ display: "grid", gap: "0.8rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            <Link className="card" href="/areas/winter-garden" style={{ padding: "1rem", textDecoration: "none" }}>
              <strong>Winter Garden, FL</strong>
              <p className="muted">34787, 34777, 34778 · Plant Street, Stoneybrook West, Johns Lake, Summerlake</p>
            </Link>
            <Link className="card" href="/areas/oakland" style={{ padding: "1rem", textDecoration: "none" }}>
              <strong>Oakland, FL</strong>
              <p className="muted">34760 · Lake Apopka and the West Orange Trail, not Oakland Park</p>
            </Link>
            <Link className="card" href="/areas/horizon-west" style={{ padding: "1rem", textDecoration: "none" }}>
              <strong>Horizon West</strong>
              <p className="muted">Hamlin, Waterleigh, Summerport, Independence · HOA ARC-ready specs</p>
            </Link>
            <Link className="card" href="/areas/windermere" style={{ padding: "1rem", textDecoration: "none" }}>
              <strong>Windermere & Ocoee</strong>
              <p className="muted">34786 and 34761 · estate lots, pool decks, and established neighborhoods</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section stone-panel">
        <div className="wrap">
          <p className="kicker">Questions</p>
          <h2>Central Florida paver FAQ</h2>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <section className="section">
        <div className="wrap card" style={{ padding: "1.6rem", display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
          <div>
            <h2 style={{ marginTop: 0 }}>Ready for a free on-site paver estimate?</h2>
            <p className="muted" style={{ marginBottom: 0 }}>Share the project details and get matched with a vetted local pro serving Winter Garden and West Orange County.</p>
          </div>
          <Link className="btn btn-primary" href="/contact#estimate">Get matched with a local pro</Link>
        </div>
      </section>
    </>
  );
}
