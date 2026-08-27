import type { NextConfig } from "next";
import path from "path";

// GitHub Pages serves this as a project page at
// heliodcf.github.io/bfca-site/, not from the domain root — basePath and
// assetPrefix keep every internal link/asset resolving under that prefix.
// Swap to '' once the client has a real custom domain.
const basePath = "/bfca-site";

const nextConfig: NextConfig = {
  // Workspace root has its own package-lock.json (unrelated Node tooling for
  // the wider Claude workspace); pin tracing to this project so Next stops
  // guessing and warning about it.
  outputFileTracingRoot: path.join(__dirname),
  output: "export",
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  // next/image's `unoptimized` src isn't rewritten under basePath
  // automatically — components read this to prefix image paths themselves.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    // GitHub Pages has no server to run Next's Image Optimization API —
    // serve the pre-generated files as-is.
    unoptimized: true,
  },
};

export default nextConfig;
