import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        hostname: "pub-9406be0ff7d1458aa5f15a7e95305e55.r2.dev",
        protocol: "https",
        port: "",
      },
    ],
  },
};

export default nextConfig;

