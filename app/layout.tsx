import { Geist } from "next/font/google";
import { getLocale } from "@/lib/server-i18n";
import ConfigWrapper from "@/providers/config-wrapper";
import { LiffProvider } from "@/providers/liff-context";
import LocaleWrapper from "@/providers/locale-wrapper";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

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
						<LocaleWrapper>{children}</LocaleWrapper>
					</LiffProvider>
				</ConfigWrapper>
			</body>
		</html>
	);
}
