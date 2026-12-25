import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { siteImages } from "@/lib/images";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Paver Installation in Oakland, FL 34760 | West Orange County",
  description:
    "Paver installation in Oakland, Florida 34760, near Lake Apopka and the West Orange Trail. This page is for Oakland in West Orange County, not Oakland Park in South Florida.",
  path: "/areas/oakland",
});

export default function OaklandAreaPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Oakland, FL", path: "/areas/oakland" }])} />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Oakland, FL" }]}
        kicker="34760 · 34787"
        title="Paver installation in Oakland, FL"
        intro="This page is for Oakland, Florida in West Orange County, the small town near Lake Apopka and the West Orange Trail. It is not Oakland Park, which is in Broward County in South Florida."
        heroImage={siteImages.driveway.src}
        heroAlt={siteImages.driveway.alt}
        heroPosition="center 86%"
      >
        <h2>Oakland, Florida, not Oakland Park</h2>
        <p>
          Search results often mix up Oakland, FL with Oakland Park. The town served here sits west of Winter Garden, beside Lake Apopka,
          with the West Orange Trail running through the area. ZIP codes associated with local requests include 34760 and nearby 34787.
          If your project is in Broward County, this West Orange estimate desk is the wrong match.
        </p>
        <h2>What Oakland lots usually need</h2>
        <p>
          Oakland properties can be quieter and more spread out than a Horizon West cul-de-sac. Driveways may be longer, access for
          equipment may depend on a side yard, and lake-adjacent soils can stay wetter after storms. A paver estimate should measure
          the full drive or patio, note drainage toward or away from the lake side of the lot, and check whether the town or county
          desk handles the permit for that address.
        </p>
        <p>
          Trail-adjacent homes and established streets often want a surface that looks finished without fighting the landscape.
          Earth-tone concrete pavers and travertine pool decks are common comparisons. If the house already has pavers that have
          settled, sealing and lift-and-relay repair may be the first conversation rather than a full replacement.
        </p>
        <h2>Services for Oakland homeowners</h2>
        <ul>
          <li><Link href="/services/driveway-pavers">Driveway pavers</Link> for longer residential drives</li>
          <li><Link href="/services/pool-deck-pavers">Pool deck and travertine</Link> for lake-community backyards</li>
          <li><Link href="/services/patio-lanai-pavers">Patio and lanai extensions</Link></li>
          <li><Link href="/services/paver-sealing-repair">Sealing and sunken paver repair</Link></li>
        </ul>
        <h2>Requesting an Oakland estimate</h2>
        <p>
          Put Oakland, FL and ZIP 34760 on the form so the request is not confused with another city. Nearby coverage includes
          <Link href="/areas/winter-garden"> Winter Garden</Link> and <Link href="/areas/horizon-west"> Horizon West</Link>.
          Planning ranges are on the <Link href="/pricing">cost guide</Link>.
        </p>
      </InnerPage>
    </>
  );
}
