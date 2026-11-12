import path from "path";
import type { NextConfig } from "next";

// Normal production build + `next start` in Docker (see Dockerfile / railway.toml).
// Avoid `output: "standalone"` — standalone `node server.js` was not seeing Railway
// AUTH_* env at runtime (Entra client_id=undefined).
const nextConfig: NextConfig = {
  // Keep Turbopack inside this app. Without this it walks up to the
  // tlb-financial-tools lockfile and runs out of memory.
  turbopack: {
    root: path.resolve(process.cwd()),
  },
};

export default nextConfig;
