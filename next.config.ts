import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid Next.js picking an unrelated monorepo root when multiple lockfiles exist.
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
