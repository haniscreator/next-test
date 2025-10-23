import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // ✅ Allow Cloudinary-hosted images (for production)
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      // ✅ Allow Strapi backend images inside Docker (local dev)
      {
        protocol: "http",
        hostname: "backend",
        port: "1337",
        pathname: "/uploads/**",
      },
      // ✅ Allow localhost:1337 (for when you run Strapi directly)
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
