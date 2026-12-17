import type { NextConfig } from 'next';

const config: NextConfig = {
  images: { unoptimized: true },
  reactStrictMode: true,
  turbopack: { root: __dirname },
};

export default config;
