import AppForm from "@/components/app-form";
import Header from "@/components/Header";

export default async function HomePage() {
	return (
		<main className="min-h-screen">
			<Header />
			<AppForm />
		</main>
	);
}
