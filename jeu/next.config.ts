import path from "node:path";
import type { NextConfig } from "next";

// La racine du dépôt contient questions.json, partagé avec le futur espace admin.
const repoRoot = path.join(__dirname, "..");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  output: "standalone",
  turbopack: { root: repoRoot },
  outputFileTracingRoot: repoRoot,
};

export default nextConfig;
