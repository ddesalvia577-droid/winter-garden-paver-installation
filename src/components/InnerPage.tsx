import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { QuoteForm } from "./QuoteForm";

export function InnerPage({
  crumbs,
  kicker,
  title,
  intro,
  children,
}: {
  crumbs: { name: string; href?: string }[];
  kicker: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="wrap" style={{ padding: "2.2rem 0 4rem" }}>
      <Breadcrumbs items={crumbs} />
      <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "minmax(0, 1.4fr) minmax(280px, 0.8fr)" }} className="inner-grid">
        <div>
          <p className="kicker">{kicker}</p>
          <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.1 }}>{title}</h1>
          <p className="muted" style={{ fontSize: "1.08rem", lineHeight: 1.7 }}>{intro}</p>
          <div className="prose">{children}</div>
        </div>
        <aside>
          <QuoteForm compact heading="Request a free on-site estimate" />
        </aside>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .inner-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
