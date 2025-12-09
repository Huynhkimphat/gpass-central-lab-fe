import AppForm from "@/components/AppForm";
import Header from "@/components/Header";

export default async function HomePage() {
	return (
		<main className="min-h-screen">
			<Header />
			<AppForm />
		</main>
	);
}
