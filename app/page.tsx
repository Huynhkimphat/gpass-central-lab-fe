import Header from "@/components/Header";
import { getScopedDict } from "@/lib/server-i18n";

export default async function HomePage() {
	const dict = await getScopedDict("home");

	return (
		<main className="min-h-screen">
			<Header />
			{dict["form.title"]}
		</main>
	);
}
