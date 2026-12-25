const badges = [
  { title: "Licensed & insured local pros", text: "Estimate requests are matched with West Orange paver professionals who carry coverage for residential hardscape work." },
  { title: "Free on-site measurements", text: "Square footage, slope, access, and existing concrete are checked at the home before a written proposal." },
  { title: "Florida sandy-soil base prep", text: "The useful part of a paver job is the compacted base, edge restraint, and drainage, not just the surface color." },
  { title: "HOA-friendly designs", text: "Earth-tone palettes and sample boards help with architectural review in Hamlin, Waterleigh, Oakland Park in Winter Garden, and Stoneybrook West." },
];

export function TrustBadges() {
  return (
    <div style={{ display: "grid", gap: "0.85rem", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))" }}>
      {badges.map((badge) => (
        <div key={badge.title} className="card" style={{ padding: "1rem" }}>
          <p style={{ margin: "0 0 0.35rem", fontWeight: 700 }}>{badge.title}</p>
          <p className="muted" style={{ margin: 0, lineHeight: 1.55 }}>{badge.text}</p>
        </div>
      ))}
    </div>
  );
}
