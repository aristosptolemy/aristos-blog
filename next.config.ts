import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

initOpenNextCloudflareForDev();


const nextConfig: NextConfig = {
  /* config options here */
  // output: "export",
  allowedDevOrigins: ['192.168.1.8'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
