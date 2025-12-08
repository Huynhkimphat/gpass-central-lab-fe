/**
 * Simple Runtime Configuration
 * Safe to expose to client through /api/config
 */
export interface AppConfig {
	// API Configuration
	apiUrl: string;

	// Feature Flags
	featureFlags: {
		[key: string]: boolean;
	};
}
