import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Keep Next.js file tracing inside this app. This also avoids scanning parent
  // directories when building on Cloudflare Pages or Windows workstations.
  outputFileTracingRoot: process.cwd(),
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
