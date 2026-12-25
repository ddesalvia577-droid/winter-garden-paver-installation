import { FaqList } from "@/components/FaqList";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { siteImages } from "@/lib/images";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const faqs = [
  {
    question: "Can a lanai slab be extended with pavers?",
    answer:
      "Yes. Many Winter Garden homes extend a covered lanai into an open patio or courtyard. The new surface should meet the existing slab cleanly, keep doors draining correctly, and avoid trapping water against the foundation.",
  },
  {
    question: "Do patio pavers need the same base as a driveway?",
    answer:
      "No. Foot-traffic patios usually need less base depth than a vehicle driveway, but they still need excavation, compaction, bedding sand, and edge restraint. A thin sand bed over grass is not a durable Florida patio.",
  },
  {
    question: "Will an HOA allow a larger rear patio?",
    answer:
      "Often, with architectural review. Some communities limit how much of the lot can become hardscape and require earth-tone materials. Submit a sketch, product sheet, and photos before work starts.",
  },
];

export const metadata = pageMetadata({
  title: "Patio, Courtyard & Lanai Paver Extensions in Winter Garden, FL",
  description:
    "Patio, courtyard, and lanai paver extensions in Winter Garden, FL. Outdoor-living layouts, HOA notes, planning ranges, and free on-site estimates.",
  path: "/services/patio-lanai-pavers",
});

export default function PatioPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Patio and lanai pavers", path: "/services/patio-lanai-pavers" }])} />
      <JsonLd
        data={serviceJsonLd({
          name: "Patio, Courtyard and Lanai Paver Extensions in Winter Garden, FL",
          description: "On-site estimates for patio, courtyard, and lanai pavers in Winter Garden and West Orange County.",
          path: "/services/patio-lanai-pavers",
          serviceType: "Patio and lanai paver installation",
        })}
      />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Patio and lanai pavers" }]}
        kicker="Outdoor living"
        title="Patio, courtyard, and lanai paver extensions in Winter Garden, FL"
        intro="West Orange homes are built around outdoor rooms: covered lanais, small courtyards, and rear patios that take the overflow from the kitchen. Pavers let those rooms grow without pouring another permanent slab."
        heroImage={siteImages.patioLanai.src}
        heroAlt={siteImages.patioLanai.alt}
        heroPosition="58% 100%"
      >
        <h2>Where patio pavers earn their keep</h2>
        <p>
          A typical request is a lanai extension for a grill, a dining set, or a path from the cage to the yard. Courtyard entries in
          downtown-adjacent Winter Garden homes and newer Horizon West plans often want a quieter surface than plain concrete. Walkways
          from the driveway to a side gate are a related small project and usually cost more per square foot because of cuts and edges.
        </p>
        <p>
          2026 planning ranges for standard concrete patio pavers in this market are often about $13–$21 per square foot installed.
          Travertine and porcelain sit higher. A 16x20 patio can plan near $4,500–$7,000 in standard pavers before furniture walls or
          seat walls. Small courtyards cost more per foot than a wide rear patio.
        </p>
        <h2>Meeting the house, the cage, and the yard</h2>
        <p>
          The technical work is the transition. The patio should sit at a comfortable height to the lanai door, keep the screen-enclosure
          track serviceable, and slope water into the yard rather than back to the slab. Florida rain will find any reverse pitch.
          Irrigation heads and downspouts should be adjusted so they do not wash joint sand into the lawn.
        </p>
        <p>
          Sandy soil still needs a compacted base. Patio work is lighter than a driveway, but roots, old builder debris, and low spots
          show up quickly once furniture is in place. A site visit is the right time to decide whether a seat wall, fire-pit pad, or
          lighting sleeve belongs in the same mobilization.
        </p>
        <h2>HOA and outdoor-living rules</h2>
        <p>
          Rear-yard patios are a common architectural-review item in Hamlin, Waterleigh, and Stoneybrook West. Guidelines may limit
          hardscape area, require earth tones, and ask for a survey sketch. Fire features, if planned, can trigger a separate review.
          Note the community on the estimate form so samples match what the board is likely to accept.
        </p>
        <h2>Process</h2>
        <ol>
          <li>Request the estimate with the rooms you want to connect: lanai, courtyard, grill pad, or walkway.</li>
          <li>On-site measurement, door and drain check, and paver samples against the house color.</li>
          <li>Base prep, edge restraint, pattern, and clean cuts at walls and cage posts.</li>
          <li>Walkthrough and a sealing plan if you want the new patio to match a sealed pool deck.</li>
        </ol>
        <h2>Patio FAQ</h2>
        <FaqList faqs={faqs} />
      </InnerPage>
    </>
  );
}
