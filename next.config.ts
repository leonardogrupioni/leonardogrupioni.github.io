import type { NextConfig } from "next";

// Static export: `next build` writes a plain HTML site to ./out,
// which the GitHub Actions workflow publishes to GitHub Pages.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Each language has its own root layout, so the site-wide 404 page is app/global-not-found.tsx.
  experimental: { globalNotFound: true },
};

export default nextConfig;
