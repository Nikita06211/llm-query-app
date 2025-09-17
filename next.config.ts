import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    // Skip ESLint checks during production builds and `next build`
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
