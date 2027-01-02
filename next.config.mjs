/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    '/api/power-symbols/download': ['./private/power-symbols/**'],
  },

  // Enable React strict mode for better error detection
  reactStrictMode: true,

  // Enable TypeScript strict checks (was ignoring errors)
  typescript: {
    ignoreBuildErrors: false,
  },

  // Enable Vercel's automatic image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
      },
    ],
  },

  // Enable experimental features for performance
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        // Self-hosted fonts for install pages: fingerprint-free names, so cache hard.
        source: '/installs/fonts/:file*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Install pages: let phones reuse a recent copy instantly while refreshing in the background.
        source: '/installs/:site',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=300, stale-while-revalidate=86400' },
        ],
      },
    ]
  },

  // Install landing pages (guest Wi-Fi "you're online" pages) are plain static
  // files in /public/installs so they skip the site layout, cookie banner and
  // third-party tags. Map the clean URL to the file.
  async rewrites() {
    return [
      {
        source: '/installs/:site',
        destination: '/installs/:site/index.html',
      },
    ]
  },

  async redirects() {
    return [
      {
        source: '/capabilities',
        destination: '/services',
        permanent: true,
      },
      // Each of these two services had a second, shorter page. One page each now.
      {
        source: '/services/consulting',
        destination: '/services/executive-consulting',
        permanent: true,
      },
      {
        source: '/services/automation',
        destination: '/services/workflow-automation',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
