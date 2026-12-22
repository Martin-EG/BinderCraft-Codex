import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@bindercraft/geometry', '@bindercraft/ui'],
};

export default nextConfig;
