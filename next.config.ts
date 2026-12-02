import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

// Static export for GitHub Pages (demo). The booking form is a front-end demo, no server.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/dar-zeitoun",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default withNextIntl(nextConfig);
