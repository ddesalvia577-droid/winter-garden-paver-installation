import Link from "next/link";

function PaverArt({ variant }: { variant: "drive" | "pool" | "patio" | "repair" }) {
  const fills =
    variant === "pool"
      ? ["#efe4d2", "#e2d2b8", "#d7c3a4", "#cbb592"]
      : variant === "patio"
        ? ["#e7d7c0", "#d9c3a4", "#c9ae8b", "#b85c38"]
        : variant === "repair"
          ? ["#ddd0bc", "#cbb89a", "#b7a184", "#8f4328"]
          : ["#e8dcc8", "#d4c0a0", "#c4a574", "#3d474c"];
  return (
    <svg viewBox="0 0 320 120" width="100%" height="96" aria-hidden="true" style={{ display: "block", borderRadius: 12 }}>
      <rect width="320" height="120" fill="#f6efe4" />
      {Array.from({ length: 18 }).map((_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        return (
          <rect
            key={i}
            x={10 + col * 50 + (row % 2) * 12}
            y={12 + row * 34}
            width="44"
            height="28"
            rx="3"
            fill={fills[i % fills.length]}
          />
        );
      })}
    </svg>
  );
}

const services = [
  {
    href: "/services/driveway-pavers",
    title: "Driveway pavers",
    text: "Replace builder concrete with interlocking driveway pavers sized for West Orange vehicles, HOA colors, and summer runoff.",
    variant: "drive" as const,
  },
  {
    href: "/services/pool-deck-pavers",
    title: "Pool deck & travertine",
    text: "Cool-touch travertine and slip-resistant concrete pavers for pool decks that see Florida sun and wet feet.",
    variant: "pool" as const,
  },
  {
    href: "/services/patio-lanai-pavers",
    title: "Patio, courtyard & lanai",
    text: "Extend outdoor living with patio and lanai pavers that meet the house, screen enclosure, and yard drainage.",
    variant: "patio" as const,
  },
  {
    href: "/services/paver-sealing-repair",
    title: "Sealing & sunken paver repair",
    text: "Clean, re-sand, seal, and reset settled pavers after storms, irrigation leaks, or a thin original base.",
    variant: "repair" as const,
  },
];

export function ServiceGrid() {
  return (
    <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}>
      {services.map((service) => (
        <Link key={service.href} href={service.href} className="card" style={{ padding: "1.2rem", textDecoration: "none" }}>
          <div style={{ marginBottom: "0.9rem" }}>
            <PaverArt variant={service.variant} />
          </div>
          <h3 style={{ marginTop: 0 }}>{service.title}</h3>
          <p className="muted" style={{ marginBottom: 0 }}>{service.text}</p>
        </Link>
      ))}
    </div>
  );
}
