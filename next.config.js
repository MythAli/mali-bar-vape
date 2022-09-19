/** @type {import('next').NextConfig} */

const path = require('path');

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'mali-bar-vape-images.s3-website.us-east-2.amazonaws.com',
        port: '80',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
