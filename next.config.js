/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    esmExternals: false,
  },
  images: {
    domains: ['houzertest1.blob.core.windows.net'],
  },
};

module.exports = nextConfig;
