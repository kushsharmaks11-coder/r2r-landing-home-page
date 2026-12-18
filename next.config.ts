import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes plain HTML/CSS/JS to /out,
  // which is uploaded to Hostinger alongside the existing WordPress site.
  output: "export",
  images: {
    // No Next.js image server in a static export, so images are pre-sized in /public/images.
    unoptimized: true,
  },
};

export default nextConfig;
