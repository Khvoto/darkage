import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build the site as plain files in /out, so it can be hosted without a Node server.
  output: "export",
  // Needed for "export": pictures are served as they are, not resized on the fly.
  images: { unoptimized: true },
};

export default nextConfig;
