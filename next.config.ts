import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images directly: the Vercel image optimization quota returns 402 when used up.
  images: { unoptimized: true },
};

export default nextConfig;
