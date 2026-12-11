import type { NextConfig } from "next";

// Old Shopify addresses (the previous UK site), so existing links and search results keep working.
const shopifyPages: Record<string, string> = {
  "about-us": "/about/",
  contact: "/contact/",
  warranty: "/warranty/",
  "delivery-returns": "/delivery-returns/",
  "terms-conditions": "/terms/",
  "privacy-policy": "/privacy/",
  "cookies-policy": "/privacy/",
  "modern-slavery-policy": "/modern-slavery/",
};

const nextConfig: NextConfig = {
  // Self-contained Node server in .next/standalone, for the Docker image (see Dockerfile).
  output: "standalone",
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Images in public/ are already resized WebP (scripts/normalize-images.mjs), so they are served as they are.
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      ...Object.entries(shopifyPages).map(([from, to]) => ({ source: `/pages/${from}`, destination: to, permanent: true })),
      { source: "/collections/:path*", destination: "/products/", permanent: true },
      { source: "/:page(cart|account|search)/:path*", destination: "/", permanent: true },
      // An old Shopify product page (anything under /products/ that is not one of our family pages).
      {
        source: "/products/:handle((?!(?:erp-circulator|home-booster|re-circulation|drainage)(?:/|$))[^/]+)",
        destination: "/products/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
