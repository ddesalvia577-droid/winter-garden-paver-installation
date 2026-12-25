import { CostEstimator } from "@/components/CostEstimator";
import { FaqList } from "@/components/FaqList";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { pricingFaqs } from "@/lib/faqs";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "2026 Winter Garden Paver Cost Guide | Central Florida Pricing",
  description:
    "2026 Winter Garden and Central Florida paver cost guide: installed price ranges, concrete vs travertine vs porcelain, base prep, HOA tips, and an interactive estimator.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <JsonLd data={faqJsonLd(pricingFaqs)} />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Pricing" }]}
        kicker="2026 cost guide"
        title="Winter Garden and Central Florida paver pricing"
        intro="These are planning ranges for installed work in Winter Garden and nearby West Orange County, not a bid. A written price still needs an on-site measurement."
      >
        <h2>Typical installed ranges per square foot</h2>
        <div className="table-wrap">
          <table className="price">
            <thead>
              <tr>
                <th>Project</th>
                <th>Standard concrete pavers</th>
                <th>Travertine</th>
                <th>Porcelain / architectural</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Driveway</td>
                <td>$14–$22</td>
                <td>$22–$32</td>
                <td>$26–$38</td>
              </tr>
              <tr>
                <td>Pool deck</td>
                <td>$15–$20</td>
                <td>$20–$28</td>
                <td>$26–$38</td>
              </tr>
              <tr>
                <td>Patio / lanai</td>
                <td>$13–$21</td>
                <td>$20–$30</td>
                <td>$24–$36</td>
              </tr>
              <tr>
                <td>Walkway</td>
                <td>$14–$24</td>
                <td>$22–$32</td>
                <td>$26–$38</td>
              </tr>
              <tr>
                <td>Clean, re-sand, and seal</td>
                <td>$1.75–$3.50</td>
                <td>$2–$4</td>
                <td>$2.25–$4.50</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A 600 sq ft mid-grade concrete paver driveway in this market often plans around $9,600–$13,200 before demolition.
          Removing an old slab commonly adds about $2–$4 per square foot. Many driveway and pool-deck projects land between
          $6,000 and $25,000+, depending on size and material.
        </p>

        <h2>Concrete vs travertine vs porcelain</h2>
        <div className="table-wrap">
          <table className="price">
            <thead>
              <tr>
                <th>Factor</th>
                <th>Concrete pavers</th>
                <th>Travertine</th>
                <th>Porcelain / architectural</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Best fit</td>
                <td>Driveways, most patios, value-focused pool decks</td>
                <td>Pool decks, entries, natural-stone looks</td>
                <td>Contemporary lanais and tight modern layouts</td>
              </tr>
              <tr>
                <td>Florida notes</td>
                <td>Wide color range; choose a slip-resistant pool-deck finish</td>
                <td>Often cooler underfoot; needs the right thickness for driveways</td>
                <td>Low absorption; confirm outdoor rating and edge details</td>
              </tr>
              <tr>
                <td>HOA tendency</td>
                <td>Earth tones usually review more easily</td>
                <td>Ivory and walnut blends are common in lake communities</td>
                <td>May need extra samples if the look is very modern</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Base prep checklist</h2>
        <ul>
          <li>Confirm utilities with Sunshine 811 before excavation.</li>
          <li>Remove organic soil, roots, and failed concrete rather than paving over soft spots.</li>
          <li>Install geotextile fabric where the soil needs separation.</li>
          <li>Build a compacted crushed-concrete or limerock base in lifts. Driveways need a deeper vehicle-rated base than a patio.</li>
          <li>Keep about an inch of bedding sand, then screed it. Do not use bedding sand to hide a poorly compacted base.</li>
          <li>Set a rigid edge restraint and slope the surface away from the house and pool.</li>
          <li>Sweep joint sand, compact the field, and plan sealing after the surface settles.</li>
        </ul>

        <h2>HOA approval tips</h2>
        <ul>
          <li>Pull the current architectural guidelines before choosing a color. Hamlin, Waterleigh, Stoneybrook West, and similar communities often want earth tones that complement the house.</li>
          <li>Submit a survey sketch, product sheet, color photo, and contractor proposal together.</li>
          <li>Driveway widenings are often limited. Some Hamlin guidelines consider modest paver extensions beside an existing drive if samples match or complement the current surface.</li>
          <li>Ask whether the review board meets monthly and how long approval usually takes before you lock a crew date.</li>
        </ul>
      </InnerPage>
      <div className="wrap" style={{ paddingBottom: "3rem" }}>
        <CostEstimator />
        <div style={{ marginTop: "2.5rem" }}>
          <h2>Pricing FAQ</h2>
          <FaqList faqs={pricingFaqs} />
        </div>
      </div>
    </>
  );
}
