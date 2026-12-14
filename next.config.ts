import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Lets you open the dev server from your phone or another device on your Wi-Fi
  // (e.g. http://192.168.1.105:3000). Without this, Next.js blocks the page's scripts
  // from other devices, animations never run, and the photos stay invisible.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.16.*.*", "*.local"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
