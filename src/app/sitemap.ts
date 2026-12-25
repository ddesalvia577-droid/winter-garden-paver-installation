import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const paths = [
  "/",
  "/pricing",
  "/gallery",
  "/about",
  "/contact",
  "/services/driveway-pavers",
  "/services/pool-deck-pavers",
  "/services/patio-lanai-pavers",
  "/services/paver-sealing-repair",
  "/areas/winter-garden",
  "/areas/oakland",
  "/areas/horizon-west",
  "/areas/windermere",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified: new Date("2026-12-25"),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
