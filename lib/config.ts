/**
 * Simple Configuration Management
 *
 * Usage:
 * - Server: Use getConfig()
 * - Client: Use useConfig() hook which fetches from /api/config
 */

import type { AppConfig } from "@/types/config";

/**
 * Parse boolean from string
 */
function toBool(value: string | undefined): boolean {
	return value === "true" || value === "1";
}

/**
 * Get configuration - reads from environment variables (server-side only)
 */
export function getConfig(): AppConfig {
	return {
		apiUrl: process.env.API_URL || "",
		featureFlags: {
			experimental: toBool(process.env.FEATURE_EXPERIMENTAL),
		},
	};
}
