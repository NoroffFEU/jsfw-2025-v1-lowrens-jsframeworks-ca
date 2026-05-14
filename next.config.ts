import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.noroff.dev",
        pathname: "/**",
      },
    ],
  },
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
