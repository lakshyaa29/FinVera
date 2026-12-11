import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  distDir: process.env.FINVERA_DIST_DIR || '.next-review3',
  // Ensure serverless packages like pg or bcryptjs are bundled appropriately
  serverExternalPackages: ['pg', 'bcryptjs'],
};

export default nextConfig;
