"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { galleryFilters, galleryProjects, type GalleryFilterId } from "@/lib/images";

export function ProjectGallery({
  heading = "Paver Project Gallery",
  headingLevel = "h2",
  showIntro = true,
}: {
  heading?: string;
  headingLevel?: "h1" | "h2";
  showIntro?: boolean;
}) {
  const Heading = headingLevel;
  const [filter, setFilter] = useState<GalleryFilterId>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visible = useMemo(
    () => galleryProjects.filter((project) => filter === "all" || project.filter === filter),
    [filter],
  );

  const active = activeIndex === null ? null : visible[activeIndex] ?? null;

  useEffect(() => {
    if (activeIndex === null) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current === null ? current : (current + 1) % visible.length));
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null ? current : (current - 1 + visible.length) % visible.length,
        );
      }
    }

    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("lightbox-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      document.body.classList.remove("lightbox-open");
    };
  }, [activeIndex, visible.length]);

  return (
    <div id="gallery" className="project-gallery">
      <p className="kicker">Project styles</p>
      <Heading>{heading}</Heading>
      {showIntro ? (
        <p className="muted gallery-intro">
          Browse six paver looks homeowners often compare: driveways, travertine pool decks, curved walkways,
          fire-pit patios, outdoor kitchens, and freshly sealed brick. These photos are style inspiration.
          They are not labeled as completed jobs, customer names, or street addresses.
        </p>
      ) : null}

      <div className="gallery-filters" role="tablist" aria-label="Filter gallery by project style">
        {galleryFilters.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={filter === item.id ? "gallery-filter is-active" : "gallery-filter"}
            onClick={() => {
              setFilter(item.id);
              setActiveIndex(null);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {visible.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className="gallery-card"
            onClick={() => setActiveIndex(index)}
          >
            <span className="gallery-card-media">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 360px"
                style={{ objectPosition: project.objectPosition }}
              />
            </span>
            <span className="gallery-card-copy">
              <strong>{project.title}</strong>
              <span>{project.caption}</span>
            </span>
          </button>
        ))}
      </div>

      {active
        ? createPortal(
            <div
              className="gallery-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              onClick={() => setActiveIndex(null)}
            >
              <div className="gallery-lightbox-panel" onClick={(event) => event.stopPropagation()}>
                <button type="button" className="gallery-lightbox-close" onClick={() => setActiveIndex(null)}>
                  Close
                </button>
                <div className="gallery-lightbox-media">
                  <Image
                    src={active.image.src}
                    alt={active.image.alt}
                    fill
                    sizes="90vw"
                    style={{ objectPosition: active.objectPosition }}
                  />
                </div>
                <div className="gallery-lightbox-copy">
                  <p className="kicker">{active.title}</p>
                  <p>{active.caption}</p>
                  <div className="gallery-lightbox-nav">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        setActiveIndex((current) =>
                          current === null ? current : (current - 1 + visible.length) % visible.length,
                        )
                      }
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        setActiveIndex((current) => (current === null ? current : (current + 1) % visible.length))
                      }
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
