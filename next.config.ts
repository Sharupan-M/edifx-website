import { expertise } from "./lib/expertise";
import type { NextConfig } from "next";
const config: NextConfig = {
  async redirects() { return expertise.map(({ slug }) => ({ source: `/services/${slug}`, destination: `/portfolio#${slug}`, permanent: true })); },
  images: { formats: ["image/avif", "image/webp"] },
};
export default config;
