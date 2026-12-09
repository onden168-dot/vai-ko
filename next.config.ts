import type { NextConfig } from "next";

// Static export so the shop can be hosted free on GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is "/vai-ko" on GitHub Pages (set by the deploy workflow).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // Lint runs separately (npm run lint) so a style warning never blocks a deploy.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
