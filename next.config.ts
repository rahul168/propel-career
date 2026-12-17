import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_APP_VERSION: process.env.npm_package_version ?? "0.1.0",
    NEXT_PUBLIC_COMMIT_SHA: (process.env.VERCEL_GIT_COMMIT_SHA ?? "dev").slice(0, 7),
    NEXT_PUBLIC_BUILD_TIME: new Date().toISOString(),
  },
  serverExternalPackages: ["@react-pdf/renderer", "playwright", "playwright-core", "mammoth", "@sendgrid/mail"],
  typescript: {
    // Opt-in for low-memory hosts (Render free tier, 512 MB) where `next build`'s type check runs
    // out of heap. Unset everywhere else, so Vercel and local builds still type-check.
    ignoreBuildErrors: process.env.SKIP_BUILD_TYPECHECK === "1",
  },
  turbopack: {
    resolveAlias: {
      canvas: "./src/empty-module.ts",
    },
  },
};

export default nextConfig;
