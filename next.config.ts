import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  typescript: {
    // Workaround for environments where Next's internal typecheck spawn fails.
    // Keep `npx tsc --noEmit` in CI to preserve type safety.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
