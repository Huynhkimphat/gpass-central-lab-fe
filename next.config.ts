import type { NextConfig } from "next";
import { getConfig } from "@/lib/config";

const BASE_PATH = getConfig().basePath;
const CSP_ALLOWED_DOMAIN = getConfig().cspAllowedDomain;

const nextConfig: NextConfig = {
	basePath: BASE_PATH,
	assetPrefix: BASE_PATH,
	reactStrictMode: true,
	// Optimize images
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "directus-asset.dt-dev.vnsilicon.cloud",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "directus-asset.dt-staging.vnsilicon.cloud",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "directus-asset.e-trace.bks.com",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "directus-asset-sandbox.e-trace.bks.com",
				pathname: "/**",
			},
		],
		qualities: [50, 75, 100], // nextjs 16 by default set to 75 only
	},
	compress: true,
	experimental: {
		// Enable optimized package imports
		optimizePackageImports: ["lucide-react", "framer-motion"],
	},

	// Headers for better caching and security
	async headers() {
			const CSP_ALLOWED_DOMAINS = [
				CSP_ALLOWED_DOMAIN,
			].join(' ');

			const allowedOrigins = 
				`'self' http://localhost:* ${CSP_ALLOWED_DOMAINS}`;
			return [
				{
					source: "/:path*",
					headers: [
						{
							key: "X-DNS-Prefetch-Control",
							value: "on",
						},
						{
							key: 'Content-Security-Policy',
							value: `frame-ancestors ${allowedOrigins};`,
						},
						{
							key: "X-Content-Type-Options",
							value: "nosniff",
						},
						{
							key: "Referrer-Policy",
							value: "origin-when-cross-origin",
						},
					],
				},
			{
				source: "/fonts/:path*",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
		];
	},

	output: "standalone",
};

export default nextConfig;
