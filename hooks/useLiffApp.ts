import { useEffect } from "react";
import { useLiffContext } from "@/providers/liff-context";

/**
 * Hook to access LIFF functionality with conditional initialization
 * @param shouldInit - Whether to initialize LIFF on mount (default: false)
 */
export const useLiff = (shouldInit = false) => {
	const { isLoading, error, profile, initializeLiff } = useLiffContext();

	useEffect(() => {
		if (shouldInit) {
			initializeLiff();
		}
	}, [shouldInit, initializeLiff]);

	return {
		loading: isLoading,
		error,
		profile,
		initializeLiff,
	};
};
