import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is plain static files (HTML, CSS, JS, images) in out/, so it runs on any web server.
  output: "export",
  // Every page is written as folder/index.html, which every server serves without rewrite rules.
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // No image server in a static export. Images in public/ are already resized WebP (scripts/normalize-images.mjs).
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
