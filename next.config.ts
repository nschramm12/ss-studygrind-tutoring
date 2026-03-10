import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lzvpmerqzjhmbsgnuyny.supabase.co",
      },
    ],
  },
};

export default nextConfig;
