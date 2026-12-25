import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";

export function PageBanner({
  crumbs,
  kicker,
  title,
  intro,
  imageSrc,
  imageAlt,
  imagePosition = "center",
}: {
  crumbs: { name: string; href?: string }[];
  kicker: string;
  title: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
}) {
  return (
    <section className="page-banner">
      <Image
        className="page-banner-photo"
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        priority
        style={{ objectPosition: imagePosition }}
      />
      <div className="page-banner-overlay" />
      <div className="wrap page-banner-copy">
        <Breadcrumbs items={crumbs} />
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="page-banner-intro">{intro}</p>
      </div>
    </section>
  );
}
