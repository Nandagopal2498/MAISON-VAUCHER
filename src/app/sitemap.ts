import type { MetadataRoute } from "next";
import { products } from "@/data/products";

const BASE_URL = "https://maisonvaucher.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/brands",
    "/about",
    "/contact",
    "/faq",
    "/shipping",
    "/warranty",
    "/provenance",
    "/concierge",
    "/reviews",
    "/wishlist",
    "/track-order",
    "/legal/privacy-policy",
    "/legal/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-12-01"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${BASE_URL}/product/${product.slug}`,
    lastModified: new Date(product.addedAt),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
