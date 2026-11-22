import type { MetadataRoute } from "next";
import { publications } from "@/data/publications";

export const dynamic = "force-static";

const BASE_URL = "https://sjoerdvink99.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...publications.map((pub) => ({
      url: `${BASE_URL}/publications/${pub.slug}/`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
