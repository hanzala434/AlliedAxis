import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
    // In dev, avoid long-lived optimized-image cache so replacing a file at the same path (e.g. web_dev.png) shows up immediately.
    ...(process.env.NODE_ENV === "development"
      ? { minimumCacheTTL: 0 }
      : {}),
  },
};

export default nextConfig;
