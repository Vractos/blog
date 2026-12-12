import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Pages from the old Astro site that no longer exist.
  async redirects() {
    return [
      { source: "/search", destination: "/posts", permanent: true },
      { source: "/archives", destination: "/posts", permanent: true },
      { source: "/og.png", destination: "/opengraph-image", permanent: true },
    ];
  },
};

export default nextConfig;
