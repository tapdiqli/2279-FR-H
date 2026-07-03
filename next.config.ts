import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/enseignes/:path*",
        destination:
          "https://qokbynptuwcxxogg.public.blob.vercel-storage.com/partners/:path*",
      },
    ];
  },
};

export default nextConfig;
