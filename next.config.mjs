/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  experimental: {
    outputFileTracingRoot: undefined,
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
  // Disable static optimization for API routes
  staticPageGenerationTimeout: 0,
  // Force standalone output
  distDir: '.next',
};

export default nextConfig;
