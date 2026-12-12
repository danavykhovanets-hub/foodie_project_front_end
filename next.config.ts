import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't generate AGENTS.md on every `next dev`.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
