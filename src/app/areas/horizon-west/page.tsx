import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { siteImages } from "@/lib/images";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Paver Installation in Horizon West, FL 34787 | Hamlin & Waterleigh",
  description:
    "Paver installation in Horizon West, FL 34787 for Hamlin, Waterleigh, Summerport, and Independence. HOA ARC-ready paver specs and free on-site estimates.",
  path: "/areas/horizon-west",
});

export default function HorizonWestAreaPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Horizon West", path: "/areas/horizon-west" }])} />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Horizon West" }]}
        kicker="34787 · Hamlin · Waterleigh · Summerport · Independence"
        title="Paver installation in Horizon West, FL"
        intro="Horizon West is a group of master-planned villages west of Orlando, mostly mailing as Winter Garden 34787. Paver work here is as much about HOA architectural review as it is about the base under the driveway."
        heroImage={siteImages.patioLanai.src}
        heroAlt={siteImages.patioLanai.alt}
        heroPosition="58% 100%"
      >
        <h2>Villages this page covers</h2>
        <p>
          Estimate requests commonly come from Hamlin, Waterleigh, Summerport, Independence, and neighboring Horizon West streets.
          Many parcels are unincorporated Orange County even when the mailing city is Winter Garden. That split matters: county
          permitting and the village HOA are separate approvals.
        </p>
        <h2>HOA ARC-ready paver specs</h2>
        <p>
          Architectural review committees in these villages typically want a survey sketch, product information, color samples, and
          photos of the existing driveway or patio. Earth-tone concrete pavers that complement the house are the usual starting point.
          Some published Hamlin guidelines allow concrete or interlocking pavers on driveways, limit how far a drive can widen, and
          ask that patio pavers be earth tone, sanded or grouted at the joints, and installed over a proper base rather than loose sand.
        </p>
        <p>
          Waterleigh and other villages keep current guidelines with the management company, so the proposal should follow the packet
          for your address rather than a neighbor’s older approval. Bring the HOA name to the site visit. Sample boards photographed
          in daylight make the ARC package easier to review.
        </p>
        <h2>Typical Horizon West projects</h2>
        <p>
          Newer homes often start with builder concrete drives and small rear patios. Homeowners later add a paver driveway, a pool
          deck, or a lanai extension once the yard is finished. Because lots are relatively new, drainage and irrigation are usually
          documented, but side-yard access can still be tight. Mention gates and AC pads on the form.
        </p>
        <ul>
          <li><Link href="/services/driveway-pavers">Driveway pavers</Link> that match village color rules</li>
          <li><Link href="/services/pool-deck-pavers">Pool deck and travertine</Link></li>
          <li><Link href="/services/patio-lanai-pavers">Patio and lanai extensions</Link></li>
          <li><Link href="/pricing">2026 pricing and HOA tips</Link></li>
        </ul>
        <h2>Nearby pages</h2>
        <p>
          Horizon West searches overlap with <Link href="/areas/winter-garden">Winter Garden</Link> and
          <Link href="/areas/windermere"> Windermere</Link>. Use ZIP 34787 and the village name on the estimate form.
        </p>
      </InnerPage>
    </>
  );
}
