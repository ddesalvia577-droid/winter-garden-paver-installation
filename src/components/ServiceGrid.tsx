import Image from "next/image";
import Link from "next/link";
import { siteImages } from "@/lib/images";

const services = [
  {
    href: "/services/driveway-pavers",
    title: "Driveway pavers",
    text: "Replace builder concrete with interlocking driveway pavers sized for West Orange vehicles, HOA colors, and summer runoff.",
    image: siteImages.driveway,
    objectPosition: "center 72%",
  },
  {
    href: "/services/pool-deck-pavers",
    title: "Pool deck & travertine",
    text: "Cool-touch travertine and slip-resistant concrete pavers for pool decks that see Florida sun and wet feet.",
    image: siteImages.poolDeck,
    objectPosition: "center 58%",
  },
  {
    href: "/services/patio-lanai-pavers",
    title: "Patio, courtyard & lanai",
    text: "Extend outdoor living with patio and lanai pavers that meet the house, screen enclosure, and yard drainage.",
    image: siteImages.patioLanai,
    objectPosition: "58% 82%",
  },
  {
    href: "/services/paver-sealing-repair",
    title: "Sealing & sunken paver repair",
    text: "Clean, re-sand, seal, and reset settled pavers after storms, irrigation leaks, or a thin original base.",
    image: siteImages.sealing,
    objectPosition: "center 70%",
  },
];

export function ServiceGrid() {
  return (
    <div className="service-grid">
      {services.map((service) => (
        <Link key={service.href} href={service.href} className="card service-card">
          <div className="service-card-media">
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 270px"
              style={{ objectPosition: service.objectPosition }}
            />
          </div>
          <div className="service-card-body">
            <h3>{service.title}</h3>
            <p className="muted">{service.text}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
