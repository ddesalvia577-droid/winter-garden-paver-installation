import Link from "next/link";

export function StickyCta() {
  return (
    <div
      className="sticky-cta"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 50,
        padding: "0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom))",
        background: "rgba(31, 36, 40, 0.94)",
      }}
    >
      <Link
        href="/contact#estimate"
        className="btn btn-primary"
        style={{ width: "100%", textAlign: "center" }}
      >
        Get Free Estimate
      </Link>
      <style>{`
        @media (min-width: 768px) {
          .sticky-cta { display: none; }
        }
      `}</style>
    </div>
  );
}
