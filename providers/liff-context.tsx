"use client";

import type { Liff } from "@line/liff";
import type React from "react";
import {
	createContext,
	startTransition,
	useCallback,
	useContext,
	useRef,
	useState,
} from "react";
import { useConfig } from "@/providers/config-context";

interface LiffProfile {
	userId: string;
	displayName: string;
	pictureUrl?: string;
	statusMessage?: string;
}

interface LiffContextValue {
	liff: Liff | null;
	isLoading: boolean;
	error: string | null;
	isLoggedIn: boolean;
	profile: LiffProfile | null;
	idToken: string | null;
	login: () => void;
	logout: () => void;
	initializeLiff: () => Promise<void>;
}

const LiffContext = createContext<LiffContextValue | null>(null);

/**
 * LiffProvider - Manages LINE LIFF initialization and authentication
 * Uses lazy initialization - LIFF only initializes when initializeLiff() is called
 */
export function LiffProvider({ children }: { children: React.ReactNode }) {
	const { liffId } = useConfig();
	const [liff, setLiff] = useState<Liff | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	const [profile, setProfile] = useState<LiffProfile | null>(null);
	const [idToken, setIdToken] = useState<string | null>(null);
	const initializingRef = useRef(false);
	const initializedRef = useRef(false);

	const initializeLiff = useCallback(async () => {
		// Already initialized or currently initializing
		if (initializedRef.current || initializingRef.current) {
			return;
		}

		if (!liffId) {
			setError("LIFF_ID_NOT_CONFIGURED");
			return;
		}

		initializingRef.current = true;
		setIsLoading(true);

		try {
			// Dynamic import to avoid SSR issues with window object
			const liffModule = await import("@line/liff");
			const liffInstance = liffModule.default;

			await liffInstance.init({ liffId });

			setLiff(liffInstance);
			setIsLoggedIn(liffInstance.isLoggedIn());

			if (liffInstance.isLoggedIn()) {
				const profileData = await liffInstance.getProfile();
				const idToken = liffInstance.getIDToken();
				startTransition(() => {
					setProfile(profileData);
					setIdToken(idToken);
				});
			}

			initializedRef.current = true;
		} catch (err) {
			console.error("LIFF initialization failed:", err);
			setError("LIFF_INIT_FAILED");
		} finally {
			setIsLoading(false);
			initializingRef.current = false;
		}
	}, [liffId]);

	const login = useCallback(() => {
		if (liff && !liff.isLoggedIn()) {
			liff.login();
		}
	}, [liff]);

	const logout = useCallback(() => {
		if (liff?.isLoggedIn()) {
			liff.logout();

			startTransition(() => {
				setIsLoggedIn(false);
				setProfile(null);
				setIdToken(null);
			});
		}
	}, [liff]);

	const value: LiffContextValue = {
		liff,
		isLoading,
		error,
		isLoggedIn,
		profile,
		idToken,
		login,
		logout,
		initializeLiff,
	};

	return <LiffContext.Provider value={value}>{children}</LiffContext.Provider>;
}

/**
 * Hook to access LIFF context
 * Must be used within LiffProvider
 */
export function useLiffContext(): LiffContextValue {
	const context = useContext(LiffContext);
	if (!context) {
		throw new Error("useLiffContext must be used within LiffProvider");
	}
	return context;
}

export default LiffProvider;
