"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function StickyCta() {
  const pathname = usePathname();
  const [formVisible, setFormVisible] = useState(true);

  useEffect(() => {
    const form = document.getElementById("estimate");
    if (!form) {
      const frame = window.requestAnimationFrame(() => setFormVisible(false));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setFormVisible(entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(form);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      className={formVisible ? "sticky-cta is-hidden" : "sticky-cta"}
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
        .sticky-cta.is-hidden { display: none; }
      `}</style>
    </div>
  );
}
