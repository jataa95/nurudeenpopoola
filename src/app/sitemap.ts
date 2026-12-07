import type { MetadataRoute } from "next";
import { site, works } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/works", "/about", "/contact"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p ? 0.8 : 1 }));
  return [...pages, ...works.map((w) => ({ url: `${site.url}/works/${w.slug}`, changeFrequency: "yearly" as const, priority: 0.7 }))];
}
