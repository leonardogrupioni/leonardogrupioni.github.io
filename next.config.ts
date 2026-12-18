import type { NextConfig } from "next";

// Static export: `next build` writes a plain HTML site to ./out,
// which the GitHub Actions workflow publishes to GitHub Pages.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
