import path from 'node:path';

// https://nextjs.org/docs/app/guides/content-security-policy#without-nonces
const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' https://maps.googleapis.com;
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data: https://directus-egap-asset.dt-dev.vnsilicon.cloud https://community-cdn.dt-dev.vnsilicon.cloud https://directus-egap-asset.dt-staging.bks.com https://www.google.com https://*.googleapis.com https://*.gstatic.com https://*.ggpht.com;
    font-src 'self' https://fonts.gstatic.com;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    frame-src 'self' https://www.google.com/maps https://www.google.com/ https://directus-egap-asset.dt-dev.vnsilicon.cloud https://directus-egap-asset.dt-staging.bks.com;
    connect-src 'self' https://directus-egap-asset.dt-dev.vnsilicon.cloud https://directus-egap-asset.dt-staging.bks.com https://maps.googleapis.com https://*.googleapis.com wss://ory-oathkeeper.dt-dev.vnsilicon.cloud wss://ory-oathkeeper.dt-staging.bks.com blob:;
    worker-src 'self' blob:;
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
  assetPrefix: '/central-lab',
  basePath: '/central-lab',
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
        hostname: 'directus-egap-asset.dt-staging.bks.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'https://egap.dt-dev.vnsilicon.cloud',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'https://egap.dt-staging.bks.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'community-cdn.dt-dev.vnsilicon.cloud',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'community-cdn.dt-staging.bks.com',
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
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
};

export default nextConfig;
