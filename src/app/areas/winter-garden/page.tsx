import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { siteImages } from "@/lib/images";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Paver Installation in Winter Garden, FL 34787, 34777, 34778",
  description:
    "Paver installation in Winter Garden, FL for ZIP codes 34787, 34777, and 34778. Downtown Plant Street, Stoneybrook West, Johns Lake, and Summerlake estimate requests.",
  path: "/areas/winter-garden",
});

export default function WinterGardenAreaPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Winter Garden", path: "/areas/winter-garden" }])} />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Winter Garden" }]}
        kicker="34787 · 34777 · 34778"
        title="Paver installation in Winter Garden, FL"
        intro="Winter Garden mixes a historic downtown around Plant Street with lake neighborhoods and newer subdivisions. Paver projects here range from driveway replacements to pool decks and lanai extensions."
        heroImage={siteImages.heroDowntown.src}
        heroAlt={siteImages.heroDowntown.alt}
        heroPosition="50% 42%"
      >
        <h2>Neighborhoods this page is written for</h2>
        <p>
          Homeowners searching from downtown Plant Street, Stoneybrook West, Johns Lake, Summerlake, and nearby Winter Garden streets
          usually want the same things: a surface that drains summer rain, a color that fits the house, and a crew that understands
          city permitting versus HOA review. ZIP codes 34787, 34777, and 34778 cover most of these requests.
        </p>
        <h2>What changes from street to street</h2>
        <p>
          Older lots near downtown can have tighter access, mature trees, and existing concrete that has been patched more than once.
          Stoneybrook West and similar communities add architectural guidelines and gate or HOA paperwork. Johns Lake and Summerlake
          homes often combine a driveway with a pool deck or rear patio, so the estimate should measure more than one surface if both
          are in play.
        </p>
        <p>
          Soil is typically sandy, but low areas and older fill still need probing. A driveway that ponds after a storm is a drainage
          problem first. Pavers can solve it only if the base and slope are rebuilt with the water path in mind.
        </p>
        <h2>Services Winter Garden homeowners request</h2>
        <ul>
          <li><Link href="/services/driveway-pavers">Driveway paver installation</Link></li>
          <li><Link href="/services/pool-deck-pavers">Pool deck and travertine</Link></li>
          <li><Link href="/services/patio-lanai-pavers">Patio, courtyard, and lanai extensions</Link></li>
          <li><Link href="/services/paver-sealing-repair">Sealing, re-sanding, and sunken paver repair</Link></li>
        </ul>
        <h2>Planning a Winter Garden estimate</h2>
        <p>
          Include the ZIP, neighborhood, approximate square footage, and whether the city or an HOA will review the work.
          The <Link href="/pricing">2026 cost guide</Link> gives planning ranges. The free on-site visit is what turns those ranges
          into a written proposal. Nearby pages cover <Link href="/areas/oakland">Oakland</Link>, <Link href="/areas/horizon-west">Horizon West</Link>,
          and <Link href="/areas/windermere">Windermere and Ocoee</Link>.
        </p>
      </InnerPage>
    </>
  );
}
