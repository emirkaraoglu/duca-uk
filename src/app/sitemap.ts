import type { MetadataRoute } from "next";
import { families, products } from "@/content/products";
import { site } from "@/content/site";

// Written once at build time into out/ (static export).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/products", "/about", "/contact", "/warranty", "/delivery-returns", "/terms", "/privacy", "/modern-slavery"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p === "/" ? "/" : p + "/"}`, priority: p === "/" ? 1 : 0.5 })),
    ...families.map((f) => ({ url: `${site.url}/products/${f.slug}/`, priority: 0.8 })),
    ...products.map((p) => ({ url: `${site.url}/product/${p.slug}/`, priority: 0.9 })),
  ];
}
