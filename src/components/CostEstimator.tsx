"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ESTIMATOR_STORAGE_KEY,
  estimateProject,
  formatEstimateRange,
  materialTiers,
  projectTypes,
  type MaterialTierId,
  type ProjectTypeId,
} from "@/lib/pricing";

export function CostEstimator() {
  const [projectType, setProjectType] = useState<ProjectTypeId>("driveway");
  const [material, setMaterial] = useState<MaterialTierId>("concrete");
  const [sqft, setSqft] = useState(600);
  const [demoHaulAway, setDemoHaulAway] = useState(true);
  const [polymericSeal, setPolymericSeal] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  const result = useMemo(
    () =>
      estimateProject({
        projectType,
        material,
        sqft,
        demoHaulAway,
        polymericSeal,
      }),
    [projectType, material, sqft, demoHaulAway, polymericSeal],
  );

  function applyToForm() {
    const projectLabel = projectTypes.find((item) => item.id === projectType)?.formValue ?? "Driveway";
    sessionStorage.setItem(
      ESTIMATOR_STORAGE_KEY,
      JSON.stringify({
        projectType: projectLabel,
        sqft: String(sqft),
        notes: result.summary,
        estimatorSummary: result.summary,
      }),
    );
    setSaved(true);
    const form = document.getElementById("estimate");
    if (form) {
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      window.dispatchEvent(new Event("wg-estimate-prefill"));
    } else {
      router.push("/contact#estimate");
    }
  }

  return (
    <div className="card" style={{ padding: "1.4rem" }}>
      <p className="kicker">Interactive estimator</p>
      <h2 style={{ marginTop: "0.35rem" }}>Paver cost estimator for Central Florida</h2>
      <p className="muted">
        Choose the project, material tier, and approximate size. The range reflects typical 2026 installed pricing in Winter Garden and nearby West Orange County.
      </p>

      <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <div className="field">
          <label htmlFor="est-project">Project type</label>
          <select id="est-project" value={projectType} onChange={(e) => setProjectType(e.target.value as ProjectTypeId)}>
            {projectTypes.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="est-material">Material tier</label>
          <select id="est-material" value={material} onChange={(e) => setMaterial(e.target.value as MaterialTierId)}>
            {materialTiers.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field" style={{ marginTop: "1rem" }}>
        <label htmlFor="est-sqft">Approximate square footage: {sqft.toLocaleString("en-US")} sq ft</label>
        <input
          id="est-sqft"
          type="range"
          min={200}
          max={3000}
          step={25}
          value={Math.min(3000, Math.max(200, sqft))}
          onChange={(e) => setSqft(Number(e.target.value))}
        />
        <div className="muted" style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem" }}>
          <span>200 sq ft</span>
          <span>3,000+ sq ft</span>
        </div>
        <input
          aria-label="Exact square footage"
          inputMode="numeric"
          value={sqft}
          onChange={(e) => setSqft(Number(e.target.value) || 200)}
          style={{ marginTop: "0.5rem", maxWidth: 160, border: "1px solid var(--line)", borderRadius: 12, padding: "0.55rem 0.7rem" }}
        />
      </div>

      {projectType !== "sealing" ? (
        <div style={{ display: "grid", gap: "0.6rem", marginTop: "1rem" }}>
          <label style={{ display: "flex", gap: "0.55rem", alignItems: "center" }}>
            <input type="checkbox" checked={demoHaulAway} onChange={(e) => setDemoHaulAway(e.target.checked)} />
            Include demo and haul-away of existing concrete, asphalt, or pavers
          </label>
          <label style={{ display: "flex", gap: "0.55rem", alignItems: "center" }}>
            <input type="checkbox" checked={polymericSeal} onChange={(e) => setPolymericSeal(e.target.checked)} />
            Include polymeric sand and sealing
          </label>
        </div>
      ) : null}

      <div style={{ marginTop: "1.25rem", padding: "1rem", borderRadius: "1rem", background: "#f6efe4" }}>
        <p className="muted" style={{ margin: 0 }}>Estimated installed range</p>
        <p className="display" style={{ fontSize: "2rem", margin: "0.2rem 0" }}>
          {formatEstimateRange(result.low, result.high)}
        </p>
        <p className="muted" style={{ marginTop: 0 }}>
          About ${result.perSqFtLow.toFixed(2)}–${result.perSqFtHigh.toFixed(2)} per sq ft for this selection.
        </p>
        <ul className="muted" style={{ paddingLeft: "1.1rem" }}>
          {result.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <button className="btn btn-primary" type="button" onClick={applyToForm}>
          Use this estimate in the free quote form
        </button>
        {saved ? <p className="muted">The estimate was added to the form. Complete your contact details to request the on-site visit.</p> : null}
      </div>
    </div>
  );
}
