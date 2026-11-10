import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Case study pages read content/ at request time for addresses that were not built ahead,
  // so the folder must be bundled with the server on Vercel.
  outputFileTracingIncludes: {
    "/projects/[slug]": ["./content/**/*"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
