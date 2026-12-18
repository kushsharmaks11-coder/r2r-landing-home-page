// Required by the static export (output: "export")
export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.brand.siteUrl,
      lastModified: new Date("2026-11-28"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
