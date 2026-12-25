import { JsonLd } from "@/components/JsonLd";
import { ProjectGallery } from "@/components/ProjectGallery";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Paver Project Gallery | Winter Garden FL Style Inspiration",
  description:
    "Browse paver style inspiration for Winter Garden and West Orange County: driveway pavers, travertine pool decks, curved walkways, fire-pit patios, outdoor kitchens, and sealed brick.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <section className="section">
        <div className="wrap">
          <ProjectGallery heading="Paver Project Gallery" headingLevel="h1" />
        </div>
      </section>
    </>
  );
}
