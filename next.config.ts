import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pages merged in the November restructure (Why, The proposals); keep old links working.
  async redirects() {
    return [
      { source: '/why-new-homes', destination: '/why#why-new-homes', permanent: false },
      { source: '/why-this-site', destination: '/why#why-this-site', permanent: false },
      { source: '/exhibition-boards', destination: '/the-proposals', permanent: false },
    ];
  },
};

export default nextConfig;
