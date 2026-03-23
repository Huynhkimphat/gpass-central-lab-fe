import path from 'node:path';

// https://nextjs.org/docs/app/guides/content-security-policy#without-nonces
const cspHeader = `
    default-src 'self';
    media-src 'self' https://community-cdn.dt-staging.bks.com https://community-cdn.dt-dev.vnsilicon.cloud https://directus-egap-asset.e-trace.bks.com;
    script-src 'self' 'unsafe-eval' 'unsafe-inline';
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data: https://lh3.googleusercontent.com;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    frame-src 'self' https://egap.dt-dev.vnsilicon.cloud;
    upgrade-insecure-requests;
`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // images: {
  //   unoptimized: true,
  // },

  cacheComponents: true,
  typedRoutes: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'directus-egap-asset.dt-dev.vnsilicon.cloud',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'community-cdn.dt-dev.vnsilicon.cloud',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'community-cdn.dt-staging.vnsilicon.cloud',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'directus-asset.dt-dev.vnsilicon.cloud',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'directus-asset.dt-staging.vnsilicon.cloud',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'directus-asset.e-trace.bks.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'directus-asset-sandbox.e-trace.bks.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
    ],
    qualities: [50, 75, 100], // nextjs 16 by default set to 75 only
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\n/g, ''),
          },
        ],
      },
    ];
  },
  output: 'standalone',
  turbopack: {
    resolveAlias: {
      '@': path.resolve('./src'),
      '@features': path.resolve('./src/features'),
    },
    resolveExtensions: ['.tsx', '.ts', '.jsx', '.js', '.json'],
  },
  devIndicators: { position: 'bottom-right' },
  reactCompiler: {
    compilationMode: 'annotation',
  },
};

export default nextConfig;
