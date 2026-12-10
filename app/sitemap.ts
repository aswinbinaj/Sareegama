import type { MetadataRoute } from "next";
import { SIGNATURE_PRODUCTS } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: "https://www.sareegamaa.in",
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.sareegamaa.in/collection",
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.sareegamaa.in/about",
      lastModified: "2026-12-08",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://www.sareegamaa.in/contact",
      lastModified: "2026-12-08",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = SIGNATURE_PRODUCTS.map(
    (product) => ({
      url: `https://www.sareegamaa.in/products/${product.id}`,
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  return [...staticRoutes, ...productRoutes];
}
