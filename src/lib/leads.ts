import { createHash, randomUUID } from "node:crypto";
import { sql } from "./db";
import { TIMELINES } from "./pricing";

export { TIMELINES };

export const PROJECT_TYPES = [
  "Driveway",
  "Pool Deck",
  "Patio / Lanai",
  "Walkway",
  "Paver Sealing / Repair",
  "Other",
] as const;

export type LeadInput = {
  name: string;
  phone: string;
  email: string;
  zip: string;
  neighborhood: string;
  projectType: string;
  sqft: string;
  timeline: string;
  notes: string;
  sourcePage: string;
  estimatorSummary: string;
  company: string;
};

export type LeadRecord = {
  id: string;
  reference: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  zip: string;
  neighborhood: string;
  projectType: string;
  sqft: number | null;
  timeline: string;
  notes: string;
  sourcePage: string;
  estimatorSummary: string;
};

const recentHits = new Map<string, number[]>();

function clip(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function digits(value: string): string {
  return value.replace(/\D/g, "");
}

export function parseLeadPayload(raw: Record<string, unknown>): {
  ok: true;
  data: LeadInput;
} | {
  ok: false;
  errors: Record<string, string>;
} {
  const data: LeadInput = {
    name: clip(raw.name, 80),
    phone: clip(raw.phone, 30),
    email: clip(raw.email, 120).toLowerCase(),
    zip: clip(raw.zip, 10),
    neighborhood: clip(raw.neighborhood, 80),
    projectType: clip(raw.projectType, 40),
    sqft: clip(raw.sqft, 8),
    timeline: clip(raw.timeline, 40),
    notes: clip(raw.notes, 2000),
    sourcePage: clip(raw.sourcePage, 180) || "/",
    estimatorSummary: clip(raw.estimatorSummary, 500),
    company: clip(raw.company, 80),
  };

  const errors: Record<string, string> = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  const phoneDigits = digits(data.phone);
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!/^\d{5}$/.test(data.zip)) errors.zip = "Please enter a 5-digit ZIP code.";
  if (!PROJECT_TYPES.includes(data.projectType as (typeof PROJECT_TYPES)[number])) {
    errors.projectType = "Please choose a project type.";
  }
  if (data.sqft && !/^\d{2,5}$/.test(data.sqft)) {
    errors.sqft = "Square footage should be a whole number.";
  }
  if (data.timeline && !TIMELINES.includes(data.timeline as (typeof TIMELINES)[number])) {
    errors.timeline = "Please choose a timeline.";
  }
  if (!data.sourcePage.startsWith("/")) data.sourcePage = "/";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data };
}

export function hashIp(ip: string): string {
  return createHash("sha256").update(`wg-pavers:${ip}`).digest("hex").slice(0, 32);
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function memoryRateLimited(ipHash: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const hits = (recentHits.get(ipHash) ?? []).filter((stamp) => now - stamp < windowMs);
  if (hits.length >= 6) {
    recentHits.set(ipHash, hits);
    return true;
  }
  hits.push(now);
  recentHits.set(ipHash, hits);
  return false;
}

function makeReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  const bytes = randomUUID().replace(/-/g, "");
  for (let i = 0; i < 6; i += 1) {
    suffix += alphabet[parseInt(bytes.slice(i * 2, i * 2 + 2), 16) % alphabet.length];
  }
  return `WG-${suffix}`;
}

export async function recentLeadCount(ipHash: string): Promise<number> {
  const rows = await sql<{ count: string | number }>(
    "select count(*)::int as count from leads where ip_hash = $1 and created_at > now() - interval '15 minutes'",
    [ipHash],
  );
  return Number(rows[0]?.count ?? 0);
}

export async function insertLead(data: LeadInput, ipHash: string): Promise<LeadRecord> {
  const id = randomUUID();
  const reference = makeReference();
  const sqft = data.sqft ? Number(data.sqft) : null;
  const rows = await sql<{
    id: string;
    reference: string;
    created_at: string | Date;
  }>(
    `insert into leads (
      id, reference, name, phone, email, zip, neighborhood, project_type, sqft,
      timeline, notes, source_page, estimator_summary, ip_hash
    ) values (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14
    ) returning id, reference, created_at`,
    [
      id,
      reference,
      data.name,
      data.phone,
      data.email,
      data.zip,
      data.neighborhood,
      data.projectType,
      sqft,
      data.timeline,
      data.notes,
      data.sourcePage,
      data.estimatorSummary,
      ipHash,
    ],
  );

  const row = rows[0];
  return {
    id: row.id,
    reference: row.reference,
    createdAt: new Date(row.created_at).toISOString(),
    name: data.name,
    phone: data.phone,
    email: data.email,
    zip: data.zip,
    neighborhood: data.neighborhood,
    projectType: data.projectType,
    sqft,
    timeline: data.timeline,
    notes: data.notes,
    sourcePage: data.sourcePage,
    estimatorSummary: data.estimatorSummary,
  };
}

export function leadWebhookHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const secret = process.env.LEAD_WEBHOOK_SECRET?.trim() ?? "";
  if (secret) {
    headers.Authorization = `Bearer ${secret}`;
  }
  return headers;
}

export async function forwardLead(lead: LeadRecord): Promise<void> {
  const webhook = process.env.LEAD_WEBHOOK_URL?.trim() ?? "";
  if (!webhook) return;

  let parsed: URL;
  try {
    parsed = new URL(webhook);
  } catch {
    console.error("Lead webhook URL is invalid; skipping forward.");
    return;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;
  if (parsed.hostname === "localhost" || parsed.hostname.endsWith(".local")) return;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch(parsed.toString(), {
      method: "POST",
      headers: leadWebhookHeaders(),
      body: JSON.stringify({
        event: "lead.created",
        reference: lead.reference,
        createdAt: lead.createdAt,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        zip: lead.zip,
        neighborhood: lead.neighborhood,
        projectType: lead.projectType,
        sqft: lead.sqft,
        timeline: lead.timeline,
        notes: lead.notes,
        sourcePage: lead.sourcePage,
        estimatorSummary: lead.estimatorSummary,
      }),
      signal: controller.signal,
      redirect: "error",
    });
    if (!response.ok) {
      console.error(`Lead webhook returned HTTP ${response.status} for ${lead.reference}.`);
    }
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown error";
    console.error(`Lead webhook failed for ${lead.reference}: ${reason}`);
  } finally {
    clearTimeout(timer);
  }
}
