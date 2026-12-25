import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { siteImages } from "@/lib/images";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Paver Installation in Windermere & Ocoee, FL 34786, 34761",
  description:
    "Paver installation in Windermere and Ocoee, FL for ZIP codes 34786 and 34761. Driveways, pool decks, and patio estimates for West Orange County homes.",
  path: "/areas/windermere",
});

export default function WindermereAreaPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Windermere & Ocoee", path: "/areas/windermere" }])} />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Windermere & Ocoee" }]}
        kicker="34786 · 34761"
        title="Paver installation in Windermere and Ocoee, FL"
        intro="Windermere and Ocoee sit on the east and south edges of the Winter Garden service area. Lots here range from established neighborhood drives to larger pool-and-lanai yards."
        heroImage={siteImages.poolDeck.src}
        heroAlt={siteImages.poolDeck.alt}
        heroPosition="center 62%"
      >
        <h2>Two nearby cities, one West Orange estimate desk</h2>
        <p>
          Windermere (often 34786) includes town addresses and many homes outside town limits that still use a Windermere mailing city.
          Ocoee (often 34761) is a separate city with its own permitting habits. A paver request should include the ZIP and whether the
          home is inside town or city limits, because the permit desk and any HOA are not the same from street to street.
        </p>
        <h2>What these projects tend to look like</h2>
        <p>
          Windermere yards often pair a driveway with a pool deck or a deep rear lanai. Access through a side gate, mature landscaping,
          and existing coping all affect labor. Ocoee homes more often start with a driveway replacement or a patio that needs a better
          base after years of settling. In both cities, summer rain makes slope and edge restraint as important as the paver color.
        </p>
        <p>
          Travertine remains a frequent pool-deck request because it stays more comfortable in full sun. Driveways more often stay with
          vehicle-rated concrete pavers. If the current pavers are faded but still flat, sealing and polymeric sand may be enough.
          If a tire path has sunk, the base needs to be opened and rebuilt.
        </p>
        <h2>Services</h2>
        <ul>
          <li><Link href="/services/driveway-pavers">Driveway paver installation</Link></li>
          <li><Link href="/services/pool-deck-pavers">Pool deck and travertine</Link></li>
          <li><Link href="/services/patio-lanai-pavers">Patio and lanai pavers</Link></li>
          <li><Link href="/services/paver-sealing-repair">Sealing and repair</Link></li>
        </ul>
        <h2>Request an estimate</h2>
        <p>
          Use the form with ZIP 34786 or 34761 and the neighborhood name. Planning ranges are on the <Link href="/pricing">cost guide</Link>.
          Nearby coverage includes <Link href="/areas/winter-garden">Winter Garden</Link> and <Link href="/areas/horizon-west">Horizon West</Link>.
        </p>
      </InnerPage>
    </>
  );
}
