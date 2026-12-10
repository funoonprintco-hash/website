import { existsSync } from "node:fs";
import { join } from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Publish the portfolio entry only when the approved, redacted image is present.
  env: { NEXT_PUBLIC_SHADOW_PORTFOLIO_READY: String(existsSync(join(process.cwd(), "public", "work", "shadow-curtains-business-cards-private.webp"))) },
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
};
export default nextConfig;
