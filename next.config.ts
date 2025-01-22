import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // Be cautious with this wildcard
        // Alternatively, specify exact hostnames:
        // hostname: 'example.com'
      },
    ],
  },
};

export default nextConfig;
