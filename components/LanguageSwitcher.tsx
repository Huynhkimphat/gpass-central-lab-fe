"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";
import { setLocale } from "@/lib/server-i18n";
import { cn } from "@/lib/utils";
import { useLocale } from "@/providers/locale-context";

export default function LanguageSwitcher() {
	const { locale: currentLocale } = useLocale();
	const router = useRouter();
	const [isPending, startTransition] = useTransition();

	const handleLocaleChange = async (newLocale: Locale) => {
		await setLocale(newLocale);

		startTransition(() => {
			router.refresh();
		});
	};

	return (
		<div className="fixed top-4 right-4 z-50">
			<div className="flex gap-2 bg-card/80 backdrop-blur-sm p-2 rounded-lg border border-border shadow-lg">
				<Button
					variant="ghost"
					onClick={() => handleLocaleChange("en")}
					disabled={isPending}
					className={cn(
						"gap-2",
						currentLocale === "en" &&
							"font-bold text-blue-600 bg-blue-100 px-2 rounded-md",
					)}
				>
					EN
				</Button>
				<Button
					variant="ghost"
					onClick={() => handleLocaleChange("th")}
					disabled={isPending}
					className={cn(
						"gap-2",
						currentLocale === "th" &&
							"font-bold text-blue-600 bg-blue-100 px-2 rounded-md",
					)}
				>
					TH
				</Button>
			</div>
		</div>
	);
}
