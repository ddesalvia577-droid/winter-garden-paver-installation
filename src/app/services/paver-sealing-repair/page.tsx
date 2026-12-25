import { FaqList } from "@/components/FaqList";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { siteImages } from "@/lib/images";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const faqs = [
  {
    question: "Why do pavers sink in Winter Garden yards?",
    answer:
      "Settlement usually starts below the surface: a thin or poorly compacted base, washed-out bedding sand, irrigation leaks, downspouts, or a utility trench that was never rebuilt. Resetting the same units on the same weak base usually fails again.",
  },
  {
    question: "How often should pavers be sealed in Central Florida?",
    answer:
      "Many homeowners reseal every two to four years, depending on sun, traffic, and the product used. If joint sand is gone and weeds are established, cleaning and polymeric sand come before a new coat of sealer.",
  },
  {
    question: "Is sealing required after a new install?",
    answer:
      "It is optional on some jobs and often scheduled after the surface has settled. Sealing helps color and joint stability in Florida sun and rain, but it does not fix a bad base.",
  },
];

export const metadata = pageMetadata({
  title: "Paver Sealing, Re-Sanding & Sunken Paver Repair in Winter Garden, FL",
  description:
    "Paver sealing, polymeric re-sanding, and sunken paver repair in Winter Garden, FL. Planning ranges and free on-site estimates for West Orange County homes.",
  path: "/services/paver-sealing-repair",
});

export default function SealingPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Sealing and repair", path: "/services/paver-sealing-repair" }])} />
      <JsonLd
        data={serviceJsonLd({
          name: "Paver Sealing, Re-Sanding and Sunken Paver Repair in Winter Garden, FL",
          description: "On-site estimates for paver sealing, re-sanding, and settled paver repair in Winter Garden and West Orange County.",
          path: "/services/paver-sealing-repair",
          serviceType: "Paver sealing and repair",
        })}
      />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Sealing and repair" }]}
        kicker="Maintenance"
        title="Paver sealing, re-sanding, and sunken paver repair in Winter Garden, FL"
        intro="Florida sun fades color, afternoon storms wash joint sand, and a weak base lets a driveway or pool deck settle. Sealing and repair are different jobs, and a good estimate separates them."
        heroImage={siteImages.sealing.src}
        heroAlt={siteImages.sealing.alt}
        heroPosition="center 68%"
      >
        <h2>Cleaning, polymeric sand, and sealing</h2>
        <p>
          A maintenance visit usually starts with cleaning, weed removal, and a look at the joints. Polymeric sand is then swept in and
          activated so the joints lock better than plain sand. Sealer can refresh color and slow future washout. In 2026, cleaning,
          re-sanding, and sealing in this market often plans around $1.75–$3.50 per square foot, with extra cost if an old failed sealer
          has to be stripped first.
        </p>
        <p>
          New installs are commonly sealed after the surface has had time to settle, not necessarily the same week the last paver is laid.
          Ask what product will be used, how long the surface must stay dry, and whether the finish is natural or wet-look. Pool decks
          need a sealer conversation that includes wet traction.
        </p>
        <h2>Sunken and loose pavers</h2>
        <p>
          If a tire path dips, a pool-deck corner holds water, or units rock underfoot, the repair is usually lift-and-relay: pull the
          affected field, correct the base, restore bedding sand, and reset the same pavers when they are still sound. Planning ranges
          for lift-and-relay work are often about $9–$16 per square foot, with a minimum for small areas. Replacing broken units is a
          separate materials line if the original color is still available.
        </p>
        <p>
          Look for the cause before resetting. A downspout aimed at the edge, a leaking irrigation valve, or oak roots can recreate the
          same dip next season. Edge restraint that has pulled away from the lawn lets the field spread and open joints.
        </p>
        <h2>When repair is no longer enough</h2>
        <p>
          Widespread settlement, mismatched replacement pavers, or a drive that was never given a vehicle-rated base may be better rebuilt.
          The on-site visit should say which path is honest. Sealing a failing base only makes the surface look finished for a short time.
        </p>
        <h2>Process</h2>
        <ol>
          <li>Request the estimate and note whether the issue is fading, weeds, standing water, or settlement.</li>
          <li>On-site inspection of joints, edges, drainage, and the depth of any dip.</li>
          <li>Clean and seal, or lift and rebuild the affected base, then reset the field.</li>
          <li>Walkthrough with care instructions for the first rain and the next maintenance window.</li>
        </ol>
        <h2>Sealing and repair FAQ</h2>
        <FaqList faqs={faqs} />
      </InnerPage>
    </>
  );
}
