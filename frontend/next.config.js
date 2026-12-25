/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Enable standalone output for Docker
  output: process.env.NETLIFY ? undefined : "standalone",
  // Jasa coding sudah tidak dibuka, jadi halaman lamanya diarahkan ke halaman depan.
  async redirects() {
    return [{ source: '/order', destination: '/', permanent: false }];
  },
  // Optimize build to reduce memory usage
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },
  // Reduce memory usage during build
  experimental: {
    optimizeCss: false,
    serverComponentsExternalPackages: ['express', 'sequelize', 'pg', 'groq-sdk'],
  },
  // Webpack optimizations
  webpack: (config, { isServer }) => {
    // Reduce memory usage
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        moduleIds: 'deterministic',
      };
    }
    // Fix for Windows file locking issues
    config.watchOptions = {
      poll: 1000,
      aggregateTimeout: 300,
      ignored: /node_modules/,
    };
    return config;
  },
}

module.exports = nextConfig

