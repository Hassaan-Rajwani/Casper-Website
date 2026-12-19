import type { MetadataRoute } from "next";
import { getPublicCatalog } from "@/lib/catalog-server";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/policies`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  try {
    const catalog = await getPublicCatalog();
    if (catalog.status !== "ok") {
      return entries;
    }

    for (const product of catalog.products) {
      entries.push({
        url: `${SITE_URL}/products/${product.id}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    return entries;
  } catch {
    return entries;
  }
}
