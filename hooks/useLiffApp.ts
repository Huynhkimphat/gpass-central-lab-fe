import liff from "@line/liff";
import { useEffect, useState } from "react";
import { initLiff } from "@/lib/liff";

interface LiffAppProfile {
	userId: string;
	displayName: string;
	pictureUrl?: string;
}

export const useLiffApp = (liffId: string) => {
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [profile, setProfile] = useState<LiffAppProfile | null>(null);

	useEffect(() => {
		const run = async () => {
			try {
				await initLiff(liffId);

				if (!liff.isInClient()) {
					setError("NOT_IN_LINE");
					return;
				}

				if (!liff.isLoggedIn()) {
					liff.login(); // redirect to LINE login
					return;
				}

				const profile = await liff.getProfile();
				setProfile(profile);
			} catch (err) {
				console.error(err);
				setError("LIFF_INIT_FAILED");
			} finally {
				setLoading(false);
			}
		};

		run();
	}, [liffId]);

	return { loading, error, profile };
};
