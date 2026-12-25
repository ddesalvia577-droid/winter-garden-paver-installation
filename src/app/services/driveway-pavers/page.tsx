import { FaqList } from "@/components/FaqList";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { siteImages } from "@/lib/images";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const faqs = [
  {
    question: "How thick should driveway pavers be in Winter Garden?",
    answer:
      "Residential driveways usually use thicker concrete pavers than a patio, commonly around 80 mm, over a deeper compacted base. The exact product should be rated for vehicle traffic. Travertine can work on some drives only when the stone is driveway-grade.",
  },
  {
    question: "Can pavers replace a cracked builder driveway?",
    answer:
      "Yes. Most conversions start by removing the old concrete, checking the soil, and rebuilding the base. Overlaying pavers on a sound slab raises the finished height and can create problems at the garage and curb, so it is rarely the first recommendation for a primary drive.",
  },
  {
    question: "What pattern holds up best on a driveway?",
    answer:
      "Herringbone is widely used on driveways because the units lock against turning tires. Running bond can work on lighter-use areas. Borders and soldier courses add cost because of extra cuts.",
  },
];

export const metadata = pageMetadata({
  title: "Driveway Paver Installation in Winter Garden, FL",
  description:
    "Driveway paver installation in Winter Garden, FL. Planning ranges, sandy-soil base prep, HOA notes, and free on-site estimates for West Orange County homes.",
  path: "/services/driveway-pavers",
});

export default function DrivewayPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Driveway pavers", path: "/services/driveway-pavers" }])} />
      <JsonLd
        data={serviceJsonLd({
          name: "Driveway Paver Installation in Winter Garden, FL",
          description: "On-site estimates for interlocking driveway pavers in Winter Garden and West Orange County.",
          path: "/services/driveway-pavers",
          serviceType: "Driveway paver installation",
        })}
      />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Driveway pavers" }]}
        kicker="Driveways"
        title="Driveway paver installation in Winter Garden, FL"
        intro="A paver driveway is usually the largest hardscape project on a West Orange lot. The surface is only as good as the excavation, compacted base, edge restraint, and drainage underneath it."
        heroImage={siteImages.driveway.src}
        heroAlt={siteImages.driveway.alt}
        heroPosition="center 86%"
      >
        <h2>What a Winter Garden driveway estimate should cover</h2>
        <p>
          Builder concrete is common in Stoneybrook West, Summerlake, Johns Lake, and newer Horizon West streets. Homeowners replace it
          when the slab stains, cracks, or simply looks unfinished next to the house. A useful estimate measures the drive, notes the
          garage threshold and curb transition, checks whether a truck can reach the work area, and lists demolition separately from the new pavers.
        </p>
        <p>
          Typical 2026 planning ranges for installed concrete driveway pavers in this market are about $14–$22 per square foot for mid-grade
          lines, with premium and travertine drives higher. A 600 sq ft two-car conversion often lands near $9,600–$15,600 once demolition
          is included. Use the <a href="/pricing">cost guide</a> for a size-based range, then request the free on-site measurement.
        </p>
        <h2>Base prep on sandy West Orange soil</h2>
        <p>
          Most Winter Garden lots excavate as sand or sandy clay, but low pockets near lakes and older fill can hide organic material.
          A driveway base is deeper than a patio base because vehicles concentrate load at the tire path. Crews compact crushed concrete
          or limerock in lifts, keep bedding sand even, and lock the field with edge restraint so the border does not creep toward the lawn.
        </p>
        <p>
          Summer storms make slope non-negotiable. Water should leave the drive without ponding at the garage or sending runoff onto a
          neighbor’s lot. If the old slab held water, the new layout should fix that rather than copy it.
        </p>
        <h2>HOA and permit notes</h2>
        <p>
          City of Winter Garden addresses and unincorporated Horizon West parcels can follow different permit desks. HOA communities may
          also require architectural review, sample colors, and limits on how far a drive can widen. Earth-tone pavers that complement
          the house are the usual starting point. Ask the estimator to note your community name so the proposal can include those steps.
        </p>
        <h2>Process</h2>
        <ol>
          <li>Request the estimate and share approximate size, existing surface, and HOA name.</li>
          <li>On-site measurement, soil and drainage check, and paver samples.</li>
          <li>Demolition if needed, compacted base, bedding sand, pattern, cuts, and edge restraint.</li>
          <li>Walkthrough, joint sand, and a later sealing plan if you want the color locked in.</li>
        </ol>
        <h2>Driveway FAQ</h2>
        <FaqList faqs={faqs} />
      </InnerPage>
    </>
  );
}
