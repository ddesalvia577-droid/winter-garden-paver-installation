import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Estimate Request Received | Winter Garden Paver Installation",
  description: "Your Winter Garden paver estimate request was received. Keep the reference number for your records.",
  path: "/thank-you",
  index: false,
});

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const params = await searchParams;
  const reference = (params.ref ?? "").replace(/[^A-Z0-9-]/gi, "").slice(0, 20);

  return (
    <div className="wrap" style={{ padding: "4rem 0" }}>
      <div className="card" style={{ padding: "2rem", maxWidth: 720 }}>
        <p className="kicker">Request received</p>
        <h1>Thank you. Your estimate request is in.</h1>
        {reference ? (
          <p>
            Reference number: <strong>{reference}</strong>
          </p>
        ) : (
          <p>Your request was received.</p>
        )}
        <p className="muted" style={{ lineHeight: 1.7 }}>
          A local paver professional serving Winter Garden and West Orange County can follow up to schedule the free on-site measurement.
          Keep this reference number if you need to mention the request later. This page does not display anyone else’s project details.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link className="btn btn-primary" href="/">Back to home</Link>
          <Link className="btn btn-secondary" href="/pricing">Review paver pricing</Link>
        </div>
      </div>
    </div>
  );
}
