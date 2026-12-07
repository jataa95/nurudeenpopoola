import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images from /public as-is instead of through the Vercel image optimiser.
  images: { unoptimized: true },
};

export default nextConfig;
