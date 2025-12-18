import AppForm from "@/body/app-form";
import Header from "@/components/Header";
import { useLiff } from "@/hooks/useLiff";
import { getConfig } from "@/lib/config";

export default async function HomePage() {
	return (
		<main className="min-h-screen">
			<Header />
			<AppForm />
		</main>
	);
}
