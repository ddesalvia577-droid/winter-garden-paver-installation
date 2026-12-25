"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ESTIMATOR_STORAGE_KEY, TIMELINES, projectTypes } from "@/lib/pricing";

type Prefill = {
  projectType?: string;
  sqft?: string;
  notes?: string;
  estimatorSummary?: string;
};

const empty = {
  name: "",
  phone: "",
  email: "",
  zip: "",
  neighborhood: "",
  projectType: "Driveway",
  sqft: "",
  timeline: "Within 1–3 months",
  notes: "",
  company: "",
};

export function QuoteForm({
  heading = "Request a free on-site estimate",
  compact = false,
}: {
  heading?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [form, setForm] = useState(empty);
  const [estimatorSummary, setEstimatorSummary] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    function applyPrefill() {
      try {
        const raw = sessionStorage.getItem(ESTIMATOR_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as Prefill;
        setForm((current) => ({
          ...current,
          projectType: parsed.projectType || current.projectType,
          sqft: parsed.sqft || current.sqft,
          notes: parsed.notes || current.notes,
        }));
        if (parsed.estimatorSummary) setEstimatorSummary(parsed.estimatorSummary);
      } catch {
        // Ignore a bad prefill payload.
      }
    }
    applyPrefill();
    window.addEventListener("wg-estimate-prefill", applyPrefill);
    return () => window.removeEventListener("wg-estimate-prefill", applyPrefill);
  }, []);

  const sourcePage = useMemo(() => pathname || "/", [pathname]);

  function update(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFormError("");
    setErrors({});
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...form,
          sourcePage,
          estimatorSummary,
        }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        errors?: Record<string, string>;
        error?: string;
      };
      if (!response.ok || !payload.ok || !payload.reference) {
        setErrors(payload.errors ?? {});
        setFormError(payload.error || "Please check the form and try again.");
        return;
      }
      sessionStorage.removeItem(ESTIMATOR_STORAGE_KEY);
      router.push(`/thank-you?ref=${encodeURIComponent(payload.reference)}`);
    } catch {
      setFormError("The request could not be sent. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form id="estimate" className="card" onSubmit={onSubmit} style={{ padding: compact ? "1.1rem" : "1.4rem", position: "relative" }}>
      <p className="kicker">Free estimate</p>
      <h2 style={{ margin: "0.35rem 0 0.4rem", fontSize: compact ? "1.45rem" : "1.7rem" }}>{heading}</h2>
      <p className="muted" style={{ marginTop: 0 }}>
        Tell us about the project. A local West Orange paver pro can measure on site and follow up with a written proposal.
      </p>
      {estimatorSummary ? (
        <p style={{ background: "#f6efe4", padding: "0.75rem 0.9rem", borderRadius: "0.8rem" }}>
          Estimator attached: {estimatorSummary}
        </p>
      ) : null}

      <div style={{ display: "grid", gap: "0.85rem", gridTemplateColumns: compact ? "1fr" : "repeat(auto-fit, minmax(180px, 1fr))" }}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} required />
          {errors.name ? <span style={{ color: "var(--terracotta-deep)", fontSize: "0.82rem" }}>{errors.name}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" autoComplete="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} required />
          {errors.phone ? <span style={{ color: "var(--terracotta-deep)", fontSize: "0.82rem" }}>{errors.phone}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => update("email", e.target.value)} required />
          {errors.email ? <span style={{ color: "var(--terracotta-deep)", fontSize: "0.82rem" }}>{errors.email}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="zip">ZIP</label>
          <input id="zip" name="zip" inputMode="numeric" autoComplete="postal-code" value={form.zip} onChange={(e) => update("zip", e.target.value)} required />
          {errors.zip ? <span style={{ color: "var(--terracotta-deep)", fontSize: "0.82rem" }}>{errors.zip}</span> : null}
        </div>
        <div className="field">
          <label htmlFor="neighborhood">Neighborhood</label>
          <input id="neighborhood" name="neighborhood" placeholder="Hamlin, Stoneybrook West, downtown..." value={form.neighborhood} onChange={(e) => update("neighborhood", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="projectType">Project type</label>
          <select id="projectType" name="projectType" value={form.projectType} onChange={(e) => update("projectType", e.target.value)}>
            {projectTypes.map((item) => (
              <option key={item.id} value={item.formValue}>{item.label}</option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="sqft">Approx. sq ft</label>
          <input id="sqft" name="sqft" inputMode="numeric" value={form.sqft} onChange={(e) => update("sqft", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="timeline">Timeline</label>
          <select id="timeline" name="timeline" value={form.timeline} onChange={(e) => update("timeline", e.target.value)}>
            {TIMELINES.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field" style={{ marginTop: "0.85rem" }}>
        <label htmlFor="notes">Notes</label>
        <textarea id="notes" name="notes" value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="HOA community, existing concrete, pool, access notes..." />
      </div>

      <div className="field" aria-hidden="true" style={{ position: "absolute", left: "-10000px" }}>
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => update("company", e.target.value)} />
      </div>

      {formError ? <p style={{ color: "var(--terracotta-deep)" }}>{formError}</p> : null}

      <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: "100%", marginTop: "1rem" }}>
        {submitting ? "Sending request..." : "Get matched with a vetted Winter Garden paver pro"}
      </button>
      <p className="muted" style={{ fontSize: "0.8rem", marginBottom: 0 }}>
        We use these details only to respond to your estimate request and match it with a local paver professional. No obligation.
      </p>
    </form>
  );
}
