import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds the storefront as plain files for GitHub Pages (no admin, no server).
// Without it, it's the full app with the admin panel (run locally).
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = isExport
  ? {
      output: "export",
      basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
