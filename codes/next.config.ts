import type { NextConfig } from "next";

// GitHub Pages build: the deployment workflow sets these two values.
// - STATIC_EXPORT: write plain HTML files into the `out` folder
// - NEXT_PUBLIC_BASE_PATH: the site lives under /<repository name>
// With neither set (normal development) the site behaves as usual.
const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // These two experimental features cannot be used in a static export
  cacheComponents: !isStaticExport,
  partialPrefetching: !isStaticExport,
  ...(isStaticExport && {
    output: "export",
    trailingSlash: true, // /co-work/ -> out/co-work/index.html
    // The built-in image resizer needs a server, which GitHub Pages does not have
    images: { unoptimized: true },
  }),
  ...(basePath && { basePath }),
  turbopack: {
    // This folder is the project root. Stops Next.js looking at lock files
    // in folders above the repository.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
