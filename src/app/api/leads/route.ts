import { NextResponse } from "next/server";
import {
  clientIp,
  forwardLead,
  hashIp,
  insertLead,
  memoryRateLimited,
  parseLeadPayload,
  recentLeadCount,
} from "@/lib/leads";

export const runtime = "nodejs";

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    const json = (await request.json()) as unknown;
    if (!json || typeof json !== "object" || Array.isArray(json)) return {};
    return json as Record<string, unknown>;
  }
  const form = await request.formData();
  const raw: Record<string, unknown> = {};
  for (const [key, value] of form.entries()) {
    raw[key] = typeof value === "string" ? value : "";
  }
  return raw;
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 20000) {
    return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });
  }

  let raw: Record<string, unknown>;
  try {
    raw = await readBody(request);
  } catch {
    return NextResponse.json({ ok: false, error: "Could not read the form." }, { status: 400 });
  }

  const parsed = parseLeadPayload(raw);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, errors: parsed.errors }, { status: 400 });
  }

  // Honeypot: bots that fill the hidden company field get a quiet success with no stored lead.
  if (parsed.data.company) {
    return NextResponse.json({
      ok: true,
      reference: "WG-RECEIVED",
      message: "Thanks. Your estimate request was received.",
    });
  }

  const ipHash = hashIp(clientIp(request));
  if (memoryRateLimited(ipHash)) {
    return NextResponse.json(
      { ok: false, error: "Please wait a few minutes before sending another request." },
      { status: 429 },
    );
  }

  try {
    const recent = await recentLeadCount(ipHash);
    if (recent >= 6) {
      return NextResponse.json(
        { ok: false, error: "Please wait a few minutes before sending another request." },
        { status: 429 },
      );
    }

    const lead = await insertLead(parsed.data, ipHash);
    await forwardLead(lead);

    const wantsHtml = (request.headers.get("accept") ?? "").includes("text/html");
    if (wantsHtml && !(request.headers.get("content-type") ?? "").includes("application/json")) {
      return NextResponse.redirect(new URL(`/thank-you?ref=${encodeURIComponent(lead.reference)}`, request.url), 303);
    }

    return NextResponse.json({
      ok: true,
      reference: lead.reference,
      message: "Thanks. Your estimate request was received.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "The request could not be saved. Please try again." },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed." }, { status: 405 });
}
