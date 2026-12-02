import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/badarrazaq9-sketch/dezignloop/main/public/portfolio/**",
      },
    ],
  },
};

export default nextConfig;
