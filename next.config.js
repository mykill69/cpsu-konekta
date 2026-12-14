// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Output as static files (works with Capacitor)
  output: 'export',
  
  // Disable dev indicators
  devIndicators: false,

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cpsu.edu.ph',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;