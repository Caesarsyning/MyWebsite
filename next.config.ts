import type { NextConfig } from "next";
import { basePath } from "./lib/site-path";

const nextConfig: NextConfig = {
  basePath,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
