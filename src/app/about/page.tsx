import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About & Service Area | Winter Garden Paver Installation",
  description:
    "How Winter Garden Paver Installation matches West Orange County homeowners with vetted local paver pros. Service area includes Winter Garden, Oakland FL, Horizon West, and Windermere.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "About & service area" }]}
        kicker="About"
        title="A local estimate desk for West Orange paver projects"
        intro="Winter Garden Paver Installation helps homeowners request a free on-site paver estimate. It is a lead-matching service, not a claim that this website is itself a licensed contracting company."
      >
        <h2>How matching works</h2>
        <p>
          You describe the driveway, pool deck, patio, lanai, or repair. The request is stored privately and can be routed to a vetted
          paver professional who works in Winter Garden and nearby West Orange County. You still review the written proposal, insurance,
          and schedule with the contractor who visits the home.
        </p>
        <h2>What this site will not invent</h2>
        <p>
          There are no fabricated reviews, award badges, customer counts, or made-up street addresses on these pages. Planning prices are
          labeled as ranges. The on-site measurement is what turns a range into a proposal.
        </p>
        <h2>Where estimates are offered</h2>
        <ul>
          <li><Link href="/areas/winter-garden">Winter Garden, FL</Link> — 34787, 34777, 34778</li>
          <li><Link href="/areas/oakland">Oakland, FL</Link> — 34760, near Lake Apopka and the West Orange Trail</li>
          <li><Link href="/areas/horizon-west">Horizon West</Link> — Hamlin, Waterleigh, Summerport, Independence</li>
          <li><Link href="/areas/windermere">Windermere and Ocoee</Link> — 34786 and 34761</li>
        </ul>
        <h2>Why the content is local</h2>
        <p>
          West Orange jobs share sandy soils, afternoon storms, HOA architectural review, and a mix of city and county permitting.
          The service and neighborhood pages explain those conditions so a homeowner can ask better questions when a crew arrives.
        </p>
      </InnerPage>
    </>
  );
}
