import type { NextConfig } from "next";

/** GitHub Pages project path. Use "" for a user/org site (username.github.io). */
const repo = "/next-static-site";
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: isProd ? repo : "",
  assetPrefix: isProd ? `${repo}/` : "",
  experimental: {
    agentFeedback: true,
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
