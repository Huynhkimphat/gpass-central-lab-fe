import { Geist } from "next/font/google";
import { getLocale } from "@/lib/server-i18n";
import ConfigWrapper from "@/providers/config-wrapper";
import { LiffProvider } from "@/providers/liff-context";
import LocaleWrapper from "@/providers/locale-wrapper";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { ToastProvider } from "@/components/base-ui-form/toast";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 1,
};

export const metadata: Metadata = {
	title: "Central Lab Application Form",
	description: "Central Lab Application Form",
};

export default async function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const locale = await getLocale();

	return (
		<html lang={locale}>
			<body className={`${geistSans.className} root`}>
				<ConfigWrapper>
					<LiffProvider>
						<LocaleWrapper>
							<ToastProvider>{children}</ToastProvider>
						</LocaleWrapper>
					</LiffProvider>
				</ConfigWrapper>
			</body>
		</html>
	);
}
