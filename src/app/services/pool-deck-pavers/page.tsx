import { FaqList } from "@/components/FaqList";
import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { siteImages } from "@/lib/images";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const faqs = [
  {
    question: "Is travertine too slippery for a Florida pool deck?",
    answer:
      "Tumbled travertine is widely used around Central Florida pools because the texture helps when the deck is wet. Ask to see the actual finish, not just a color name. Smooth stone and some sealed surfaces can be slicker than a textured concrete pool paver.",
  },
  {
    question: "Why does travertine feel cooler than concrete?",
    answer:
      "Light travertine reflects more sun than dark concrete and usually stays more comfortable on bare feet. Color still matters: a dark porcelain or charcoal paver can get hot even if the material is premium.",
  },
  {
    question: "Can old pool-deck concrete be covered with pavers?",
    answer:
      "Sometimes, if the slab is sound and the new height still drains away from the house and toward the planned deck drains. Coping, screen-enclosure tracks, and door thresholds have to be checked first. Many decks are better rebuilt so the base and slope can be corrected.",
  },
];

export const metadata = pageMetadata({
  title: "Pool Deck & Travertine Paver Installation in Winter Garden, FL",
  description:
    "Pool deck and travertine paver installation in Winter Garden, FL. Cool-touch travertine, slip-resistant concrete pavers, and free on-site estimates for West Orange homes.",
  path: "/services/pool-deck-pavers",
});

export default function PoolDeckPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pool deck pavers", path: "/services/pool-deck-pavers" }])} />
      <JsonLd
        data={serviceJsonLd({
          name: "Pool Deck and Travertine Paver Installation in Winter Garden, FL",
          description: "On-site estimates for pool deck pavers and travertine in Winter Garden and West Orange County.",
          path: "/services/pool-deck-pavers",
          serviceType: "Pool deck paver installation",
        })}
      />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Pool deck pavers" }]}
        kicker="Pool decks"
        title="Pool deck and travertine paver installation in Winter Garden, FL"
        intro="A pool deck has to stay comfortable in full Florida sun, drain afternoon storms, and give wet feet a stable surface. Travertine and slip-resistant concrete pavers are the two materials homeowners compare most often."
        heroImage={siteImages.poolDeck.src}
        heroAlt={siteImages.poolDeck.alt}
        heroPosition="center 62%"
      >
        <h2>Cool-touch travertine and slip-resistant concrete</h2>
        <p>
          Travertine is the classic Central Florida pool-deck stone because light ivory and walnut tones stay cooler than many broom-finished
          slabs and hide water spots more kindly than a solid painted surface. Concrete pool pavers cost less and come in textured finishes
          made for wet areas. Porcelain and architectural pavers suit contemporary homes when the product is rated for outdoor wet use.
        </p>
        <p>
          2026 planning ranges in this market are often about $15–$20 per square foot for concrete pool-deck pavers and about $20–$28 for
          travertine, before coping or drain changes. A 500–750 sq ft deck can land near $8,000–$16,500 depending on material and access
          through a side gate. The free measurement confirms square footage, coping, and whether furniture pads or a summer kitchen change the layout.
        </p>
        <h2>Drainage, coping, and screen enclosures</h2>
        <p>
          Pool decks fail when water sits against the cage, the house, or a low corner by the equipment pad. The layout should shed rain
          and splash-out without sending it into the pool in a dirty sheet. Coping replacement, deck drains, and the height of the cage
          track belong in the conversation before pavers are ordered.
        </p>
        <p>
          Access matters in Windermere and Winter Garden backyards. If a skid steer cannot reach the deck, material moves by hand and labor
          rises. Mention gates, steps, and septic or drainfield locations on the estimate form.
        </p>
        <h2>HOA color and rear-yard rules</h2>
        <p>
          Many Horizon West and Winter Garden associations review rear-yard hardscape, especially if the deck expands beyond the original
          cage. Earth-tone travertine and concrete blends are easier to document than a high-contrast modern field. Bring the community
          name and any published guideline excerpt to the site visit.
        </p>
        <h2>Process</h2>
        <ol>
          <li>Request the estimate with approximate deck size and whether the pool is already in place.</li>
          <li>On-site measurement, coping and drain review, and material samples in sun and shade.</li>
          <li>Base or overlay decision, precision cuts at the coping and cage, and a slip-aware finish.</li>
          <li>Walkthrough, joint sand, and a sealing plan suited to a wet deck.</li>
        </ol>
        <h2>Pool deck FAQ</h2>
        <FaqList faqs={faqs} />
      </InnerPage>
    </>
  );
}
