import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  index?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  index = true,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function localBusinessJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    url: siteConfig.url,
    description:
      "Free on-site paver estimate requests for homeowners in Winter Garden, Oakland, Horizon West, Windermere, and nearby West Orange County, Florida. Submissions are matched with a vetted local paver professional.",
    areaServed: [
      { "@type": "City", name: "Winter Garden", containedInPlace: { "@type": "State", name: "Florida" } },
      { "@type": "City", name: "Oakland", containedInPlace: { "@type": "State", name: "Florida" } },
      { "@type": "Place", name: "Horizon West, Florida" },
      { "@type": "City", name: "Windermere", containedInPlace: { "@type": "State", name: "Florida" } },
      { "@type": "City", name: "Ocoee", containedInPlace: { "@type": "State", name: "Florida" } },
    ],
    knowsAbout: [
      "Paver driveway installation",
      "Pool deck pavers",
      "Travertine pool decks",
      "Patio and lanai pavers",
      "Paver sealing and repair",
    ],
  };

  if (siteConfig.phoneTel) data.telephone = siteConfig.phoneTel;
  if (siteConfig.email) data.email = siteConfig.email;

  return data;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: absoluteUrl(input.path),
    provider: { "@id": `${siteConfig.url}/#business` },
    areaServed: [
      "Winter Garden, FL",
      "Oakland, FL",
      "Horizon West, FL",
      "Windermere, FL",
      "Ocoee, FL",
    ],
  };
}
