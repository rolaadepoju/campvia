import type { NextConfig } from "next";

// Clerk "keyless" mode auto-provisions a temporary Clerk application when no
// keys are configured. Campvia must only use its existing Development
// instance, so keyless mode is always disabled and missing keys fail closed.
process.env.NEXT_PUBLIC_CLERK_KEYLESS_DISABLED = "1";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_CLERK_KEYLESS_DISABLED: "1",
  },
  // Workspace packages ship compiled ESM from dist/, so no transpilePackages
  // entry is required.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
