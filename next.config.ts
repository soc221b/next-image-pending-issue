import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    deviceSizes: Array(25).fill(null).map((_, i) => 4096 + i),
  }
};

export default nextConfig;
