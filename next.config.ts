import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  // Both flags keep Next from writing AGENTS.md (CLAUDE.md covers it).
  // agentUpgrade: false also turns off Next's security-advisory reminders
  // during `next dev` and `next build`.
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
