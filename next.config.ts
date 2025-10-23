import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ✅ Enable standalone output for Docker
  output: "standalone",

  // ✅ Optimize remote image handling
  images: {
    remotePatterns: [
      // Allow Cloudinary-hosted images (for production)
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      // Allow Strapi backend images (inside Docker network)
      {
        protocol: "http",
        hostname: "backend",
        port: "1337",
        pathname: "/uploads/**",
      },
      // Allow localhost:1337 (for local dev outside Docker)
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
    ],
  },

  // ✅ Optional: reduce image size & runtime bloat for Docker
  experimental: {
    optimizePackageImports: ["lucide-react"], // example optimization
  },

  // ✅ Optional: disable telemetry in Docker containers
  telemetry: false,
};

export default nextConfig;
