import { InnerPage } from "@/components/InnerPage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { hasEmail, hasPhone, siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact | Free Winter Garden Paver Estimate",
  description:
    "Contact Winter Garden Paver Installation to request a free on-site paver estimate in Winter Garden, Oakland, Horizon West, or Windermere, FL.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <InnerPage
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        kicker="Contact"
        title="Request a free Winter Garden paver estimate"
        intro="Use the form to send project details. Estimates are scheduled at the home. If a tracking phone number is connected later, it will appear in the header and footer."
      >
        <h2>What happens after you submit</h2>
        <p>
          The request is stored with a reference number. It can then be matched with a vetted local paver professional who serves your ZIP
          and neighborhood. That pro can measure the driveway, pool deck, patio, or repair area and send a written proposal.
        </p>
        <h2>Service area</h2>
        <p>
          Winter Garden, Oakland (Florida, near Lake Apopka), Horizon West, Windermere, and nearby Ocoee. Include your neighborhood if you
          live in an HOA so sample colors and access notes can be discussed on site.
        </p>
        {hasPhone() ? (
          <p>
            Phone: <a href={`tel:${siteConfig.phoneTel}`}>{siteConfig.phoneDisplay}</a>
          </p>
        ) : null}
        {hasEmail() ? (
          <p>
            Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
        ) : null}
      </InnerPage>
    </>
  );
}
