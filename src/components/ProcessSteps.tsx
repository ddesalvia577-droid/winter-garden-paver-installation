const steps = [
  { n: "01", title: "Request an estimate", text: "Share the project type, ZIP or neighborhood, and approximate size. The estimator can pre-fill the form." },
  { n: "02", title: "On-site measurement & samples", text: "A local pro measures the area, checks drainage and access, and brings paver samples that fit the house and HOA." },
  { n: "03", title: "Base prep & precision install", text: "The crew excavates, builds a compacted base, sets edge restraint, and lays the pattern with clean cuts." },
  { n: "04", title: "Final walkthrough & sealing", text: "You walk the finished surface. Joint sand and sealing are reviewed so the pavers stay tight through Florida rain." },
];

export function ProcessSteps() {
  return (
    <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
      {steps.map((step) => (
        <div key={step.n} className="card" style={{ padding: "1.15rem" }}>
          <p className="kicker">{step.n}</p>
          <h3 style={{ marginTop: "0.4rem" }}>{step.title}</h3>
          <p className="muted" style={{ marginBottom: 0 }}>{step.text}</p>
        </div>
      ))}
    </div>
  );
}
