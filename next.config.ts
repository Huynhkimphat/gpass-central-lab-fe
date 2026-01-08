import type { NextConfig } from "next";
import { getConfig } from "@/lib/config";

const BASE_PATH = getConfig().basePath;
const CSP_ALLOWED_DOMAIN = getConfig().cspAllowedDomain;

const CSP_ALLOWED_DOMAINS = [
	CSP_ALLOWED_DOMAIN,
	// Add more here if needed
].join(' ');

const ALLOWED_ORIGIN = 
	`'self' http://localhost:* ${CSP_ALLOWED_DOMAINS}`;


const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline';
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data:;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors ${ALLOWED_ORIGIN};
    upgrade-insecure-requests;
`;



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
							value: cspHeader.replace(/\n/g, ''),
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
