import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Minioli runs entirely in the browser: `vinext build` writes plain HTML and
  // assets to dist/client, served as static assets by Cloudflare.
  output: "export",
};

export default nextConfig;
