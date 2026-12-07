import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  // Both flags keep Next from writing an AGENTS.md file.
  // agentUpgrade: false also turns off Next's security-advisory reminders
  // during `next dev` and `next build`, so check Next.js security releases.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // Temporary until the home page lists posts.
    return [{ source: "/", destination: "/about", permanent: false }];
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
