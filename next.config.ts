import type { NextConfig } from "next";
import { blockIndexing } from "./config/publicSite.json";

const nextConfig: NextConfig = {
  async headers() {
    if (!blockIndexing) return [];
    return [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noimageindex" }],
    }];
  },
};

export default nextConfig;
