import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['192.168.1.169', 'jaimie-surbased-unoptimistically.ngrok-free.dev'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'thepillarsclc.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
