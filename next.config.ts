import type { NextConfig } from "next";

const cloudinaryCloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

const nextConfig: NextConfig = {
  // Don't generate AGENTS.md on every `next dev`.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    remotePatterns: [
      new URL("https://ftp.goit.study/**"),
      ...(cloudinaryCloudName
        ? [new URL(`https://res.cloudinary.com/${cloudinaryCloudName}/**`)]
        : []),
    ],
  },
};

export default nextConfig;
